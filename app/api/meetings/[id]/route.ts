import { NextRequest, NextResponse } from "next/server";
import { auth } from "@/lib/auth";
import { createServerSupabaseClient } from "@/lib/supabase/server";
import type { ApiResponse } from "@/types/api";
import type { Meeting } from "@/types/database";

export async function GET(
  _request: NextRequest,
  { params }: { params: Promise<{ id: string }> }
): Promise<NextResponse<ApiResponse<Meeting>>> {
  try {
    const session = await auth();
    if (!session?.user) {
      return NextResponse.json(
        { success: false, error: "Nao autorizado" },
        { status: 401 }
      );
    }

    const { id } = await params;
    const supabase = await createServerSupabaseClient();
    const { data, error } = await supabase
      .from("meetings")
      .select("*")
      .eq("id", id)
      .single();

    if (error || !data) {
      return NextResponse.json(
        { success: false, error: "Reuniao nao encontrada" },
        { status: 404 }
      );
    }

    return NextResponse.json({ success: true, data });
  } catch (error) {
    console.error("Meeting fetch error:", error);
    return NextResponse.json(
      { success: false, error: "Erro ao buscar reuniao" },
      { status: 500 }
    );
  }
}

export async function PATCH(
  request: NextRequest,
  { params }: { params: Promise<{ id: string }> }
): Promise<NextResponse<ApiResponse<Meeting>>> {
  try {
    const session = await auth();
    if (!session?.user) {
      return NextResponse.json(
        { success: false, error: "Nao autorizado" },
        { status: 401 }
      );
    }

    const { id } = await params;
    const body = await request.json();

    // Only allow updating specific fields
    const allowedFields = ["title", "date", "project_id"];
    const updates: Record<string, unknown> = {};
    for (const field of allowedFields) {
      if (field in body) {
        updates[field] = body[field];
      }
    }

    if (Object.keys(updates).length === 0) {
      return NextResponse.json(
        { success: false, error: "Nenhum campo para atualizar" },
        { status: 400 }
      );
    }

    const supabase = await createServerSupabaseClient();
    const { data, error } = await supabase
      .from("meetings")
      .update(updates)
      .eq("id", id)
      .select()
      .single();

    if (error || !data) {
      return NextResponse.json(
        { success: false, error: error?.message || "Reuniao nao encontrada" },
        { status: error ? 500 : 404 }
      );
    }

    return NextResponse.json({ success: true, data });
  } catch (error) {
    console.error("Meeting update error:", error);
    return NextResponse.json(
      { success: false, error: "Erro ao atualizar reuniao" },
      { status: 500 }
    );
  }
}

export async function DELETE(
  _request: NextRequest,
  { params }: { params: Promise<{ id: string }> }
): Promise<NextResponse<ApiResponse>> {
  try {
    const session = await auth();
    if (!session?.user) {
      return NextResponse.json(
        { success: false, error: "Nao autorizado" },
        { status: 401 }
      );
    }

    const { id } = await params;
    const supabase = await createServerSupabaseClient();

    // Fetch meeting to get audio_url for storage cleanup
    const { data: meeting } = await supabase
      .from("meetings")
      .select("audio_url")
      .eq("id", id)
      .single();

    // Delete from storage if audio exists
    if (meeting?.audio_url) {
      const path = meeting.audio_url.split("/meeting-recordings/")[1];
      if (path) {
        await supabase.storage.from("meeting-recordings").remove([path]);
      }
    }

    // Delete meeting (cascades to ai_extractions)
    const { error } = await supabase.from("meetings").delete().eq("id", id);

    if (error) {
      return NextResponse.json(
        { success: false, error: error.message },
        { status: 500 }
      );
    }

    return NextResponse.json({ success: true });
  } catch (error) {
    console.error("Meeting delete error:", error);
    return NextResponse.json(
      { success: false, error: "Erro ao deletar reuniao" },
      { status: 500 }
    );
  }
}
