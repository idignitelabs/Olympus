import { NextRequest, NextResponse } from "next/server";
import { auth } from "@/lib/auth";
import { createServiceRoleClient } from "@/lib/supabase/server";
import { getBusinessIdFromRequest } from "@/lib/business-utils";
import type { ApiResponse } from "@/types/api";
import type { Pipeline, PipelineStage } from "@/types/database";

interface PipelineWithStages extends Pipeline {
  pipeline_stages: PipelineStage[];
}

export async function GET(request: NextRequest): Promise<NextResponse<ApiResponse<PipelineWithStages[]>>> {
  try {
    const session = await auth();
    if (!session?.user) {
      return NextResponse.json(
        { success: false, error: "Nao autorizado" },
        { status: 401 }
      );
    }

    const businessId = getBusinessIdFromRequest(request);
    const supabase = createServiceRoleClient();
    let query = supabase
      .from("pipelines")
      .select("*, pipeline_stages(*)");

    if (businessId) query = query.eq("business_id", businessId);

    const { data, error } = await query.order("created_at", { ascending: true });

    if (error) {
      return NextResponse.json(
        { success: false, error: error.message },
        { status: 500 }
      );
    }

    // Sort stages by position within each pipeline
    const pipelines = (data ?? []).map((p: PipelineWithStages) => ({
      ...p,
      pipeline_stages: (p.pipeline_stages ?? []).sort(
        (a: PipelineStage, b: PipelineStage) => a.position - b.position
      ),
    }));

    return NextResponse.json({ success: true, data: pipelines });
  } catch (error) {
    console.error("[GET /api/pipelines]", error);
    return NextResponse.json(
      { success: false, error: "Erro ao buscar pipelines" },
      { status: 500 }
    );
  }
}
