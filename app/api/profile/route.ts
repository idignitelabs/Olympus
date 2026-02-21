import { NextRequest, NextResponse } from "next/server";
import { auth } from "@/lib/auth";
import { createServerSupabaseClient } from "@/lib/supabase/server";

export async function GET() {
  try {
    const session = await auth();
    if (!session?.user?.id) {
      return NextResponse.json({ success: false, error: "Nao autorizado" }, { status: 401 });
    }

    const supabase = await createServerSupabaseClient();

    const { data: profile } = await supabase
      .from("user_profiles")
      .select("*")
      .eq("user_id", session.user.id)
      .single();

    return NextResponse.json({
      success: true,
      data: profile || {
        user_id: session.user.id,
        display_name: session.user.name || "",
        role_title: "",
        whatsapp: "",
        avatar_url: session.user.image || "",
      },
    });
  } catch (error) {
    console.error("[GET /api/profile]", error);
    return NextResponse.json({ success: false, error: "Erro ao buscar perfil" }, { status: 500 });
  }
}

export async function PATCH(request: NextRequest) {
  try {
    const session = await auth();
    if (!session?.user?.id) {
      return NextResponse.json({ success: false, error: "Nao autorizado" }, { status: 401 });
    }

    const body = await request.json();
    const { display_name, role_title, whatsapp } = body;

    const supabase = await createServerSupabaseClient();

    const { data, error } = await supabase
      .from("user_profiles")
      .upsert(
        {
          user_id: session.user.id,
          display_name: display_name || session.user.name,
          role_title: role_title || "",
          whatsapp: whatsapp || "",
          updated_at: new Date().toISOString(),
        },
        { onConflict: "user_id" }
      )
      .select()
      .single();

    if (error) {
      return NextResponse.json({ success: false, error: error.message }, { status: 500 });
    }

    return NextResponse.json({ success: true, data });
  } catch (error) {
    console.error("[PATCH /api/profile]", error);
    return NextResponse.json({ success: false, error: "Erro ao atualizar perfil" }, { status: 500 });
  }
}
