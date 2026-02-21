import { GoogleGenerativeAI } from "@google/generative-ai";
import type { AIExtractionResult } from "@/types/models";
import { extractionSchema, buildExtractionPrompt, buildSummaryPrompt } from "@/lib/ai/prompts";
import { AI_MAX_OUTPUT_TOKENS } from "@/lib/constants";

let geminiClient: GoogleGenerativeAI | null = null;

function getGeminiClient(): GoogleGenerativeAI {
  if (!geminiClient) {
    geminiClient = new GoogleGenerativeAI(process.env.GEMINI_API_KEY || "");
  }
  return geminiClient;
}

export async function extractTasksFromTranscription(
  transcription: string
): Promise<AIExtractionResult> {
  const client = getGeminiClient();
  const modelName = process.env.GEMINI_MODEL || "gemini-2.0-flash";

  const model = client.getGenerativeModel({
    model: modelName,
    generationConfig: {
      responseMimeType: "application/json",
      maxOutputTokens: AI_MAX_OUTPUT_TOKENS,
    },
  });

  const result = await model.generateContent(
    buildExtractionPrompt(transcription)
  );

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

  let rawParsed: unknown;
  try {
    rawParsed = JSON.parse(jsonText);
  } catch {
    throw new Error(
      `IA retornou formato invalido. Primeiros 200 chars: ${jsonText.slice(0, 200)}`
    );
  }

  const parsed = extractionSchema.safeParse(rawParsed);
  if (!parsed.success) {
    throw new Error(
      `Estrutura da resposta da IA invalida: ${parsed.error.issues.map((i) => i.message).join(", ")}`
    );
  }

  return parsed.data;
}

export async function generateMeetingSummary(
  transcription: string
): Promise<string> {
  const client = getGeminiClient();
  const modelName = process.env.GEMINI_MODEL || "gemini-2.0-flash";

  const model = client.getGenerativeModel({
    model: modelName,
    generationConfig: {
      maxOutputTokens: 2048,
    },
  });

  const result = await model.generateContent(
    buildSummaryPrompt(transcription)
  );

  const text = result.response.text();
  if (!text) {
    throw new Error("Sem resposta do Gemini para o resumo");
  }

  return text.trim();
}
