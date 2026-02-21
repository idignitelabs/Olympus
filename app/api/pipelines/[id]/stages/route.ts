import { NextRequest, NextResponse } from "next/server";
import { auth } from "@/lib/auth";
import { createServiceRoleClient } from "@/lib/supabase/server";
import { createPipelineStageSchema, updatePipelineStageSchema } from "@/lib/validations";
import type { ApiResponse } from "@/types/api";
import type { PipelineStage } from "@/types/database";

export async function POST(
  request: NextRequest,
  { params }: { params: Promise<{ id: string }> }
): Promise<NextResponse<ApiResponse<PipelineStage>>> {
  try {
    const session = await auth();
    if (!session?.user) {
      return NextResponse.json(
        { success: false, error: "Nao autorizado" },
        { status: 401 }
      );
    }

    const { id: pipelineId } = await params;
    const body = await request.json();

    const parsed = createPipelineStageSchema.safeParse({
      ...body,
      pipeline_id: pipelineId,
    });
    if (!parsed.success) {
      return NextResponse.json(
        {
          success: false,
          error: parsed.error.issues.map((i) => i.message).join(", "),
        },
        { status: 400 }
      );
    }

    const supabase = createServiceRoleClient();
    const { data, error } = await supabase
      .from("pipeline_stages")
      .insert(parsed.data)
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
    console.error("[POST /api/pipelines/:id/stages]", error);
    return NextResponse.json(
      { success: false, error: "Erro ao criar estagio" },
      { status: 500 }
    );
  }
}

export async function PATCH(
  request: NextRequest
): Promise<NextResponse<ApiResponse<PipelineStage>>> {
  try {
    const session = await auth();
    if (!session?.user) {
      return NextResponse.json(
        { success: false, error: "Nao autorizado" },
        { status: 401 }
      );
    }

    const body = await request.json();
    const { stageId, ...rest } = body;

    if (!stageId) {
      return NextResponse.json(
        { success: false, error: "stageId obrigatorio" },
        { status: 400 }
      );
    }

    const parsed = updatePipelineStageSchema.safeParse(rest);
    if (!parsed.success) {
      return NextResponse.json(
        {
          success: false,
          error: parsed.error.issues.map((i) => i.message).join(", "),
        },
        { status: 400 }
      );
    }

    const updates = Object.fromEntries(
      Object.entries(parsed.data).filter(([, v]) => v !== undefined)
    );

    if (Object.keys(updates).length === 0) {
      return NextResponse.json(
        { success: false, error: "Nenhum campo para atualizar" },
        { status: 400 }
      );
    }

    const supabase = createServiceRoleClient();
    const { data, error } = await supabase
      .from("pipeline_stages")
      .update(updates)
      .eq("id", stageId)
      .select()
      .single();

    if (error) {
      return NextResponse.json(
        { success: false, error: error.message },
        { status: 500 }
      );
    }

    return NextResponse.json({ success: true, data });
  } catch (error) {
    console.error("[PATCH /api/pipelines/:id/stages]", error);
    return NextResponse.json(
      { success: false, error: "Erro ao atualizar estagio" },
      { status: 500 }
    );
  }
}

export async function DELETE(
  request: NextRequest
): Promise<NextResponse<ApiResponse>> {
  try {
    const session = await auth();
    if (!session?.user) {
      return NextResponse.json(
        { success: false, error: "Nao autorizado" },
        { status: 401 }
      );
    }

    const { searchParams } = request.nextUrl;
    const stageId = searchParams.get("stageId");

    if (!stageId) {
      return NextResponse.json(
        { success: false, error: "stageId obrigatorio" },
        { status: 400 }
      );
    }

    const supabase = createServiceRoleClient();
    const { error } = await supabase
      .from("pipeline_stages")
      .delete()
      .eq("id", stageId);

    if (error) {
      return NextResponse.json(
        { success: false, error: error.message },
        { status: 500 }
      );
    }

    return NextResponse.json({ success: true });
  } catch (error) {
    console.error("[DELETE /api/pipelines/:id/stages]", error);
    return NextResponse.json(
      { success: false, error: "Erro ao deletar estagio" },
      { status: 500 }
    );
  }
}
