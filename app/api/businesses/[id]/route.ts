import { NextRequest, NextResponse } from "next/server";
import { auth } from "@/lib/auth";
import { createServerSupabaseClient } from "@/lib/supabase/server";
import { updateBusinessSchema } from "@/lib/validations";
import type { ApiResponse } from "@/types/api";
import type { Business } from "@/types/database";

type Params = { params: Promise<{ id: string }> };

export async function GET(
  _request: NextRequest,
  context: Params
): Promise<NextResponse<ApiResponse<Business>>> {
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
      .from("businesses")
      .select("*")
      .eq("id", id)
      .single();

    if (error || !data) {
      return NextResponse.json(
        { success: false, error: "Negocio nao encontrado" },
        { status: 404 }
      );
    }

    return NextResponse.json({ success: true, data });
  } catch (error) {
    console.error("Business fetch error:", error);
    return NextResponse.json(
      { success: false, error: "Erro ao buscar negocio" },
      { status: 500 }
    );
  }
}

export async function PATCH(
  request: NextRequest,
  context: Params
): Promise<NextResponse<ApiResponse<Business>>> {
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
    const parsed = updateBusinessSchema.safeParse(body);
    if (!parsed.success) {
      return NextResponse.json(
        { success: false, error: parsed.error.issues[0].message },
        { status: 400 }
      );
    }

    const supabase = await createServerSupabaseClient();
    const { data, error } = await supabase
      .from("businesses")
      .update(parsed.data)
      .eq("id", id)
      .select()
      .single();

    if (error) {
      if (error.code === "23505") {
        return NextResponse.json(
          { success: false, error: "Slug ja existe" },
          { status: 409 }
        );
      }
      return NextResponse.json(
        { success: false, error: error.message },
        { status: 500 }
      );
    }

    return NextResponse.json({ success: true, data });
  } catch (error) {
    console.error("Business update error:", error);
    return NextResponse.json(
      { success: false, error: "Erro ao atualizar negocio" },
      { status: 500 }
    );
  }
}

export async function DELETE(
  _request: NextRequest,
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
    const supabase = await createServerSupabaseClient();
    const { error } = await supabase
      .from("businesses")
      .update({ is_active: false })
      .eq("id", id);

    if (error) {
      return NextResponse.json(
        { success: false, error: error.message },
        { status: 500 }
      );
    }

    return NextResponse.json({ success: true, data: null });
  } catch (error) {
    console.error("Business delete error:", error);
    return NextResponse.json(
      { success: false, error: "Erro ao desativar negocio" },
      { status: 500 }
    );
  }
}
