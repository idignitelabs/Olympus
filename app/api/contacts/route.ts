import { NextRequest, NextResponse } from "next/server";
import { auth } from "@/lib/auth";
import { createServiceRoleClient } from "@/lib/supabase/server";
import { getBusinessIdFromRequest } from "@/lib/business-utils";
import { createContactSchema } from "@/lib/validations";
import type { ApiResponse } from "@/types/api";
import type { Contact } from "@/types/database";

export async function GET(
  request: NextRequest
): Promise<NextResponse<ApiResponse<{ data: Contact[]; total: number }>>> {
  try {
    const session = await auth();
    if (!session?.user) {
      return NextResponse.json(
        { success: false, error: "Nao autorizado" },
        { status: 401 }
      );
    }

    const { searchParams } = request.nextUrl;
    const page = Math.max(1, parseInt(searchParams.get("page") || "1"));
    const limit = Math.min(100, Math.max(1, parseInt(searchParams.get("limit") || "20")));
    const search = searchParams.get("search") || "";
    const origin = searchParams.get("origin") || "";
    const stage = searchParams.get("stage") || "";
    const tags = searchParams.get("tags") || "";

    const from = (page - 1) * limit;
    const to = from + limit - 1;

    const businessId = getBusinessIdFromRequest(request);
    const supabase = createServiceRoleClient();
    let query = supabase
      .from("contacts")
      .select("*, pipeline_stage:pipeline_stages(*)", { count: "exact" });

    if (businessId) {
      query = query.eq("business_id", businessId);
    }

    if (search) {
      query = query.or(`name.ilike.%${search}%,email.ilike.%${search}%`);
    }
    if (origin) {
      query = query.eq("origin", origin);
    }
    if (stage) {
      query = query.eq("stage_id", stage);
    }
    if (tags) {
      const tagList = tags.split(",").map((t) => t.trim()).filter(Boolean);
      if (tagList.length > 0) {
        query = query.overlaps("tags", tagList);
      }
    }

    query = query.order("created_at", { ascending: false }).range(from, to);

    const { data, error, count } = await query;

    if (error) {
      return NextResponse.json(
        { success: false, error: error.message },
        { status: 500 }
      );
    }

    return NextResponse.json({
      success: true,
      data: { data: data ?? [], total: count ?? 0 },
    });
  } catch (error) {
    console.error("[GET /api/contacts]", error);
    return NextResponse.json(
      { success: false, error: "Erro ao buscar contatos" },
      { status: 500 }
    );
  }
}

export async function POST(
  request: NextRequest
): Promise<NextResponse<ApiResponse<Contact>>> {
  try {
    const session = await auth();
    if (!session?.user) {
      return NextResponse.json(
        { success: false, error: "Nao autorizado" },
        { status: 401 }
      );
    }

    const body = await request.json();
    const parsed = createContactSchema.safeParse(body);
    if (!parsed.success) {
      return NextResponse.json(
        {
          success: false,
          error: parsed.error.issues.map((i) => i.message).join(", "),
        },
        { status: 400 }
      );
    }

    const businessId = body.business_id || getBusinessIdFromRequest(request);
    const supabase = createServiceRoleClient();
    const { data, error } = await supabase
      .from("contacts")
      .insert({ ...parsed.data, ...(businessId ? { business_id: businessId } : {}) })
      .select("*, pipeline_stage:pipeline_stages(*)")
      .single();

    if (error) {
      return NextResponse.json(
        { success: false, error: error.message },
        { status: 500 }
      );
    }

    return NextResponse.json({ success: true, data }, { status: 201 });
  } catch (error) {
    console.error("[POST /api/contacts]", error);
    return NextResponse.json(
      { success: false, error: "Erro ao criar contato" },
      { status: 500 }
    );
  }
}
