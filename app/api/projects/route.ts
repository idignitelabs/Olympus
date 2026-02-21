import { NextRequest, NextResponse } from "next/server";
import { auth } from "@/lib/auth";
import { createServerSupabaseClient } from "@/lib/supabase/server";
import { getBusinessIdFromRequest } from "@/lib/business-utils";
import type { ApiResponse } from "@/types/api";
import type { Project } from "@/types/database";

export async function GET(request: NextRequest): Promise<NextResponse<ApiResponse<Project[]>>> {
  try {
    const session = await auth();
    if (!session?.user) {
      return NextResponse.json(
        { success: false, error: "Nao autorizado" },
        { status: 401 }
      );
    }

    const businessId = getBusinessIdFromRequest(request);
    const supabase = await createServerSupabaseClient();
    let query = supabase
      .from("projects")
      .select("*");

    if (businessId) query = query.eq("business_id", businessId);

    const { data, error } = await query.order("created_at", { ascending: false });

    if (error) {
      return NextResponse.json(
        { success: false, error: error.message },
        { status: 500 }
      );
    }

    return NextResponse.json({ success: true, data: data ?? [] });
  } catch (error) {
    console.error("Projects fetch error:", error);
    return NextResponse.json(
      { success: false, error: "Erro ao buscar projetos" },
      { status: 500 }
    );
  }
}

export async function POST(
  request: NextRequest
): Promise<NextResponse<ApiResponse<Project>>> {
  try {
    const session = await auth();
    if (!session?.user) {
      return NextResponse.json(
        { success: false, error: "Nao autorizado" },
        { status: 401 }
      );
    }

    const body = await request.json();
    const { name, description } = body as {
      name: string;
      description?: string;
      business_id?: string;
    };

    if (!name?.trim()) {
      return NextResponse.json(
        { success: false, error: "Nome do projeto obrigatorio" },
        { status: 400 }
      );
    }

    const businessId = body.business_id || getBusinessIdFromRequest(request);
    const supabase = await createServerSupabaseClient();
    const { data, error } = await supabase
      .from("projects")
      .insert({
        name: name.trim(),
        description: description?.trim() || null,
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
    console.error("Project create error:", error);
    return NextResponse.json(
      { success: false, error: "Erro ao criar projeto" },
      { status: 500 }
    );
  }
}
