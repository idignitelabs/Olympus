import { NextRequest, NextResponse } from "next/server";
import { auth } from "@/lib/auth";
import { createServerSupabaseClient } from "@/lib/supabase/server";
import { getBusinessIdFromRequest } from "@/lib/business-utils";
import { createTeamMemberSchema } from "@/lib/validations";
import type { ApiResponse } from "@/types/api";
import type { TeamMember } from "@/types/database";

export async function GET(request: NextRequest): Promise<NextResponse<ApiResponse<TeamMember[]>>> {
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

    if (businessId) {
      // Filter team members by business membership
      const { data: memberLinks } = await supabase
        .from("business_members")
        .select("member_id")
        .eq("business_id", businessId);

      const memberIds = (memberLinks ?? []).map((l) => l.member_id);

      if (memberIds.length === 0) {
        return NextResponse.json({ success: true, data: [] });
      }

      const { data, error } = await supabase
        .from("team_members")
        .select("*")
        .in("id", memberIds)
        .eq("is_active", true)
        .order("name", { ascending: true });

      if (error) {
        return NextResponse.json(
          { success: false, error: error.message },
          { status: 500 }
        );
      }

      return NextResponse.json({ success: true, data: data ?? [] });
    }

    // No business filter — return all active members (Olympus unified view)
    const { data, error } = await supabase
      .from("team_members")
      .select("*")
      .eq("is_active", true)
      .order("name", { ascending: true });

    if (error) {
      return NextResponse.json(
        { success: false, error: error.message },
        { status: 500 }
      );
    }

    return NextResponse.json({ success: true, data: data ?? [] });
  } catch (error) {
    console.error("[GET /api/team]", error);
    return NextResponse.json(
      { success: false, error: "Erro ao listar membros da equipe" },
      { status: 500 }
    );
  }
}

export async function POST(
  request: NextRequest
): Promise<NextResponse<ApiResponse<TeamMember>>> {
  try {
    const session = await auth();
    if (!session?.user) {
      return NextResponse.json(
        { success: false, error: "Nao autorizado" },
        { status: 401 }
      );
    }

    const body = await request.json();
    const parsed = createTeamMemberSchema.safeParse(body);

    if (!parsed.success) {
      return NextResponse.json(
        {
          success: false,
          error: parsed.error.issues.map((i) => i.message).join(", "),
        },
        { status: 400 }
      );
    }

    const supabase = await createServerSupabaseClient();

    // Check email uniqueness
    const { data: existing } = await supabase
      .from("team_members")
      .select("id")
      .eq("email", parsed.data.email)
      .maybeSingle();

    if (existing) {
      return NextResponse.json(
        { success: false, error: "Ja existe um membro com este email" },
        { status: 409 }
      );
    }

    const { data, error } = await supabase
      .from("team_members")
      .insert({
        name: parsed.data.name,
        email: parsed.data.email,
        role: parsed.data.role,
        whatsapp_number: parsed.data.whatsapp_number ?? null,
      })
      .select()
      .single();

    if (error) {
      return NextResponse.json(
        { success: false, error: error.message },
        { status: 500 }
      );
    }

    return NextResponse.json(
      { success: true, data },
      { status: 201 }
    );
  } catch (error) {
    console.error("[POST /api/team]", error);
    return NextResponse.json(
      { success: false, error: "Erro ao criar membro da equipe" },
      { status: 500 }
    );
  }
}
