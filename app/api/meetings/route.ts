import { NextRequest, NextResponse } from "next/server";
import { auth } from "@/lib/auth";
import { createServerSupabaseClient } from "@/lib/supabase/server";
import { getBusinessIdFromRequest } from "@/lib/business-utils";
import type { Meeting } from "@/types/database";

interface PaginatedResponse {
  success: boolean;
  data: Meeting[];
  total: number;
  page: number;
  totalPages: number;
  error?: string;
}

export async function GET(
  request: NextRequest
): Promise<NextResponse<PaginatedResponse>> {
  try {
    const session = await auth();
    if (!session?.user) {
      return NextResponse.json(
        { success: false, data: [], total: 0, page: 1, totalPages: 0, error: "Nao autorizado" },
        { status: 401 }
      );
    }

    const { searchParams } = request.nextUrl;
    const page = Math.max(1, parseInt(searchParams.get("page") || "1", 10));
    const limit = Math.min(100, Math.max(1, parseInt(searchParams.get("limit") || "20", 10)));
    const from = (page - 1) * limit;
    const to = from + limit - 1;

    const search = searchParams.get("search")?.trim() || "";
    const businessId = getBusinessIdFromRequest(request);
    const supabase = await createServerSupabaseClient();

    // Build query with optional search
    let countQuery = supabase.from("meetings").select("*", { count: "exact", head: true });
    let dataQuery = supabase.from("meetings").select("*");

    if (businessId) {
      countQuery = countQuery.eq("business_id", businessId);
      dataQuery = dataQuery.eq("business_id", businessId);
    }

    if (search) {
      // Search in title and transcription using ILIKE
      const pattern = `%${search}%`;
      countQuery = countQuery.or(`title.ilike.${pattern},transcription.ilike.${pattern}`);
      dataQuery = dataQuery.or(`title.ilike.${pattern},transcription.ilike.${pattern}`);
    }

    // Get total count
    const { count, error: countError } = await countQuery;

    if (countError) {
      return NextResponse.json(
        { success: false, data: [], total: 0, page: 1, totalPages: 0, error: countError.message },
        { status: 500 }
      );
    }

    const total = count ?? 0;
    const totalPages = Math.ceil(total / limit);

    // Get paginated data
    const { data, error } = await dataQuery
      .order("date", { ascending: false })
      .range(from, to);

    if (error) {
      return NextResponse.json(
        { success: false, data: [], total: 0, page: 1, totalPages: 0, error: error.message },
        { status: 500 }
      );
    }

    return NextResponse.json({
      success: true,
      data: data ?? [],
      total,
      page,
      totalPages,
    });
  } catch (error) {
    console.error("Meetings fetch error:", error);
    return NextResponse.json(
      { success: false, data: [], total: 0, page: 1, totalPages: 0, error: "Erro ao buscar reunioes" },
      { status: 500 }
    );
  }
}
