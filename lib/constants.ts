/**
 * Application-wide constants.
 * Centralizes all magic numbers and hardcoded limits used across the codebase.
 */

// --- File Upload Limits ---

/** Maximum file size for audio/video uploads: 100MB */
export const MAX_FILE_SIZE = 100 * 1024 * 1024;

/** MIME types accepted by the server-side transcription endpoint */
export const ALLOWED_AUDIO_TYPES = [
  "audio/mpeg",
  "audio/mp3",
  "audio/mp4",
  "audio/m4a",
  "audio/x-m4a",
  "audio/wav",
  "audio/wave",
  "audio/webm",
  "audio/ogg",
] as const;

/** MIME types accepted by the client-side upload form (includes video) */
export const ACCEPTED_UPLOAD_TYPES = [
  "audio/mpeg",
  "audio/mp3",
  "audio/mp4",
  "audio/m4a",
  "audio/x-m4a",
  "audio/wav",
  "audio/wave",
  "audio/webm",
  "audio/ogg",
  "video/mp4",
  "video/webm",
  "video/quicktime",
] as const;

// --- Bulk Operations ---

/** Maximum number of tasks that can be created in a single bulk-create request */
export const MAX_BULK_TASKS = 50;

// --- AI / Transcription ---

/** Maximum output tokens for AI extraction models */
export const AI_MAX_OUTPUT_TOKENS = 16384;

/** Estimated words spoken per minute (used to estimate meeting duration from text) */
export const WORDS_PER_MINUTE = 150;

// --- Google Drive ---

/** Maximum file size accepted by Whisper API: 25MB */
export const WHISPER_MAX_FILE_SIZE = 25 * 1024 * 1024;

/** Google Drive query to find Meet recordings (MP4 files in Meet Recordings folder) */
export const DRIVE_MEET_RECORDINGS_QUERY =
  "mimeType='video/mp4' and name contains 'Meet' and trashed=false";

// --- UI ---

/** Number of recent items shown on the dashboard */
export const DASHBOARD_RECENT_ITEMS = 5;
