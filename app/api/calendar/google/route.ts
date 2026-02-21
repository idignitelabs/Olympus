import { NextRequest, NextResponse } from "next/server";
import { auth } from "@/lib/auth";
import type { SessionWithToken } from "@/lib/auth";
import { createServerSupabaseClient } from "@/lib/supabase/server";
import {
  listGoogleCalendarEvents,
  createGoogleCalendarEvent,
} from "@/lib/api-clients/google-calendar";
import { createCalendarEventSchema } from "@/lib/validations";
import { getBusinessIdFromRequest } from "@/lib/business-utils";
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

    const accessToken = session.accessToken;
    if (!accessToken) {
      return NextResponse.json(
        {
          success: false,
          error: "Google Calendar nao conectado. Reconecte sua conta Google.",
        },
        { status: 403 }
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

    const googleEvents = await listGoogleCalendarEvents(accessToken, start, end);

    // Transform Google events to our CalendarEvent format
    const events: CalendarEvent[] = googleEvents
      .filter((ge) => ge.id && ge.summary)
      .map((ge) => ({
        id: `google-${ge.id}`,
        title: ge.summary || "Sem titulo",
        description: ge.description || null,
        start_at:
          ge.start?.dateTime ||
          (ge.start?.date ? new Date(ge.start.date).toISOString() : new Date().toISOString()),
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

    return NextResponse.json({ success: true, data: events });
  } catch (error) {
    console.error("[GET /api/calendar/google]", error);
    return NextResponse.json(
      { success: false, error: "Erro ao buscar eventos do Google Calendar" },
      { status: 500 }
    );
  }
}

export async function POST(
  request: NextRequest
): Promise<NextResponse<ApiResponse<CalendarEvent>>> {
  try {
    const session = (await auth()) as SessionWithToken | null;
    if (!session?.user) {
      return NextResponse.json(
        { success: false, error: "Nao autorizado" },
        { status: 401 }
      );
    }

    const accessToken = session.accessToken;
    if (!accessToken) {
      return NextResponse.json(
        {
          success: false,
          error: "Google Calendar nao conectado. Reconecte sua conta Google.",
        },
        { status: 403 }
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

    const startAt = new Date(parsed.data.start_at);
    const endAt = parsed.data.end_at
      ? new Date(parsed.data.end_at)
      : new Date(startAt.getTime() + 60 * 60 * 1000); // Default 1 hour

    // Create in Google Calendar
    const googleEvent = await createGoogleCalendarEvent(accessToken, {
      summary: parsed.data.title,
      description: parsed.data.description || undefined,
      start: { dateTime: startAt.toISOString() },
      end: { dateTime: endAt.toISOString() },
    });

    // Also save locally with google_event_id
    const businessId = body.business_id || getBusinessIdFromRequest(request);
    const supabase = await createServerSupabaseClient();
    const { data, error } = await supabase
      .from("calendar_events")
      .insert({
        title: parsed.data.title,
        description: parsed.data.description || null,
        start_at: parsed.data.start_at,
        end_at: parsed.data.end_at || endAt.toISOString(),
        type: parsed.data.type,
        color: parsed.data.color || "#4285f4",
        project_id: parsed.data.project_id || null,
        google_event_id: googleEvent.id || null,
        created_by: session.user.id,
        ...(businessId ? { business_id: businessId } : {}),
      })
      .select()
      .single();

    if (error) {
      console.error("[POST /api/calendar/google] Supabase error:", error);
      // Event was created in Google but failed to save locally
      // Return a partial success
      return NextResponse.json(
        {
          success: false,
          error: "Evento criado no Google Calendar mas falhou ao salvar localmente: " + error.message,
        },
        { status: 500 }
      );
    }

    return NextResponse.json({ success: true, data }, { status: 201 });
  } catch (error) {
    console.error("[POST /api/calendar/google]", error);
    return NextResponse.json(
      { success: false, error: "Erro ao criar evento no Google Calendar" },
      { status: 500 }
    );
  }
}
