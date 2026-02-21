import { NextRequest, NextResponse } from "next/server";
import { createServiceRoleClient } from "@/lib/supabase/server";
import { getNextDueDate, isValidRecurrenceRule } from "@/lib/recurrence";

const CRON_SECRET = process.env.CRON_SECRET;

export async function GET(request: NextRequest) {
  const authHeader = request.headers.get("authorization");
  if (CRON_SECRET && authHeader !== `Bearer ${CRON_SECRET}`) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  try {
    const supabase = createServiceRoleClient();
    const todayStr = new Date().toISOString().split("T")[0];

    // Iterate per active business
    const { data: businesses } = await supabase
      .from("businesses")
      .select("id, name")
      .eq("is_active", true);

    const results: { businessId: string; businessName: string; created: number }[] = [];

    for (const business of businesses ?? []) {
      // Find completed recurring tasks that need a new occurrence — scoped to business
      const { data: completedRecurring } = await supabase
        .from("tasks")
        .select("id, title, description, priority, assignee_id, project_id, due_date, recurrence_rule, recurrence_end_date, business_id")
        .eq("business_id", business.id)
        .eq("status", "done")
        .not("recurrence_rule", "is", null);

      let created = 0;

      for (const task of completedRecurring ?? []) {
        if (!task.recurrence_rule || !task.due_date) continue;
        if (!isValidRecurrenceRule(task.recurrence_rule)) continue;

        const nextDueDate = getNextDueDate(task.due_date, task.recurrence_rule);

        // Check if end date has passed
        if (task.recurrence_end_date && nextDueDate > task.recurrence_end_date) continue;

        // Check if we already created a task for this next date
        const { data: existing } = await supabase
          .from("tasks")
          .select("id")
          .eq("title", task.title)
          .eq("due_date", nextDueDate)
          .eq("project_id", task.project_id)
          .limit(1);

        if (existing && existing.length > 0) continue;

        // Create next occurrence with business_id
        const { error } = await supabase.from("tasks").insert({
          title: task.title,
          description: task.description,
          priority: task.priority,
          assignee_id: task.assignee_id,
          project_id: task.project_id,
          due_date: nextDueDate,
          recurrence_rule: task.recurrence_rule,
          recurrence_end_date: task.recurrence_end_date,
          status: "todo",
          business_id: business.id,
        });

        if (!error) created++;
      }

      console.log(`[Cron/recurrent-tasks] Business ${business.name}: Created ${created} recurring tasks`);
      results.push({ businessId: business.id, businessName: business.name, created });
    }

    const totalCreated = results.reduce((sum, r) => sum + r.created, 0);
    console.log(`[Cron/recurrent-tasks] Total: ${totalCreated} recurring tasks created`);
    return NextResponse.json({ success: true, results });
  } catch (error) {
    console.error("[Cron/recurrent-tasks] Error:", error);
    return NextResponse.json({ error: "Internal error" }, { status: 500 });
  }
}
