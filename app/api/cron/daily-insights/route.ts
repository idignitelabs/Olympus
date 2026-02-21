import { NextRequest, NextResponse } from "next/server";
import { createServiceRoleClient } from "@/lib/supabase/server";

const CRON_SECRET = process.env.CRON_SECRET;

export async function GET(request: NextRequest) {
  const authHeader = request.headers.get("authorization");
  if (CRON_SECRET && authHeader !== `Bearer ${CRON_SECRET}`) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  try {
    const supabase = createServiceRoleClient();

    // Iterate per active business
    const { data: businesses } = await supabase
      .from("businesses")
      .select("id, name")
      .eq("is_active", true);

    const results: { businessId: string; businessName: string; insightsGenerated: number }[] = [];

    for (const business of businesses ?? []) {
      // Call the insights endpoint scoped to this business
      const appUrl = process.env.NEXTAUTH_URL || process.env.VERCEL_URL || "http://localhost:3000";
      const response = await fetch(`${appUrl}/api/dashboard/insights?business_id=${business.id}`);
      const data = await response.json();

      const count = data.data?.length ?? 0;
      console.log(`[Cron/daily-insights] Business ${business.name}: Generated ${count} insights`);
      results.push({ businessId: business.id, businessName: business.name, insightsGenerated: count });
    }

    const totalInsights = results.reduce((sum, r) => sum + r.insightsGenerated, 0);
    console.log(`[Cron/daily-insights] Total: ${results.length} businesses, ${totalInsights} insights`);
    return NextResponse.json({ success: true, results });
  } catch (error) {
    console.error("[Cron/daily-insights] Error:", error);
    return NextResponse.json({ error: "Internal error" }, { status: 500 });
  }
}
