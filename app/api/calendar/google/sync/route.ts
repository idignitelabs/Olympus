import { NextRequest, NextResponse } from "next/server";
import { auth } from "@/lib/auth";
import type { SessionWithToken } from "@/lib/auth";
import { createServerSupabaseClient } from "@/lib/supabase/server";
import { listGoogleCalendarEvents } from "@/lib/api-clients/google-calendar";
import { getBusinessIdFromRequest } from "@/lib/business-utils";
import type { ApiResponse } from "@/types/api";

interface SyncResult {
  created: number;
  updated: number;
  skipped: number;
  total: number;
}

export async function POST(request: NextRequest): Promise<NextResponse<ApiResponse<SyncResult>>> {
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

    const businessId = getBusinessIdFromRequest(request);

    // Fetch Google events for the next 30 days
    const now = new Date();
    const timeMin = now.toISOString();
    const timeMax = new Date(now.getTime() + 30 * 24 * 60 * 60 * 1000).toISOString();

    const googleEvents = await listGoogleCalendarEvents(accessToken, timeMin, timeMax);

    const supabase = await createServerSupabaseClient();
    let created = 0;
    let updated = 0;
    let skipped = 0;

    for (const ge of googleEvents) {
      if (!ge.id || !ge.summary) {
        skipped++;
        continue;
      }

      const startAt =
        ge.start?.dateTime ||
        (ge.start?.date ? new Date(ge.start.date).toISOString() : null);
      const endAt =
        ge.end?.dateTime ||
        (ge.end?.date ? new Date(ge.end.date).toISOString() : null);

      if (!startAt) {
        skipped++;
        continue;
      }

      // Check if event already exists locally by google_event_id
      const { data: existing } = await supabase
        .from("calendar_events")
        .select("id")
        .eq("google_event_id", ge.id)
        .maybeSingle();

      if (existing) {
        // Update existing event
        const { error: updateError } = await supabase
          .from("calendar_events")
          .update({
            title: ge.summary,
            description: ge.description || null,
            start_at: startAt,
            end_at: endAt,
          })
          .eq("id", existing.id);

        if (!updateError) {
          updated++;
        } else {
          skipped++;
        }
      } else {
        // Create new local event
        const { error: insertError } = await supabase
          .from("calendar_events")
          .insert({
            title: ge.summary,
            description: ge.description || null,
            start_at: startAt,
            end_at: endAt,
            type: "event",
            color: "#4285f4",
            google_event_id: ge.id,
            created_by: session.user.id,
            ...(businessId ? { business_id: businessId } : {}),
          });

        if (!insertError) {
          created++;
        } else {
          skipped++;
        }
      }
    }

    return NextResponse.json({
      success: true,
      data: {
        created,
        updated,
        skipped,
        total: googleEvents.length,
      },
    });
  } catch (error) {
    console.error("[POST /api/calendar/google/sync]", error);
    return NextResponse.json(
      { success: false, error: "Erro ao sincronizar com Google Calendar" },
      { status: 500 }
    );
  }
}
