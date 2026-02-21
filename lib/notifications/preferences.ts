import { createServiceRoleClient } from "@/lib/supabase/server";

export type NotificationType =
  | "task_assigned"
  | "task_due_tomorrow"
  | "task_overdue"
  | "weekly_summary"
  | "stale_task_followup";

interface NotificationPreference {
  email: boolean;
  whatsapp: boolean;
}

const DEFAULTS: NotificationPreference = {
  email: true,
  whatsapp: false,
};

export async function getNotificationPreferences(
  userId: string,
  notificationType: NotificationType
): Promise<NotificationPreference> {
  const supabase = createServiceRoleClient();

  const { data } = await supabase
    .from("notification_preferences")
    .select("email_enabled, whatsapp_enabled")
    .eq("user_id", userId)
    .eq("notification_type", notificationType)
    .single();

  if (!data) return DEFAULTS;

  return {
    email: data.email_enabled,
    whatsapp: data.whatsapp_enabled,
  };
}

export async function getAllPreferencesForUser(
  userId: string
): Promise<Record<string, NotificationPreference>> {
  const supabase = createServiceRoleClient();

  const { data } = await supabase
    .from("notification_preferences")
    .select("notification_type, email_enabled, whatsapp_enabled")
    .eq("user_id", userId);

  const prefs: Record<string, NotificationPreference> = {};
  for (const row of data ?? []) {
    prefs[row.notification_type] = {
      email: row.email_enabled,
      whatsapp: row.whatsapp_enabled,
    };
  }
  return prefs;
}

export async function shouldNotify(
  userId: string,
  notificationType: NotificationType,
  channel: "email" | "whatsapp"
): Promise<boolean> {
  const prefs = await getNotificationPreferences(userId, notificationType);
  return channel === "email" ? prefs.email : prefs.whatsapp;
}
