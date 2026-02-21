import { createServerSupabaseClient } from "@/lib/supabase/server";

interface AuditEventParams {
  entityType: string;
  entityId: string;
  action: string;
  changes?: Record<string, unknown>;
  userId?: string;
  userName?: string;
}

export async function logAuditEvent({
  entityType,
  entityId,
  action,
  changes,
  userId,
  userName,
}: AuditEventParams): Promise<void> {
  try {
    const supabase = await createServerSupabaseClient();

    await supabase.from("audit_log").insert({
      entity_type: entityType,
      entity_id: entityId,
      action,
      changes_json: changes || null,
      user_id: userId || null,
      user_name: userName || null,
    });
  } catch (error) {
    // Audit logging should never break the main operation
    console.error("[AuditLog] Failed to log event:", error);
  }
}
