import { NextRequest, NextResponse } from "next/server";
import { auth } from "@/lib/auth";
import { createServerSupabaseClient } from "@/lib/supabase/server";

const NOTIFICATION_TYPES = [
  "task_assigned",
  "task_due_tomorrow",
  "task_overdue",
  "weekly_summary",
  "stale_task_followup",
];

export async function GET() {
  try {
    const session = await auth();
    if (!session?.user?.id) {
      return NextResponse.json({ success: false, error: "Nao autorizado" }, { status: 401 });
    }

    const supabase = await createServerSupabaseClient();

    const { data: preferences } = await supabase
      .from("notification_preferences")
      .select("notification_type, email_enabled, whatsapp_enabled")
      .eq("user_id", session.user.id);

    // Build full preferences map with defaults
    const prefsMap: Record<string, { email: boolean; whatsapp: boolean }> = {};
    for (const type of NOTIFICATION_TYPES) {
      const existing = (preferences ?? []).find((p) => p.notification_type === type);
      prefsMap[type] = {
        email: existing?.email_enabled ?? true,
        whatsapp: existing?.whatsapp_enabled ?? false,
      };
    }

    return NextResponse.json({ success: true, data: prefsMap });
  } catch (error) {
    console.error("[GET /api/profile/notifications]", error);
    return NextResponse.json({ success: false, error: "Erro ao buscar preferencias" }, { status: 500 });
  }
}

export async function PATCH(request: NextRequest) {
  try {
    const session = await auth();
    if (!session?.user?.id) {
      return NextResponse.json({ success: false, error: "Nao autorizado" }, { status: 401 });
    }

    const body = await request.json();
    // Expected: { task_assigned: { email: true, whatsapp: false }, ... }

    const supabase = await createServerSupabaseClient();
    const userId = session.user.id;

    const upserts = Object.entries(body)
      .filter(([key]) => NOTIFICATION_TYPES.includes(key))
      .map(([notificationType, prefs]) => ({
        user_id: userId,
        notification_type: notificationType,
        email_enabled: (prefs as { email: boolean; whatsapp: boolean }).email,
        whatsapp_enabled: (prefs as { email: boolean; whatsapp: boolean }).whatsapp,
        updated_at: new Date().toISOString(),
      }));

    if (upserts.length > 0) {
      const { error } = await supabase
        .from("notification_preferences")
        .upsert(upserts, { onConflict: "user_id,notification_type" });

      if (error) {
        return NextResponse.json({ success: false, error: error.message }, { status: 500 });
      }
    }

    return NextResponse.json({ success: true });
  } catch (error) {
    console.error("[PATCH /api/profile/notifications]", error);
    return NextResponse.json({ success: false, error: "Erro ao salvar preferencias" }, { status: 500 });
  }
}
