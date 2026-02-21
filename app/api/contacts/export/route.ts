import { NextRequest, NextResponse } from "next/server";
import { auth } from "@/lib/auth";
import { createServiceRoleClient } from "@/lib/supabase/server";
import { getBusinessIdFromRequest } from "@/lib/business-utils";

export async function GET(request: NextRequest): Promise<NextResponse> {
  try {
    const session = await auth();
    if (!session?.user) {
      return NextResponse.json(
        { success: false, error: "Nao autorizado" },
        { status: 401 }
      );
    }

    const { searchParams } = request.nextUrl;
    const search = searchParams.get("search") || "";
    const origin = searchParams.get("origin") || "";
    const stage = searchParams.get("stage") || "";
    const tags = searchParams.get("tags") || "";

    const businessId = getBusinessIdFromRequest(request);
    const supabase = createServiceRoleClient();
    let query = supabase
      .from("contacts")
      .select("*, pipeline_stage:pipeline_stages(name)");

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

    query = query.order("created_at", { ascending: false });

    const { data, error } = await query;

    if (error) {
      return NextResponse.json(
        { success: false, error: error.message },
        { status: 500 }
      );
    }

    const contacts = data ?? [];

    const headers = ["nome", "email", "telefone", "instagram", "origem", "tags", "estagio", "notas"];
    const csvRows = [headers.join(",")];

    for (const c of contacts) {
      const stageName = c.pipeline_stage?.name ?? "";
      const row = [
        escapeCsv(c.name),
        escapeCsv(c.email ?? ""),
        escapeCsv(c.phone ?? ""),
        escapeCsv(c.instagram ?? ""),
        escapeCsv(c.origin),
        escapeCsv((c.tags ?? []).join(";")),
        escapeCsv(stageName),
        escapeCsv(c.notes ?? ""),
      ];
      csvRows.push(row.join(","));
    }

    const csv = csvRows.join("\n");

    return new NextResponse(csv, {
      status: 200,
      headers: {
        "Content-Type": "text/csv; charset=utf-8",
        "Content-Disposition": `attachment; filename="contatos-${new Date().toISOString().split("T")[0]}.csv"`,
      },
    });
  } catch (error) {
    console.error("[GET /api/contacts/export]", error);
    return NextResponse.json(
      { success: false, error: "Erro ao exportar contatos" },
      { status: 500 }
    );
  }
}

function escapeCsv(value: string): string {
  if (value.includes(",") || value.includes('"') || value.includes("\n")) {
    return `"${value.replace(/"/g, '""')}"`;
  }
  return value;
}
