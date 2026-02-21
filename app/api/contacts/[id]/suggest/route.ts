import { NextRequest, NextResponse } from "next/server";
import { GoogleGenerativeAI } from "@google/generative-ai";
import { auth } from "@/lib/auth";
import { createServiceRoleClient } from "@/lib/supabase/server";
import type { ApiResponse } from "@/types/api";

export interface AISuggestion {
  action: string;
  channel: string;
  urgency: "alta" | "media" | "baixa";
  message: string | null;
}

let geminiClient: GoogleGenerativeAI | null = null;

function getGeminiClient(): GoogleGenerativeAI {
  if (!geminiClient) {
    geminiClient = new GoogleGenerativeAI(process.env.GEMINI_API_KEY || "");
  }
  return geminiClient;
}

export async function GET(
  _request: NextRequest,
  { params }: { params: Promise<{ id: string }> }
): Promise<NextResponse<ApiResponse<AISuggestion>>> {
  try {
    // 1. Auth check
    const session = await auth();
    if (!session?.user) {
      return NextResponse.json(
        { success: false, error: "Nao autorizado" },
        { status: 401 }
      );
    }

    const { id } = await params;
    const supabase = createServiceRoleClient();

    // 2. Fetch contact details
    const { data: contact, error: contactError } = await supabase
      .from("contacts")
      .select("*")
      .eq("id", id)
      .single();

    if (contactError) {
      return NextResponse.json(
        { success: false, error: contactError.message },
        { status: contactError.code === "PGRST116" ? 404 : 500 }
      );
    }

    // 3. Fetch interaction history (last 20, most recent first)
    const { data: interactions, error: interactionsError } = await supabase
      .from("interactions")
      .select("*")
      .eq("contact_id", id)
      .order("created_at", { ascending: false })
      .limit(20);

    if (interactionsError) {
      return NextResponse.json(
        { success: false, error: interactionsError.message },
        { status: 500 }
      );
    }

    // 4. Format interactions for the prompt
    const formattedInteractions =
      interactions && interactions.length > 0
        ? interactions
            .map((i) => {
              const date = new Date(i.created_at).toLocaleDateString("pt-BR");
              return `[${date}] [${i.type}]: ${i.content}`;
            })
            .join("\n")
        : "Nenhuma interacao registrada.";

    // 5. Build the prompt
    const prompt = `Voce e um assistente de CRM para uma agencia de marketing digital de saude.

Contato: ${contact.name}
Email: ${contact.email || "nao informado"}
Telefone: ${contact.phone || "nao informado"}
Instagram: ${contact.instagram || "nao informado"}
Origem: ${contact.origin}
Tags: ${(contact.tags ?? []).join(", ") || "nenhuma"}
Notas: ${contact.notes || "nenhuma"}

Historico de interacoes (mais recentes primeiro):
${formattedInteractions}

Com base no historico, sugira:
1. Proxima acao recomendada (1 frase)
2. Melhor canal de contato
3. Urgencia (alta/media/baixa)
4. Mensagem sugerida (se aplicavel)

Responda em JSON: { "action": "...", "channel": "...", "urgency": "...", "message": "..." }`;

    // 6. Call Gemini
    const client = getGeminiClient();
    const modelName = process.env.GEMINI_MODEL || "gemini-2.0-flash";
    const model = client.getGenerativeModel({
      model: modelName,
      generationConfig: {
        responseMimeType: "application/json",
        maxOutputTokens: 1024,
      },
    });

    const result = await model.generateContent(prompt);
    const response = result.response;
    const text = response.text();

    if (!text) {
      throw new Error("Sem resposta do Gemini");
    }

    // Clean potential markdown code blocks
    let jsonText = text.trim();
    if (jsonText.startsWith("```")) {
      jsonText = jsonText.replace(/^```(?:json)?\n?/, "").replace(/\n?```$/, "");
    }

    let suggestion: AISuggestion;
    try {
      suggestion = JSON.parse(jsonText);
    } catch {
      throw new Error(
        `IA retornou formato invalido. Primeiros 200 chars: ${jsonText.slice(0, 200)}`
      );
    }

    // 7. Return suggestion
    return NextResponse.json({ success: true, data: suggestion });
  } catch (error) {
    console.error("[GET /api/contacts/:id/suggest]", error);
    return NextResponse.json(
      {
        success: false,
        error:
          error instanceof Error
            ? error.message
            : "Erro ao gerar sugestao de IA",
      },
      { status: 500 }
    );
  }
}
