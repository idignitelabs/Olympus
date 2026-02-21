-- Add summary column to meetings table
-- Stores AI-generated meeting summary (beyond just task extraction)
ALTER TABLE meetings ADD COLUMN IF NOT EXISTS summary TEXT;
