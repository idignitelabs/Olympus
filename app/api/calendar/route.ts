import { NextRequest, NextResponse } from "next/server";
import { auth } from "@/lib/auth";
import type { SessionWithToken } from "@/lib/auth";
import { createServerSupabaseClient } from "@/lib/supabase/server";
import { getBusinessIdFromRequest } from "@/lib/business-utils";
import { listGoogleCalendarEvents } from "@/lib/api-clients/google-calendar";
import { createCalendarEventSchema } from "@/lib/validations";
import type { ApiResponse } from "@/types/api";
import type { CalendarEvent } from "@/types/database";

export async function GET(
  request: NextRequest
): Promise<NextResponse<ApiResponse<CalendarEvent[]>>> {
  try {
    const session = (await auth()) as SessionWithToken | null;
    if (!session?.user) {
      return NextResponse.json(
        { success: false, error: "Nao autorizado" },
        { status: 401 }
      );
    }

    const { searchParams } = new URL(request.url);
    const start = searchParams.get("start");
    const end = searchParams.get("end");

    if (!start || !end) {
      return NextResponse.json(
        { success: false, error: "Parametros start e end obrigatorios" },
        { status: 400 }
      );
    }

    const businessId = getBusinessIdFromRequest(request);
    const supabase = await createServerSupabaseClient();

    // 1. Fetch manual calendar events
    let calQuery = supabase
      .from("calendar_events")
      .select("*")
      .gte("start_at", start)
      .lte("start_at", end);
    if (businessId) calQuery = calQuery.eq("business_id", businessId);
    const { data: calendarEvents, error: calError } = await calQuery.order("start_at", { ascending: true });

    if (calError) {
      return NextResponse.json(
        { success: false, error: calError.message },
        { status: 500 }
      );
    }

    // 2. Fetch meetings in the date range
    let meetQuery = supabase
      .from("meetings")
      .select("*")
      .gte("date", start)
      .lte("date", end);
    if (businessId) meetQuery = meetQuery.eq("business_id", businessId);
    const { data: meetings, error: meetError } = await meetQuery.order("date", { ascending: true });

    if (meetError) {
      return NextResponse.json(
        { success: false, error: meetError.message },
        { status: 500 }
      );
    }

    // 3. Fetch tasks with due_date in the date range
    let taskQuery = supabase
      .from("tasks")
      .select("*")
      .not("due_date", "is", null)
      .gte("due_date", start.split("T")[0])
      .lte("due_date", end.split("T")[0]);
    if (businessId) taskQuery = taskQuery.eq("business_id", businessId);
    const { data: tasks, error: taskError } = await taskQuery.order("due_date", { ascending: true });

    if (taskError) {
      return NextResponse.json(
        { success: false, error: taskError.message },
        { status: 500 }
      );
    }

    // 4. Convert meetings to calendar events
    const meetingEvents: CalendarEvent[] = (meetings ?? []).map((m) => ({
      id: `meeting-${m.id}`,
      title: m.title,
      description: null,
      start_at: m.date,
      end_at: m.duration
        ? new Date(
            new Date(m.date).getTime() + m.duration * 60000
          ).toISOString()
        : null,
      type: "meeting" as const,
      color: "#3b82f6",
      project_id: m.project_id,
      meeting_id: m.id,
      task_id: null,
      google_event_id: null,
      business_id: m.business_id ?? null,
      created_by: m.created_by,
      created_at: m.created_at,
    }));

    // 5. Convert tasks to calendar events
    const taskEvents: CalendarEvent[] = (tasks ?? []).map((t) => ({
      id: `task-${t.id}`,
      title: `Prazo: ${t.title}`,
      description: t.description,
      start_at: new Date(t.due_date + "T00:00:00").toISOString(),
      end_at: null,
      type: "task_due" as const,
      color: "#ef4444",
      project_id: t.project_id,
      meeting_id: null,
      task_id: t.id,
      google_event_id: null,
      business_id: t.business_id ?? null,
      created_by: null,
      created_at: t.created_at,
    }));

    // 6. Fetch Google Calendar events (if connected)
    let googleEvents: CalendarEvent[] = [];
    const accessToken = session.accessToken;
    if (accessToken) {
      try {
        // Get IDs of locally stored Google events to avoid duplicates
        const localGoogleIds = new Set(
          (calendarEvents ?? [])
            .filter((e) => e.google_event_id)
            .map((e) => e.google_event_id)
        );

        const gEvents = await listGoogleCalendarEvents(accessToken, start, end);
        googleEvents = gEvents
          .filter((ge) => ge.id && ge.summary && !localGoogleIds.has(ge.id))
          .map((ge) => ({
            id: `google-${ge.id}`,
            title: ge.summary || "Sem titulo",
            description: ge.description || null,
            start_at:
              ge.start?.dateTime ||
              (ge.start?.date
                ? new Date(ge.start.date).toISOString()
                : new Date().toISOString()),
            end_at:
              ge.end?.dateTime ||
              (ge.end?.date ? new Date(ge.end.date).toISOString() : null),
            type: "event" as const,
            color: "#4285f4",
            project_id: null,
            meeting_id: null,
            task_id: null,
            google_event_id: ge.id || null,
            source: "google" as const,
            business_id: null,
            created_by: session.user.id,
            created_at: ge.created || new Date().toISOString(),
          }));
      } catch (googleError) {
        // Google Calendar fetch failed - continue with local events only
        console.warn("[GET /api/calendar] Google Calendar fetch failed:", googleError);
      }
    }

    // 7. Merge and sort by start_at
    const allEvents: CalendarEvent[] = [
      ...(calendarEvents ?? []),
      ...meetingEvents,
      ...taskEvents,
      ...googleEvents,
    ].sort(
      (a, b) =>
        new Date(a.start_at).getTime() - new Date(b.start_at).getTime()
    );

    return NextResponse.json({ success: true, data: allEvents });
  } catch (error) {
    console.error("[GET /api/calendar]", error);
    return NextResponse.json(
      { success: false, error: "Erro ao buscar eventos" },
      { status: 500 }
    );
  }
}

export async function POST(
  request: NextRequest
): Promise<NextResponse<ApiResponse<CalendarEvent>>> {
  try {
    const session = await auth();
    if (!session?.user) {
      return NextResponse.json(
        { success: false, error: "Nao autorizado" },
        { status: 401 }
      );
    }

    const body = await request.json();
    const parsed = createCalendarEventSchema.safeParse(body);

    if (!parsed.success) {
      return NextResponse.json(
        {
          success: false,
          error: parsed.error.issues.map((i) => i.message).join(", "),
        },
        { status: 400 }
      );
    }

    const businessId = body.business_id || getBusinessIdFromRequest(request);
    const supabase = await createServerSupabaseClient();
    const { data, error } = await supabase
      .from("calendar_events")
      .insert({
        title: parsed.data.title,
        description: parsed.data.description || null,
        start_at: parsed.data.start_at,
        end_at: parsed.data.end_at || null,
        type: parsed.data.type,
        color: parsed.data.color || null,
        project_id: parsed.data.project_id || null,
        created_by: session.user.id,
        ...(businessId ? { business_id: businessId } : {}),
      })
      .select()
      .single();

    if (error) {
      return NextResponse.json(
        { success: false, error: error.message },
        { status: 500 }
      );
    }

    return NextResponse.json({ success: true, data }, { status: 201 });
  } catch (error) {
    console.error("[POST /api/calendar]", error);
    return NextResponse.json(
      { success: false, error: "Erro ao criar evento" },
      { status: 500 }
    );
  }
}
