import { NextRequest, NextResponse } from "next/server";
import { auth } from "@/lib/auth";
import { sendWhatsAppMessage } from "@/lib/api-clients/whatsapp";
import type { ApiResponse, SendWhatsAppResponse } from "@/types/api";

export async function POST(
  request: NextRequest
): Promise<NextResponse<ApiResponse<SendWhatsAppResponse>>> {
  try {
    const session = await auth();
    if (!session?.user) {
      return NextResponse.json(
        { success: false, error: "Nao autorizado" },
        { status: 401 }
      );
    }

    const body = await request.json();
    const { phone, message } = body as { phone: string; message: string };

    if (!phone || !message) {
      return NextResponse.json(
        { success: false, error: "Telefone e mensagem sao obrigatorios" },
        { status: 400 }
      );
    }

    const result = await sendWhatsAppMessage({ phone, message });

    return NextResponse.json({
      success: true,
      data: result,
    });
  } catch (error) {
    console.error("WhatsApp error:", error);
    return NextResponse.json(
      { success: false, error: "Erro ao enviar mensagem WhatsApp" },
      { status: 500 }
    );
  }
}
