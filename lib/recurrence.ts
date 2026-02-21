/**
 * Calculate the next due date based on a recurrence rule.
 */
export type RecurrenceRule = "daily" | "weekly" | "biweekly" | "monthly";

export function getNextDueDate(
  currentDueDate: string,
  rule: RecurrenceRule
): string {
  const date = new Date(currentDueDate);

  switch (rule) {
    case "daily":
      date.setDate(date.getDate() + 1);
      break;
    case "weekly":
      date.setDate(date.getDate() + 7);
      break;
    case "biweekly":
      date.setDate(date.getDate() + 14);
      break;
    case "monthly":
      date.setMonth(date.getMonth() + 1);
      break;
  }

  return date.toISOString().split("T")[0];
}

export function isValidRecurrenceRule(rule: string): rule is RecurrenceRule {
  return ["daily", "weekly", "biweekly", "monthly"].includes(rule);
}

export const RECURRENCE_LABELS: Record<RecurrenceRule, string> = {
  daily: "Diaria",
  weekly: "Semanal",
  biweekly: "Quinzenal",
  monthly: "Mensal",
};
