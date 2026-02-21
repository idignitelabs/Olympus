import { NextRequest, NextResponse } from "next/server";
import { auth } from "@/lib/auth";
import { createServerSupabaseClient } from "@/lib/supabase/server";
import { getBusinessIdFromRequest } from "@/lib/business-utils";
import type { PaginatedApiResponse } from "@/types/api";
import type { Task } from "@/types/database";

export async function GET(
  request: NextRequest
): Promise<NextResponse<PaginatedApiResponse<Task[]>>> {
  try {
    const session = await auth();
    if (!session?.user) {
      return NextResponse.json(
        { success: false, error: "Nao autorizado" },
        { status: 401 }
      );
    }

    const { searchParams } = request.nextUrl;
    const page = Math.max(1, parseInt(searchParams.get("page") ?? "1", 10) || 1);
    const limit = Math.min(
      100,
      Math.max(1, parseInt(searchParams.get("limit") ?? "20", 10) || 20)
    );

    const from = (page - 1) * limit;
    const to = from + limit - 1;

    const businessId = getBusinessIdFromRequest(request);
    const supabase = await createServerSupabaseClient();

    // Build count query
    let countQuery = supabase.from("tasks").select("*", { count: "exact", head: true });
    if (businessId) countQuery = countQuery.eq("business_id", businessId);

    // Build data query
    let dataQuery = supabase
      .from("tasks")
      .select("*");
    if (businessId) dataQuery = dataQuery.eq("business_id", businessId);
    dataQuery = dataQuery.order("created_at", { ascending: false }).range(from, to);

    // Fetch total count and paginated data in parallel
    const [countResult, dataResult] = await Promise.all([
      countQuery,
      dataQuery,
    ]);

    if (countResult.error) {
      return NextResponse.json(
        { success: false, error: countResult.error.message },
        { status: 500 }
      );
    }

    if (dataResult.error) {
      return NextResponse.json(
        { success: false, error: dataResult.error.message },
        { status: 500 }
      );
    }

    const total = countResult.count ?? 0;
    const totalPages = Math.ceil(total / limit);

    return NextResponse.json({
      success: true,
      data: dataResult.data ?? [],
      pagination: {
        page,
        limit,
        total,
        totalPages,
      },
    });
  } catch (error) {
    console.error("Tasks fetch error:", error);
    return NextResponse.json(
      { success: false, error: "Erro ao buscar tarefas" },
      { status: 500 }
    );
  }
}
