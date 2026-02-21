import { NextRequest, NextResponse } from "next/server";
import { auth } from "@/lib/auth";
import { createServerSupabaseClient } from "@/lib/supabase/server";

export async function GET(
  _request: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    const session = await auth();
    if (!session?.user) {
      return NextResponse.json({ success: false, error: "Nao autorizado" }, { status: 401 });
    }

    const { id } = await params;
    const supabase = await createServerSupabaseClient();

    // Fetch meeting
    const { data: meeting, error: meetingError } = await supabase
      .from("meetings")
      .select("id, title, date, transcription, project_id")
      .eq("id", id)
      .single();

    if (meetingError || !meeting) {
      return NextResponse.json({ success: false, error: "Reuniao nao encontrada" }, { status: 404 });
    }

    // Fetch project name
    let projectName: string | null = null;
    if (meeting.project_id) {
      const { data: project } = await supabase
        .from("projects")
        .select("name")
        .eq("id", meeting.project_id)
        .single();
      projectName = project?.name ?? null;
    }

    // Fetch tasks from this meeting
    const { data: tasks } = await supabase
      .from("tasks")
      .select("title, priority, due_date, assignee_id")
      .eq("meeting_id", id);

    // Resolve assignee names
    const assigneeIds = [...new Set((tasks ?? []).filter((t) => t.assignee_id).map((t) => t.assignee_id!))];
    let memberMap: Record<string, string> = {};
    if (assigneeIds.length > 0) {
      const { data: members } = await supabase
        .from("team_members")
        .select("id, name")
        .in("id", assigneeIds);
      memberMap = Object.fromEntries((members ?? []).map((m) => [m.id, m.name]));
    }

    const taskData = (tasks ?? []).map((t) => ({
      title: t.title,
      priority: t.priority,
      assignee_name: t.assignee_id ? memberMap[t.assignee_id] ?? null : null,
      due_date: t.due_date,
    }));

    // Generate PDF
    const { renderToBuffer } = await import("@react-pdf/renderer");
    const { MeetingReportDocument } = await import("@/lib/pdf/meeting-report");
    const { createElement } = await import("react");

    const element = createElement(MeetingReportDocument, {
      meeting: {
        title: meeting.title,
        date: meeting.date,
        project_name: projectName,
        transcription: meeting.transcription,
      },
      tasks: taskData,
    });

    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    const buffer = await renderToBuffer(element as any);

    const safeName = meeting.title.replace(/[^a-zA-Z0-9-_ ]/g, "").replace(/\s+/g, "-").toLowerCase();
    const dateStr = new Date(meeting.date).toISOString().split("T")[0];

    return new NextResponse(new Uint8Array(buffer), {
      headers: {
        "Content-Type": "application/pdf",
        "Content-Disposition": `attachment; filename="ata-${safeName}-${dateStr}.pdf"`,
      },
    });
  } catch (error) {
    console.error("[GET /api/reports/meeting/[id]]", error);
    return NextResponse.json({ success: false, error: "Erro ao gerar PDF" }, { status: 500 });
  }
}
