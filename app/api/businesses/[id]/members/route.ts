import { NextRequest, NextResponse } from "next/server";
import { auth } from "@/lib/auth";
import { createServerSupabaseClient } from "@/lib/supabase/server";
import { addBusinessMemberSchema } from "@/lib/validations";
import type { ApiResponse } from "@/types/api";
import type { BusinessMember } from "@/types/database";

type Params = { params: Promise<{ id: string }> };

export async function GET(
  _request: NextRequest,
  context: Params
): Promise<NextResponse<ApiResponse<BusinessMember[]>>> {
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
      .from("business_members")
      .select("*, team_member:team_members(*)")
      .eq("business_id", id)
      .order("created_at");

    if (error) {
      return NextResponse.json(
        { success: false, error: error.message },
        { status: 500 }
      );
    }

    return NextResponse.json({ success: true, data: data ?? [] });
  } catch (error) {
    console.error("Business members fetch error:", error);
    return NextResponse.json(
      { success: false, error: "Erro ao buscar membros" },
      { status: 500 }
    );
  }
}

export async function POST(
  request: NextRequest,
  context: Params
): Promise<NextResponse<ApiResponse<BusinessMember>>> {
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
    const parsed = addBusinessMemberSchema.safeParse(body);
    if (!parsed.success) {
      return NextResponse.json(
        { success: false, error: parsed.error.issues[0].message },
        { status: 400 }
      );
    }

    const supabase = await createServerSupabaseClient();
    const { data, error } = await supabase
      .from("business_members")
      .insert({ ...parsed.data, business_id: id })
      .select()
      .single();

    if (error) {
      if (error.code === "23505") {
        return NextResponse.json(
          { success: false, error: "Membro ja existe neste negocio" },
          { status: 409 }
        );
      }
      return NextResponse.json(
        { success: false, error: error.message },
        { status: 500 }
      );
    }

    return NextResponse.json({ success: true, data }, { status: 201 });
  } catch (error) {
    console.error("Business member add error:", error);
    return NextResponse.json(
      { success: false, error: "Erro ao adicionar membro" },
      { status: 500 }
    );
  }
}

export async function DELETE(
  request: NextRequest,
  context: Params
): Promise<NextResponse<ApiResponse<null>>> {
  try {
    const session = await auth();
    if (!session?.user) {
      return NextResponse.json(
        { success: false, error: "Nao autorizado" },
        { status: 401 }
      );
    }

    const { id } = await context.params;
    const { searchParams } = request.nextUrl;
    const memberId = searchParams.get("memberId");

    if (!memberId) {
      return NextResponse.json(
        { success: false, error: "memberId obrigatorio" },
        { status: 400 }
      );
    }

    const supabase = await createServerSupabaseClient();
    const { error } = await supabase
      .from("business_members")
      .delete()
      .eq("id", memberId)
      .eq("business_id", id);

    if (error) {
      return NextResponse.json(
        { success: false, error: error.message },
        { status: 500 }
      );
    }

    return NextResponse.json({ success: true, data: null });
  } catch (error) {
    console.error("Business member remove error:", error);
    return NextResponse.json(
      { success: false, error: "Erro ao remover membro" },
      { status: 500 }
    );
  }
}
