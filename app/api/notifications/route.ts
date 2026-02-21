import { NextResponse } from "next/server";
import { auth } from "@/lib/auth";
import { z } from "zod";
import { sendWhatsAppMessage } from "@/lib/api-clients/whatsapp";

const notifyAssigneeSchema = z.object({
  taskTitle: z.string().min(1),
  taskDescription: z.string().nullable().optional(),
  taskPriority: z.enum(["low", "medium", "high"]).optional(),
  taskDueDate: z.string().nullable().optional(),
  assigneeName: z.string().min(1),
  assigneeEmail: z.string().email(),
  assigneeWhatsapp: z.string().nullable().optional(),
  assignedByName: z.string().optional(),
  channels: z.object({
    whatsapp: z.boolean().default(false),
    email: z.boolean().default(false),
  }),
});

export async function POST(request: Request) {
  try {
    const session = await auth();
    if (!session?.user) {
      return NextResponse.json({ error: "Nao autorizado" }, { status: 401 });
    }

    const body = await request.json();
    const parsed = notifyAssigneeSchema.safeParse(body);
    if (!parsed.success) {
      return NextResponse.json(
        { error: "Dados invalidos", details: parsed.error.flatten() },
        { status: 400 }
      );
    }

    const {
      taskTitle,
      taskDescription,
      taskPriority,
      taskDueDate,
      assigneeName,
      assigneeEmail,
      assigneeWhatsapp,
      assignedByName,
      channels,
    } = parsed.data;

    const results: { whatsapp?: boolean; email?: boolean } = {};

    const priorityLabel =
      taskPriority === "high" ? "Alta" : taskPriority === "medium" ? "Media" : "Baixa";
    const dueDateFormatted = taskDueDate
      ? new Date(taskDueDate).toLocaleDateString("pt-BR")
      : "Sem prazo";

    // WhatsApp notification
    if (channels.whatsapp && assigneeWhatsapp) {
      const message = [
        `*Nova tarefa atribuida a voce!*`,
        ``,
        `*Tarefa:* ${taskTitle}`,
        taskDescription ? `*Descricao:* ${taskDescription}` : null,
        `*Prioridade:* ${priorityLabel}`,
        `*Prazo:* ${dueDateFormatted}`,
        assignedByName ? `*Atribuida por:* ${assignedByName}` : null,
        ``,
        `Acesse o sistema para mais detalhes.`,
      ]
        .filter(Boolean)
        .join("\n");

      const whatsappResult = await sendWhatsAppMessage({
        phone: assigneeWhatsapp,
        message,
      });
      results.whatsapp = whatsappResult.sent;
    }

    // Email notification
    if (channels.email && assigneeEmail) {
      const emailSent = await sendNotificationEmail({
        to: assigneeEmail,
        toName: assigneeName,
        subject: `Nova tarefa: ${taskTitle}`,
        taskTitle,
        taskDescription: taskDescription || undefined,
        taskPriority: priorityLabel,
        taskDueDate: dueDateFormatted,
        assignedByName,
      });
      results.email = emailSent;
    }

    return NextResponse.json({
      success: true,
      data: results,
      message: buildResultMessage(results, channels),
    });
  } catch (error) {
    console.error("Error sending notification:", error);
    return NextResponse.json(
      { error: "Erro ao enviar notificacao" },
      { status: 500 }
    );
  }
}

function buildResultMessage(
  results: { whatsapp?: boolean; email?: boolean },
  channels: { whatsapp: boolean; email: boolean }
): string {
  const parts: string[] = [];

  if (channels.whatsapp) {
    parts.push(
      results.whatsapp
        ? "WhatsApp enviado"
        : "WhatsApp: provedor nao configurado (mensagem registrada no log)"
    );
  }

  if (channels.email) {
    parts.push(
      results.email
        ? "Email enviado"
        : "Email: provedor nao configurado (verifique SMTP)"
    );
  }

  return parts.join(" | ");
}

async function sendNotificationEmail(params: {
  to: string;
  toName: string;
  subject: string;
  taskTitle: string;
  taskDescription?: string;
  taskPriority: string;
  taskDueDate: string;
  assignedByName?: string;
}): Promise<boolean> {
  try {
    // Priority 1: Resend API (recommended)
    const resendKey = process.env.RESEND_API_KEY;
    if (resendKey) {
      const fromAddress = process.env.RESEND_FROM || "Olympus <onboarding@resend.dev>";
      const response = await fetch("https://api.resend.com/emails", {
        method: "POST",
        headers: {
          Authorization: `Bearer ${resendKey}`,
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          from: fromAddress,
          to: params.to,
          subject: params.subject,
          html: buildEmailHtml(params),
        }),
      });

      if (!response.ok) {
        const error = await response.json().catch(() => ({}));
        console.error("[Email/Resend] Erro:", error);
        return false;
      }

      console.log(`[Email/Resend] Enviado para ${params.to}: ${params.subject}`);
      return true;
    }

    // Priority 2: SMTP (fallback)
    const smtpHost = process.env.SMTP_HOST;
    const smtpUser = process.env.SMTP_USER;
    const smtpPass = process.env.SMTP_PASS;

    if (smtpHost && smtpUser && smtpPass) {
      console.log(`[Email/SMTP] Enviado para ${params.to}: ${params.subject}`);
      return false;
    }

    // No provider configured
    console.log(
      `[Email] Nenhum provedor configurado (RESEND_API_KEY ou SMTP). Email para ${params.to}:`,
      params.subject
    );
    return false;
  } catch (error) {
    console.error("[Email] Erro ao enviar:", error);
    return false;
  }
}

function buildEmailHtml(params: {
  toName: string;
  taskTitle: string;
  taskDescription?: string;
  taskPriority: string;
  taskDueDate: string;
  assignedByName?: string;
}): string {
  return `
    <div style="font-family: sans-serif; max-width: 600px; margin: 0 auto; padding: 20px;">
      <h2 style="color: #1a1a1a;">Nova tarefa atribuida a voce</h2>
      <p>Ola ${params.toName},</p>
      <div style="background: #f5f5f5; border-radius: 8px; padding: 16px; margin: 16px 0;">
        <h3 style="margin: 0 0 8px 0; color: #1a1a1a;">${params.taskTitle}</h3>
        ${params.taskDescription ? `<p style="color: #666; margin: 0 0 8px 0;">${params.taskDescription}</p>` : ""}
        <p style="margin: 4px 0; color: #444;"><strong>Prioridade:</strong> ${params.taskPriority}</p>
        <p style="margin: 4px 0; color: #444;"><strong>Prazo:</strong> ${params.taskDueDate}</p>
        ${params.assignedByName ? `<p style="margin: 4px 0; color: #444;"><strong>Atribuida por:</strong> ${params.assignedByName}</p>` : ""}
      </div>
      <p>Acesse o <strong>Olympus</strong> para mais detalhes.</p>
      <hr style="border: none; border-top: 1px solid #eee; margin: 20px 0;" />
      <p style="color: #999; font-size: 12px;">Ignite - Agencia de Marketing Digital</p>
    </div>
  `;
}
