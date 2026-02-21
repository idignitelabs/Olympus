import ffmpeg from "fluent-ffmpeg";
import ffmpegStatic from "ffmpeg-static";
import { tmpdir } from "os";
import { join } from "path";
import { writeFile, readFile, unlink } from "fs/promises";
import { randomUUID } from "crypto";

// Set ffmpeg binary path
if (ffmpegStatic) {
  ffmpeg.setFfmpegPath(ffmpegStatic);
}

/**
 * Extracts audio from a video buffer using ffmpeg.
 * Converts to MP3 at 64kbps mono — typically reduces a 100MB+ video to ~5-15MB audio.
 */
export async function extractAudioFromVideo(
  videoBuffer: Buffer
): Promise<Buffer> {
  const id = randomUUID();
  const tempDir = tmpdir();
  const inputPath = join(tempDir, `input-${id}.mp4`);
  const outputPath = join(tempDir, `output-${id}.mp3`);

  try {
    // Write video buffer to temp file
    await writeFile(inputPath, videoBuffer);

    // Extract audio using ffmpeg
    await new Promise<void>((resolve, reject) => {
      ffmpeg(inputPath)
        .noVideo()
        .audioCodec("libmp3lame")
        .audioBitrate("64k")
        .audioChannels(1)
        .audioFrequency(16000)
        .output(outputPath)
        .on("end", () => resolve())
        .on("error", (err: Error) =>
          reject(new Error(`ffmpeg error: ${err.message}`))
        )
        .run();
    });

    // Read the output audio file
    const audioBuffer = await readFile(outputPath);
    return audioBuffer;
  } finally {
    // Cleanup temp files
    await unlink(inputPath).catch(() => {});
    await unlink(outputPath).catch(() => {});
  }
}
