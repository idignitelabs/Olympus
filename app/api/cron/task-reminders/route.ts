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
    const now = new Date();
    const todayStr = now.toISOString().split("T")[0];

    // Iterate per active business
    const { data: businesses } = await supabase
      .from("businesses")
      .select("id, name")
      .eq("is_active", true);

    const results: { businessId: string; businessName: string; dueTomorrow: number; overdueMarked: number; emailsSent: number; whatsappSent: number }[] = [];

    for (const business of businesses ?? []) {
      // ============================
      // 1. D-1 REMINDERS — scoped to business
      // ============================
      const tomorrow = new Date();
      tomorrow.setDate(tomorrow.getDate() + 1);
      const tomorrowStr = tomorrow.toISOString().split("T")[0];

      const { data: dueTomorrow } = await supabase
        .from("tasks")
        .select("id, title, priority, due_date, assignee_id")
        .eq("business_id", business.id)
        .eq("due_date", tomorrowStr)
        .neq("status", "done");

      // ============================
      // 2. AUTO-MARK OVERDUE (Story 3.7) — scoped to business
      // ============================
      const { data: overdueTasks } = await supabase
        .from("tasks")
        .select("id, title, priority, assignee_id, due_date, notified_overdue_at")
        .eq("business_id", business.id)
        .lt("due_date", todayStr)
        .neq("status", "done");

      // Mark overdue tasks that haven't been notified yet
      const newlyOverdue = (overdueTasks ?? []).filter((t) => !t.notified_overdue_at);
      const overdueNotified: string[] = [];

      for (const task of newlyOverdue) {
        await supabase
          .from("tasks")
          .update({ notified_overdue_at: now.toISOString() })
          .eq("id", task.id);
        overdueNotified.push(task.id);
      }

      // ============================
      // SEND NOTIFICATIONS
      // ============================
      const allTasksToNotify = [
        ...(dueTomorrow ?? []).map((t) => ({ ...t, type: "due_tomorrow" as const })),
        ...newlyOverdue.map((t) => ({ ...t, type: "overdue" as const })),
      ];

      const assigneeIds = [...new Set(allTasksToNotify.filter((t) => t.assignee_id).map((t) => t.assignee_id!))];

      let members: { id: string; name: string; email: string; whatsapp_number: string | null }[] = [];
      if (assigneeIds.length > 0) {
        const { data } = await supabase
          .from("team_members")
          .select("id, name, email, whatsapp_number")
          .in("id", assigneeIds)
          .eq("is_active", true);
        members = data ?? [];
      }

      // Check notification preferences
      const { data: prefs } = await supabase
        .from("notification_preferences")
        .select("user_id, notification_type, whatsapp_enabled")
        .in("notification_type", ["task_reminder", "task_overdue"]);

      const resendKey = process.env.RESEND_API_KEY;
      const fromAddress = process.env.RESEND_FROM || "Olympus <onboarding@resend.dev>";
      let emailsSent = 0;

      if (resendKey) {
        for (const task of allTasksToNotify) {
          if (!task.assignee_id) continue;
          const member = members.find((m) => m.id === task.assignee_id);
          if (!member) continue;

          const priorityLabel = task.priority === "high" ? "Alta" : task.priority === "medium" ? "Media" : "Baixa";
          const isOverdue = task.type === "overdue";
          const subject = isOverdue
            ? `Atrasada: "${task.title}" passou do prazo`
            : `Lembrete: "${task.title}" vence amanha`;
          const headerColor = isOverdue ? "#dc2626" : "#2563eb";
          const headerText = isOverdue ? "Tarefa Atrasada" : "Lembrete de Prazo";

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
                subject,
                html: `
                  <div style="font-family: sans-serif; max-width: 600px; margin: 0 auto; padding: 20px;">
                    <h2 style="color: ${headerColor};">${headerText}</h2>
                    <p>Ola ${member.name},</p>
                    <div style="background: #f5f5f5; border-radius: 8px; padding: 16px; margin: 16px 0; border-left: 4px solid ${headerColor};">
                      <h3 style="margin: 0 0 8px 0;">${task.title}</h3>
                      <p style="margin: 4px 0;"><strong>Prioridade:</strong> ${priorityLabel}</p>
                      <p style="margin: 4px 0;"><strong>Prazo:</strong> ${task.due_date}</p>
                    </div>
                    <p>Acesse o <strong>Olympus</strong> para mais detalhes.</p>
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

      // ============================
      // SEND WHATSAPP NOTIFICATIONS
      // ============================
      let whatsappSent = 0;
      for (const task of allTasksToNotify) {
        if (!task.assignee_id) continue;
        const member = members.find((m) => m.id === task.assignee_id);
        if (!member?.whatsapp_number) continue;

        // Check if user has WhatsApp enabled for this notification type
        const notifType = task.type === "overdue" ? "task_overdue" : "task_reminder";
        const userPref = (prefs ?? []).find(
          (p) => p.user_id === member.id && p.notification_type === notifType
        );
        if (userPref && !userPref.whatsapp_enabled) continue;

        const isOverdue = task.type === "overdue";
        const icon = isOverdue ? "🔴" : "⏰";
        const message = isOverdue
          ? `${icon} *Tarefa Atrasada*\n\n*${task.title}*\nPrazo: ${task.due_date}\nPrioridade: ${task.priority === "high" ? "Alta" : task.priority === "medium" ? "Media" : "Baixa"}\n\nAcesse o sistema para atualizar.`
          : `${icon} *Lembrete: Tarefa vence amanha*\n\n*${task.title}*\nPrazo: ${task.due_date}\nPrioridade: ${task.priority === "high" ? "Alta" : task.priority === "medium" ? "Media" : "Baixa"}\n\nAcesse o sistema para mais detalhes.`;

        const result = await sendWhatsAppMessage({ phone: member.whatsapp_number, message });
        if (result.sent) whatsappSent++;
      }

      console.log(`[Cron/task-reminders] Business ${business.name}: D-1: ${dueTomorrow?.length ?? 0}, Overdue: ${overdueNotified.length}, Emails: ${emailsSent}, WhatsApp: ${whatsappSent}`);
      results.push({ businessId: business.id, businessName: business.name, dueTomorrow: dueTomorrow?.length ?? 0, overdueMarked: overdueNotified.length, emailsSent, whatsappSent });
    }

    const totals = results.reduce(
      (acc, r) => ({ dueTomorrow: acc.dueTomorrow + r.dueTomorrow, overdueMarked: acc.overdueMarked + r.overdueMarked, emailsSent: acc.emailsSent + r.emailsSent, whatsappSent: acc.whatsappSent + r.whatsappSent }),
      { dueTomorrow: 0, overdueMarked: 0, emailsSent: 0, whatsappSent: 0 }
    );
    console.log(`[Cron/task-reminders] Total: D-1: ${totals.dueTomorrow}, Overdue: ${totals.overdueMarked}, Emails: ${totals.emailsSent}, WhatsApp: ${totals.whatsappSent}`);
    return NextResponse.json({ success: true, results });
  } catch (error) {
    console.error("[Cron/task-reminders] Error:", error);
    return NextResponse.json({ error: "Internal error" }, { status: 500 });
  }
}
