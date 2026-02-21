import OpenAI from "openai";

let openaiClient: OpenAI | null = null;

export function getOpenAIClient(): OpenAI {
  if (!openaiClient) {
    openaiClient = new OpenAI({
      apiKey: process.env.OPENAI_API_KEY,
    });
  }
  return openaiClient;
}

export async function transcribeAudio(
  audioFile: File | Buffer,
  fileName?: string
): Promise<{ text: string; duration: number }> {
  const client = getOpenAIClient();

  // Convert Buffer to File for the OpenAI API
  let file: File;
  if (Buffer.isBuffer(audioFile)) {
    const blob = new Blob([new Uint8Array(audioFile)], { type: "audio/mpeg" });
    file = new File([blob], fileName || "audio.mp3", { type: "audio/mpeg" });
  } else {
    file = audioFile;
  }

  const transcription = await client.audio.transcriptions.create({
    file,
    model: "whisper-1",
    language: "pt",
    response_format: "verbose_json",
  });

  return {
    text: transcription.text,
    duration: transcription.duration ?? 0,
  };
}
