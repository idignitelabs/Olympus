import { NextRequest, NextResponse } from "next/server";
import { auth } from "@/lib/auth";
import { createServerSupabaseClient } from "@/lib/supabase/server";
import type { ApiResponse } from "@/types/api";
import type { MeetingBusiness } from "@/types/database";

type Params = { params: Promise<{ id: string }> };

export async function GET(
  _request: NextRequest,
  context: Params
): Promise<NextResponse<ApiResponse<MeetingBusiness[]>>> {
  try {
    const session = await auth();
    if (!session?.user) {
      return NextResponse.json(
        { success: false, error: "Nao autorizado" },
        { status: 401 }
      );
    }

    const { id } = await context.params;
    const supabase = await createServerSupabaseClient();
    const { data, error } = await supabase
      .from("meeting_businesses")
      .select("*, business:businesses(*)")
      .eq("meeting_id", id);

    if (error) {
      return NextResponse.json(
        { success: false, error: error.message },
        { status: 500 }
      );
    }

    return NextResponse.json({ success: true, data: data ?? [] });
  } catch (error) {
    console.error("Meeting businesses fetch error:", error);
    return NextResponse.json(
      { success: false, error: "Erro ao buscar negocios da reuniao" },
      { status: 500 }
    );
  }
}

export async function POST(
  request: NextRequest,
  context: Params
): Promise<NextResponse<ApiResponse<MeetingBusiness[]>>> {
  try {
    const session = await auth();
    if (!session?.user) {
      return NextResponse.json(
        { success: false, error: "Nao autorizado" },
        { status: 401 }
      );
    }

    const { id } = await context.params;
    const body = await request.json();
    const { business_ids } = body as { business_ids: string[] };

    if (!business_ids?.length) {
      return NextResponse.json(
        { success: false, error: "business_ids obrigatorio" },
        { status: 400 }
      );
    }

    const supabase = await createServerSupabaseClient();

    // Remove existing associations
    await supabase.from("meeting_businesses").delete().eq("meeting_id", id);

    // Insert new associations
    const rows = business_ids.map((bizId) => ({
      meeting_id: id,
      business_id: bizId,
    }));

    const { data, error } = await supabase
      .from("meeting_businesses")
      .insert(rows)
      .select("*, business:businesses(*)");

    if (error) {
      return NextResponse.json(
        { success: false, error: error.message },
        { status: 500 }
      );
    }

    return NextResponse.json({ success: true, data: data ?? [] });
  } catch (error) {
    console.error("Meeting businesses update error:", error);
    return NextResponse.json(
      { success: false, error: "Erro ao atualizar negocios da reuniao" },
      { status: 500 }
    );
  }
}
