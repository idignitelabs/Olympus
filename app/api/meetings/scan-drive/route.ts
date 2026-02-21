import { NextRequest, NextResponse } from "next/server";
import { auth, type SessionWithToken } from "@/lib/auth";
import { createServerSupabaseClient } from "@/lib/supabase/server";
import { listMeetRecordings } from "@/lib/api-clients/google-drive";
import { getBusinessIdFromRequest } from "@/lib/business-utils";

export async function POST(request: NextRequest) {
  try {
    const session = (await auth()) as SessionWithToken | null;
    if (!session?.user || !session.accessToken) {
      return NextResponse.json(
        { success: false, error: "Nao autorizado" },
        { status: 401 }
      );
    }

    // Optional sinceDate and business_id from body
    let sinceDate: string | undefined;
    let bodyBusinessId: string | undefined;
    try {
      const body = await request.json();
      if (body.sinceDate) {
        sinceDate = body.sinceDate;
      }
      if (body.business_id) {
        bodyBusinessId = body.business_id;
      }
    } catch {
      // Empty body is fine
    }
    const businessId = bodyBusinessId || getBusinessIdFromRequest(request);

    // List recordings from Google Drive
    const recordings = await listMeetRecordings(session.accessToken, sinceDate);

    if (recordings.length === 0) {
      return NextResponse.json({
        success: true,
        found: 0,
        new: 0,
        meetings: [],
      });
    }

    const supabase = await createServerSupabaseClient();

    // Check which files are already imported
    const driveIds = recordings.map((r) => r.id);
    const { data: existing } = await supabase
      .from("meetings")
      .select("google_drive_file_id")
      .in("google_drive_file_id", driveIds);

    const existingIds = new Set(
      (existing || []).map((e: { google_drive_file_id: string }) => e.google_drive_file_id)
    );

    // Filter to only new recordings
    const newRecordings = recordings.filter((r) => !existingIds.has(r.id));

    // Create meeting records for new recordings
    const createdMeetings = [];
    for (const rec of newRecordings) {
      // Parse a friendly title from the file name
      const title = rec.name
        .replace(/\.mp4$/i, "")
        .replace(/^GMT\d+-/, "")
        .trim() || `Reuniao ${new Date(rec.createdTime).toLocaleDateString("pt-BR")}`;

      const { data: meeting, error } = await supabase
        .from("meetings")
        .insert({
          title,
          date: rec.createdTime,
          google_drive_file_id: rec.id,
          recording_source: "google_drive",
          processing_status: "pending",
          processed: false,
          created_by: session.user.id,
          ...(businessId ? { business_id: businessId } : {}),
        })
        .select()
        .single();

      if (error) {
        console.error(`Error creating meeting for ${rec.name}:`, error);
        continue;
      }

      createdMeetings.push(meeting);
    }

    return NextResponse.json({
      success: true,
      found: recordings.length,
      new: createdMeetings.length,
      meetings: createdMeetings,
    });
  } catch (error) {
    console.error("Scan drive error:", error);
    const message =
      error instanceof Error ? error.message : "Erro ao escanear Google Drive";
    return NextResponse.json(
      { success: false, error: message },
      { status: 500 }
    );
  }
}
