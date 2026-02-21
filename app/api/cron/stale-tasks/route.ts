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
    const now = new Date();
    const sevenDaysAgo = new Date(now.getTime() - 7 * 24 * 60 * 60 * 1000);

    // Iterate per active business
    const { data: businesses } = await supabase
      .from("businesses")
      .select("id, name")
      .eq("is_active", true);

    const results: { businessId: string; businessName: string; staleTasks: number; emailsSent: number }[] = [];

    for (const business of businesses ?? []) {
      // Find tasks not done, not already overdue-notified, and not updated in 7+ days — scoped to business
      const { data: staleTasks } = await supabase
        .from("tasks")
        .select("id, title, assignee_id, updated_at, status")
        .eq("business_id", business.id)
        .in("status", ["todo", "in-progress"])
        .is("notified_overdue_at", null)
        .lt("updated_at", sevenDaysAgo.toISOString());

      if (!staleTasks || staleTasks.length === 0) {
        results.push({ businessId: business.id, businessName: business.name, staleTasks: 0, emailsSent: 0 });
        continue;
      }

      // Group by assignee
      const byAssignee: Record<string, typeof staleTasks> = {};
      for (const task of staleTasks) {
        if (!task.assignee_id) continue;
        if (!byAssignee[task.assignee_id]) byAssignee[task.assignee_id] = [];
        byAssignee[task.assignee_id].push(task);
      }

      const assigneeIds = Object.keys(byAssignee);
      let members: { id: string; name: string; email: string }[] = [];
      if (assigneeIds.length > 0) {
        const { data } = await supabase
          .from("team_members")
          .select("id, name, email")
          .in("id", assigneeIds)
          .eq("is_active", true);
        members = data ?? [];
      }

      const resendKey = process.env.RESEND_API_KEY;
      const fromAddress = process.env.RESEND_FROM || "Olympus <onboarding@resend.dev>";
      const appUrl = process.env.NEXTAUTH_URL || "https://gestao-ignite.vercel.app";
      let emailsSent = 0;

      if (resendKey) {
        for (const member of members) {
          const tasks = byAssignee[member.id];
          if (!tasks || tasks.length === 0) continue;

          const taskList = tasks
            .map((t) => {
              const daysStale = Math.floor((now.getTime() - new Date(t.updated_at).getTime()) / (1000 * 60 * 60 * 24));
              return `<li><a href="${appUrl}/tasks">${t.title}</a> — sem atualizacao ha <strong>${daysStale} dias</strong></li>`;
            })
            .join("");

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
                subject: `Follow-up (${business.name}): ${tasks.length} tarefa(s) sem atualizacao`,
                html: `
                  <div style="font-family: sans-serif; max-width: 600px; margin: 0 auto; padding: 20px;">
                    <h2 style="color: #f59e0b;">Tarefas Paradas - ${business.name}</h2>
                    <p>Ola ${member.name},</p>
                    <p>As seguintes tarefas nao tem atualizacao ha mais de 7 dias:</p>
                    <ul>${taskList}</ul>
                    <p>Acesse o <strong>Olympus</strong> para atualiza-las.</p>
                    <hr style="border: none; border-top: 1px solid #eee; margin: 20px 0;" />
                    <p style="color: #999; font-size: 12px;">Follow-up automatico - Olympus</p>
                  </div>
                `,
              }),
            });
            if (response.ok) emailsSent++;
          } catch {
            // continue
          }
        }
      }

      console.log(`[Cron/stale-tasks] Business ${business.name}: ${staleTasks.length} stale tasks, ${emailsSent} emails`);
      results.push({ businessId: business.id, businessName: business.name, staleTasks: staleTasks.length, emailsSent });
    }

    const totalStale = results.reduce((sum, r) => sum + r.staleTasks, 0);
    const totalEmails = results.reduce((sum, r) => sum + r.emailsSent, 0);
    console.log(`[Cron/stale-tasks] Total: ${totalStale} stale tasks, ${totalEmails} emails sent`);
    return NextResponse.json({ success: true, results });
  } catch (error) {
    console.error("[Cron/stale-tasks] Error:", error);
    return NextResponse.json({ error: "Internal error" }, { status: 500 });
  }
}
