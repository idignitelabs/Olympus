// WhatsApp integration via Evolution API
// Docs: https://doc.evolution-api.com/

export interface WhatsAppMessage {
  phone: string;
  message: string;
}

interface EvolutionApiResponse {
  key?: {
    remoteJid?: string;
    fromMe?: boolean;
    id?: string;
  };
  message?: Record<string, unknown>;
  messageTimestamp?: string;
  status?: string;
  [key: string]: unknown;
}

const EVOLUTION_API_URL = process.env.EVOLUTION_API_URL || "http://localhost:8080";
const EVOLUTION_API_KEY = process.env.EVOLUTION_API_KEY || "";
const EVOLUTION_INSTANCE = process.env.EVOLUTION_INSTANCE || "gestao-ignite";

export async function sendWhatsAppMessage(
  params: WhatsAppMessage
): Promise<{ sent: boolean; messageId?: string }> {
  if (!process.env.EVOLUTION_API_URL) {
    console.log(
      `[WhatsApp] EVOLUTION_API_URL not set. Skipping message to ${params.phone}: ${params.message}`
    );
    return { sent: false };
  }

  const url = `${EVOLUTION_API_URL}/message/sendText/${EVOLUTION_INSTANCE}`;

  try {
    const response = await fetch(url, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        apikey: EVOLUTION_API_KEY,
      },
      body: JSON.stringify({
        number: params.phone,
        text: params.message,
      }),
    });

    if (!response.ok) {
      const errorBody = await response.text();
      console.error(
        `[WhatsApp] Evolution API error (${response.status}): ${errorBody}`
      );
      return { sent: false };
    }

    const data: EvolutionApiResponse = await response.json();
    const messageId = data.key?.id;

    console.log(
      `[WhatsApp] Message sent to ${params.phone} (id: ${messageId ?? "unknown"})`
    );

    return { sent: true, messageId };
  } catch (error) {
    console.error(
      `[WhatsApp] Failed to send message to ${params.phone}:`,
      error instanceof Error ? error.message : error
    );
    return { sent: false };
  }
}

export function formatDailyDigest(tasks: { title: string; priority: string; dueDate: string | null }[]): string {
  const lines = tasks.map((task) => {
    const icon = task.priority === "high" ? "🔴" : task.priority === "medium" ? "🟡" : "🟢";
    const due = task.dueDate ? ` - Prazo: ${task.dueDate}` : " - Sem prazo";
    return `${icon} [${task.priority.toUpperCase()}] ${task.title}${due}`;
  });

  return `Bom dia! Suas tarefas para hoje:\n\n${lines.join("\n")}`;
}
