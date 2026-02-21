import Anthropic from "@anthropic-ai/sdk";
import type { AIExtractionResult } from "@/types/models";
import { extractionSchema, buildExtractionPrompt } from "@/lib/ai/prompts";
import { AI_MAX_OUTPUT_TOKENS } from "@/lib/constants";

let anthropicClient: Anthropic | null = null;

export function getAnthropicClient(): Anthropic {
  if (!anthropicClient) {
    anthropicClient = new Anthropic({
      apiKey: process.env.ANTHROPIC_API_KEY,
    });
  }
  return anthropicClient;
}

export async function extractTasksFromTranscription(
  transcription: string
): Promise<AIExtractionResult> {
  const client = getAnthropicClient();

  const model = process.env.ANTHROPIC_MODEL || "claude-sonnet-4-5-20250929";

  const message = await client.messages.create({
    model,
    max_tokens: AI_MAX_OUTPUT_TOKENS,
    messages: [
      {
        role: "user",
        content: buildExtractionPrompt(transcription),
      },
    ],
  });

  if (message.stop_reason === "max_tokens") {
    throw new Error(
      "A transcricao e muito longa e a resposta da IA foi cortada. Tente com uma transcricao menor."
    );
  }

  const textContent = message.content.find((block) => block.type === "text");
  if (!textContent || textContent.type !== "text") {
    throw new Error("Sem resposta de texto do Claude");
  }

  // Try to parse JSON, handling potential markdown code blocks
  let jsonText = textContent.text.trim();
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

  const result = extractionSchema.safeParse(rawParsed);
  if (!result.success) {
    throw new Error(
      `Estrutura da resposta da IA invalida: ${result.error.issues.map((i) => i.message).join(", ")}`
    );
  }

  return result.data;
}
