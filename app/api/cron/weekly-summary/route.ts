import { NextRequest, NextResponse } from "next/server";
import { createServiceRoleClient } from "@/lib/supabase/server";
import { sendWhatsAppMessage } from "@/lib/api-clients/whatsapp";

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

    const allResults: { businessId: string; businessName: string; summary: Record<string, unknown>; emailsSent: number; whatsappSent: number }[] = [];

    for (const business of businesses ?? []) {
      // Date range: last 7 days
      const now = new Date();
      const weekAgo = new Date(now);
      weekAgo.setDate(weekAgo.getDate() - 7);
      const weekAgoStr = weekAgo.toISOString();

      // Tasks completed this week — scoped to business
      const { data: completedTasks } = await supabase
        .from("tasks")
        .select("id, title")
        .eq("business_id", business.id)
        .eq("status", "done")
        .gte("updated_at", weekAgoStr);

      // Tasks created this week — scoped to business
      const { data: createdTasks } = await supabase
        .from("tasks")
        .select("id")
        .eq("business_id", business.id)
        .gte("created_at", weekAgoStr);

      // Overdue tasks — scoped to business
      const { data: overdueTasks } = await supabase
        .from("tasks")
        .select("id, title, due_date, assignee_id")
        .eq("business_id", business.id)
        .lt("due_date", now.toISOString().split("T")[0])
        .neq("status", "done");

      // Meetings this week — scoped to business
      const { data: meetings } = await supabase
        .from("meetings")
        .select("id")
        .eq("business_id", business.id)
        .gte("date", weekAgoStr);

      // New contacts this week — scoped to business
      const { data: contacts } = await supabase
        .from("contacts")
        .select("id")
        .eq("business_id", business.id)
        .gte("created_at", weekAgoStr);

      const summary = {
        period: `${weekAgo.toLocaleDateString("pt-BR")} - ${now.toLocaleDateString("pt-BR")}`,
        tasksCompleted: completedTasks?.length ?? 0,
        tasksCreated: createdTasks?.length ?? 0,
        tasksOverdue: overdueTasks?.length ?? 0,
        meetingsHeld: meetings?.length ?? 0,
        newContacts: contacts?.length ?? 0,
        completedTasksList: (completedTasks ?? []).slice(0, 10).map((t) => t.title),
        overdueTasksList: (overdueTasks ?? []).slice(0, 5).map((t) => ({
          title: t.title,
          due_date: t.due_date,
        })),
      };

      // Get active team members for this business via business_members
      const { data: memberLinks } = await supabase
        .from("business_members")
        .select("member_id")
        .eq("business_id", business.id);

      const memberIds = (memberLinks ?? []).map((l) => l.member_id);
      let allMembers: { id: string; email: string; name: string; whatsapp_number: string | null }[] = [];
      if (memberIds.length > 0) {
        const { data } = await supabase
          .from("team_members")
          .select("id, email, name, whatsapp_number")
          .in("id", memberIds)
          .eq("is_active", true);
        allMembers = data ?? [];
      }

      // Send email to business members
      const resendKey = process.env.RESEND_API_KEY;
      let emailsSent = 0;

      if (resendKey) {
        const fromAddress = process.env.RESEND_FROM || "Olympus <onboarding@resend.dev>";

        for (const member of allMembers) {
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
                subject: `Resumo Semanal - ${business.name} - ${summary.period}`,
                html: buildWeeklyEmailHtml(summary, member.name, business.name),
              }),
            });
            if (response.ok) emailsSent++;
          } catch {
            // continue
          }
        }
      }

      // Send WhatsApp summary to business members
      let whatsappSent = 0;
      for (const member of allMembers) {
        if (!member.whatsapp_number) continue;

        const overdueInfo = summary.tasksOverdue > 0
          ? `\n🔴 *Atrasadas:* ${summary.tasksOverdue}`
          : "";

        const message = [
          `📊 *Resumo Semanal - ${business.name} - ${summary.period}*`,
          ``,
          `✅ *Concluidas:* ${summary.tasksCompleted}`,
          `📝 *Criadas:* ${summary.tasksCreated}`,
          `📅 *Reunioes:* ${summary.meetingsHeld}`,
          `👥 *Novos contatos:* ${summary.newContacts}`,
          overdueInfo,
          ``,
          `Acesse o sistema para detalhes completos.`,
        ].filter(Boolean).join("\n");

        const result = await sendWhatsAppMessage({ phone: member.whatsapp_number, message });
        if (result.sent) whatsappSent++;
      }

      console.log(`[Cron/weekly-summary] Business ${business.name}: ${emailsSent} emails, ${whatsappSent} whatsapp`);
      allResults.push({ businessId: business.id, businessName: business.name, summary, emailsSent, whatsappSent });
    }

    const totalEmails = allResults.reduce((sum, r) => sum + r.emailsSent, 0);
    const totalWhatsapp = allResults.reduce((sum, r) => sum + r.whatsappSent, 0);
    console.log(`[Cron/weekly-summary] Total: ${allResults.length} businesses, ${totalEmails} emails, ${totalWhatsapp} whatsapp`);
    return NextResponse.json({ success: true, results: allResults });
  } catch (error) {
    console.error("[Cron/weekly-summary] Error:", error);
    return NextResponse.json({ error: "Internal error" }, { status: 500 });
  }
}

