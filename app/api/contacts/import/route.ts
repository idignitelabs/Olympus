import { NextRequest, NextResponse } from "next/server";
import { auth } from "@/lib/auth";
import { createServiceRoleClient } from "@/lib/supabase/server";
import { importContactRowSchema } from "@/lib/validations";
import { getBusinessIdFromRequest } from "@/lib/business-utils";
import type { ApiResponse } from "@/types/api";

interface ImportResult {
  imported: number;
  errors: { row: number; message: string }[];
}

export async function POST(
  request: NextRequest
): Promise<NextResponse<ApiResponse<ImportResult>>> {
  try {
    const session = await auth();
    if (!session?.user) {
      return NextResponse.json(
        { success: false, error: "Nao autorizado" },
        { status: 401 }
      );
    }

    const body = await request.json();
    const businessId = body.business_id || getBusinessIdFromRequest(request);

    if (!Array.isArray(body.rows)) {
      return NextResponse.json(
        { success: false, error: "Campo 'rows' deve ser um array" },
        { status: 400 }
      );
    }

    const validContacts: Record<string, unknown>[] = [];
    const errors: { row: number; message: string }[] = [];

    for (let i = 0; i < body.rows.length; i++) {
      const parsed = importContactRowSchema.safeParse(body.rows[i]);
      if (!parsed.success) {
        errors.push({
          row: i + 1,
          message: parsed.error.issues.map((issue) => issue.message).join(", "),
        });
      } else {
        const { tags: tagsStr, ...rest } = parsed.data;
        const tags = tagsStr
          ? tagsStr.split(";").map((t) => t.trim()).filter(Boolean)
          : [];
        validContacts.push({ ...rest, tags, ...(businessId ? { business_id: businessId } : {}) });
      }
    }

    let imported = 0;
    if (validContacts.length > 0) {
      const supabase = createServiceRoleClient();
      const { data, error } = await supabase
        .from("contacts")
        .insert(validContacts)
        .select();

      if (error) {
        return NextResponse.json(
          { success: false, error: error.message },
          { status: 500 }
        );
      }

      imported = data?.length ?? 0;
    }

    return NextResponse.json({
      success: true,
      data: { imported, errors },
    });
  } catch (error) {
    console.error("[POST /api/contacts/import]", error);
    return NextResponse.json(
      { success: false, error: "Erro ao importar contatos" },
      { status: 500 }
    );
  }
}
