import { z } from "zod";

/**
 * Shared Zod schema for validating AI extraction results.
 * Used by both Gemini and Anthropic clients.
 */
export const extractionSchema = z.object({
  tasks: z.array(
    z.object({
      title: z.string(),
      description: z.string(),
      assignee: z.string(),
      due_date: z.string().nullable(),
      priority: z.enum(["high", "medium", "low"]),
      type: z.enum(["explicit", "implicit"]),
      source_quote: z.string(),
    })
  ),
  decisions: z.array(
    z.object({
      decision: z.string(),
      context: z.string(),
      impact: z.enum(["high", "medium", "low"]),
    })
  ),
  next_steps: z.array(z.string()),
});

/**
 * Shared extraction prompt for analyzing meeting transcriptions.
 * Used by both Gemini and Anthropic clients to ensure consistent results.
 */
export const EXTRACTION_PROMPT = `Voce e um assistente especializado em analise de reunioes de negocios.

Sua tarefa e analisar a transcricao de uma reuniao e extrair TODAS as tarefas, decisoes e proximos passos mencionados.

INSTRUCOES:
1. Identifique tarefas EXPLICITAS (ex: "Joao, voce pode fazer X ate sexta")
2. Identifique tarefas IMPLICITAS (ex: "precisamos resolver esse problema" -> criar tarefa)
3. Extraia DECISOES importantes tomadas
4. Identifique RESPONSAVEIS (pessoas mencionadas)
5. Identifique PRAZOS (explicitos ou inferidos)
6. Sugira PRIORIDADES baseado em contexto (urgencia mencionada, prazo)

FORMATO DE SAIDA:
Retorne um JSON valido com esta estrutura:

{
  "tasks": [
    {
      "title": "string (conciso, max 100 chars)",
      "description": "string (detalhado, contexto da reuniao)",
      "assignee": "string (nome da pessoa ou 'Nao definido')",
      "due_date": "YYYY-MM-DD ou null",
      "priority": "high | medium | low",
      "type": "explicit | implicit",
      "source_quote": "string (trecho da transcricao que originou esta tarefa)"
    }
  ],
  "decisions": [
    {
      "decision": "string (o que foi decidido)",
      "context": "string (por que foi decidido)",
      "impact": "high | medium | low"
    }
  ],
  "next_steps": [
    "string (acoes gerais de continuidade)"
  ]
}

REGRAS:
- Se nao tiver certeza do responsavel, use "Nao definido"
- Se nao tiver certeza do prazo, use null
- Seja conservador na prioridade (so use "high" se realmente urgente)
- Extraia NO MINIMO as tarefas explicitas, mesmo que nao haja implicitas
- Retorne APENAS o JSON, sem texto adicional`;

/**
 * Builds the full prompt by appending the transcription to the extraction prompt.
 */
export function buildExtractionPrompt(transcription: string): string {
  return `${EXTRACTION_PROMPT}\n\n--- TRANSCRICAO ---\n\n${transcription}`;
}

/**
 * Prompt for generating a meeting summary from a transcription.
 */
export const SUMMARY_PROMPT = `Voce e um assistente especializado em resumir reunioes de negocios.

Sua tarefa e gerar um RESUMO EXECUTIVO da reuniao, em formato narrativo e profissional.

INSTRUCOES:
1. Escreva um resumo de 3-5 paragrafos
2. Comece com o tema principal discutido
3. Destaque decisoes importantes tomadas
4. Mencione pontos de atencao ou riscos levantados
5. Finalize com os proximos passos acordados

FORMATO:
- Texto corrido em portugues brasileiro
- Tom profissional mas acessivel
- Sem bullets ou listas - texto narrativo
- Maximo 500 palavras

Retorne APENAS o texto do resumo, sem titulo ou formatacao extra.`;

/**
 * Builds the full prompt for summary generation.
 */
export function buildSummaryPrompt(transcription: string): string {
  return `${SUMMARY_PROMPT}\n\n--- TRANSCRICAO ---\n\n${transcription}`;
}
