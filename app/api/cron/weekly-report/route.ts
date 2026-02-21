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

    const results: { businessId: string; businessName: string; emailsSent: number; filePath: string }[] = [];

    for (const business of businesses ?? []) {
      // Generate metrics PDF for last 7 days, scoped to this business
      const now = new Date();
      const weekAgo = new Date(now);
      weekAgo.setDate(weekAgo.getDate() - 7);

      const appUrl = process.env.NEXTAUTH_URL || process.env.VERCEL_URL || "http://localhost:3000";
      const metricsUrl = `${appUrl}/api/reports/metrics?startDate=${weekAgo.toISOString().split("T")[0]}&endDate=${now.toISOString().split("T")[0]}&business_id=${business.id}`;

      // Fetch the PDF from our own endpoint using service-level auth
      const pdfResponse = await fetch(metricsUrl, {
        headers: { Cookie: "" }, // Internal call
      });

      if (!pdfResponse.ok) {
        console.error(`[Cron/weekly-report] Failed to generate PDF for business ${business.name}`);
        continue;
      }

      const pdfBuffer = Buffer.from(await pdfResponse.arrayBuffer());
      const dateStr = now.toISOString().split("T")[0];
      const filePath = `weekly/${business.id}/${dateStr}-relatorio-semanal.pdf`;

      // Save to Supabase Storage
      const { error: uploadError } = await supabase.storage
        .from("reports")
        .upload(filePath, pdfBuffer, {
          contentType: "application/pdf",
          upsert: true,
        });

      if (uploadError) {
        console.error(`[Cron/weekly-report] Upload error for business ${business.name}:`, uploadError);
      }

      // Send email with PDF attachment to active members of this business
      const resendKey = process.env.RESEND_API_KEY;
      let emailsSent = 0;

      if (resendKey) {
        const { data: memberLinks } = await supabase
          .from("business_members")
          .select("member_id")
          .eq("business_id", business.id);

        const memberIds = (memberLinks ?? []).map((l) => l.member_id);
        let members: { email: string; name: string }[] = [];
        if (memberIds.length > 0) {
          const { data } = await supabase
            .from("team_members")
            .select("email, name")
            .in("id", memberIds)
            .eq("is_active", true);
          members = data ?? [];
        }

        const fromAddress = process.env.RESEND_FROM || "Olympus <onboarding@resend.dev>";
        const period = `${weekAgo.toLocaleDateString("pt-BR")} - ${now.toLocaleDateString("pt-BR")}`;

        for (const member of members) {
          try {
            const response = await fetch("https://api.resend.com/emails", {
              method: "POST",
              headers: {
                Authorization: `Bearer ${resendKey}`,
                "Content-Type": "application/json",
              },
              body: JSON.stringify({
                from: fromAddress,
                to: member.email,
                subject: `Relatorio Semanal PDF - ${business.name} - ${period}`,
                html: `
                  <div style="font-family: sans-serif; max-width: 600px; margin: 0 auto; padding: 20px;">
                    <h2>Relatorio Semanal - ${business.name}</h2>
                    <p>Ola ${member.name},</p>
                    <p>Segue em anexo o relatorio semanal de metricas do periodo <strong>${period}</strong>.</p>
                    <p>Acesse o <strong>Olympus</strong> para mais detalhes.</p>
                    <hr style="border: none; border-top: 1px solid #eee; margin: 20px 0;" />
                    <p style="color: #999; font-size: 12px;">Olympus - Relatorio Automatico</p>
                  </div>
                `,
                attachments: [
                  {
                    filename: `relatorio-semanal-${business.name.toLowerCase().replace(/\s+/g, "-")}-${dateStr}.pdf`,
                    content: pdfBuffer.toString("base64"),
                  },
                ],
              }),
            });
            if (response.ok) emailsSent++;
          } catch {
            // continue
          }
        }
      }

      console.log(`[Cron/weekly-report] Business ${business.name}: PDF generated, ${emailsSent} emails sent`);
      results.push({ businessId: business.id, businessName: business.name, emailsSent, filePath });
    }

    const totalEmails = results.reduce((sum, r) => sum + r.emailsSent, 0);
    console.log(`[Cron/weekly-report] Total: ${results.length} businesses, ${totalEmails} emails sent`);
    return NextResponse.json({ success: true, results });
  } catch (error) {
    console.error("[Cron/weekly-report] Error:", error);
    return NextResponse.json({ error: "Internal error" }, { status: 500 });
  }
}
