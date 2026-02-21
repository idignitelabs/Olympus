-- 008_meetings_automation.sql
-- Adds fields for automated Google Drive meeting pipeline

-- Google Drive file ID for deduplication
ALTER TABLE meetings ADD COLUMN IF NOT EXISTS google_drive_file_id TEXT;

-- Source of the recording: manual upload, Google Drive import, or text paste
ALTER TABLE meetings ADD COLUMN IF NOT EXISTS recording_source TEXT NOT NULL DEFAULT 'upload';

-- Processing pipeline status
ALTER TABLE meetings ADD COLUMN IF NOT EXISTS processing_status TEXT NOT NULL DEFAULT 'completed';

-- Error message if processing fails
ALTER TABLE meetings ADD COLUMN IF NOT EXISTS processing_error TEXT;

-- Unique index to prevent importing the same Drive file twice
CREATE UNIQUE INDEX IF NOT EXISTS idx_meetings_google_drive_file_id
  ON meetings (google_drive_file_id)
  WHERE google_drive_file_id IS NOT NULL;

-- Index for querying by processing status (e.g. find all pending)
CREATE INDEX IF NOT EXISTS idx_meetings_processing_status
  ON meetings (processing_status)
  WHERE processing_status != 'completed';

-- Add constraint for valid recording_source values
ALTER TABLE meetings ADD CONSTRAINT chk_recording_source
  CHECK (recording_source IN ('upload', 'google_drive', 'text'));

-- Add constraint for valid processing_status values
ALTER TABLE meetings ADD CONSTRAINT chk_processing_status
  CHECK (processing_status IN ('pending', 'downloading', 'transcribing', 'extracting', 'ready_for_review', 'completed', 'error'));