function buildWeeklyEmailHtml(
  summary: {
    period: string;
    tasksCompleted: number;
    tasksCreated: number;
    tasksOverdue: number;
    meetingsHeld: number;
    newContacts: number;
    completedTasksList: string[];
    overdueTasksList: { title: string; due_date: string | null }[];
  },
  memberName: string,
  businessName?: string
): string {
  const completedList = summary.completedTasksList.length > 0
    ? summary.completedTasksList.map((t) => `<li>${t}</li>`).join("")
    : "<li>Nenhuma tarefa concluida</li>";

  const overdueList = summary.overdueTasksList.length > 0
    ? summary.overdueTasksList
        .map((t) => `<li>${t.title} (prazo: ${t.due_date ?? "N/A"})</li>`)
        .join("")
    : "";

  return `
    <div style="font-family: sans-serif; max-width: 600px; margin: 0 auto; padding: 20px;">
      <h2>Resumo Semanal${businessName ? ` - ${businessName}` : ""}</h2>
      <p>Ola ${memberName}, aqui esta o resumo da semana <strong>${summary.period}</strong>:</p>

      <div style="display: grid; grid-template-columns: 1fr 1fr; gap: 12px; margin: 16px 0;">
        <div style="background: #e8f5e9; border-radius: 8px; padding: 12px; text-align: center;">
          <div style="font-size: 24px; font-weight: bold; color: #2e7d32;">${summary.tasksCompleted}</div>
          <div style="font-size: 12px; color: #666;">Tarefas concluidas</div>
        </div>
        <div style="background: #e3f2fd; border-radius: 8px; padding: 12px; text-align: center;">
          <div style="font-size: 24px; font-weight: bold; color: #1565c0;">${summary.tasksCreated}</div>
          <div style="font-size: 12px; color: #666;">Tarefas criadas</div>
        </div>
        <div style="background: #fff3e0; border-radius: 8px; padding: 12px; text-align: center;">
          <div style="font-size: 24px; font-weight: bold; color: #e65100;">${summary.meetingsHeld}</div>
          <div style="font-size: 12px; color: #666;">Reunioes</div>
        </div>
        <div style="background: #f3e5f5; border-radius: 8px; padding: 12px; text-align: center;">
          <div style="font-size: 24px; font-weight: bold; color: #7b1fa2;">${summary.newContacts}</div>
          <div style="font-size: 12px; color: #666;">Novos contatos</div>
        </div>
      </div>

      <h3>Tarefas Concluidas</h3>
      <ul>${completedList}</ul>

      ${summary.tasksOverdue > 0 ? `
        <h3 style="color: #d32f2f;">Tarefas Atrasadas (${summary.tasksOverdue})</h3>
        <ul>${overdueList}</ul>
      ` : ""}

      <hr style="border: none; border-top: 1px solid #eee; margin: 20px 0;" />
      <p style="color: #999; font-size: 12px;">Olympus - Resumo Automatico Semanal</p>
    </div>
  `;
}
