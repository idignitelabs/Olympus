-- Migration: Create subtasks table
-- Run this in Supabase SQL Editor: https://supabase.com/dashboard/project/wyqpbocbyfdvtccuktyg/sql

CREATE TABLE IF NOT EXISTS subtasks (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  task_id UUID NOT NULL REFERENCES tasks(id) ON DELETE CASCADE,
  title TEXT NOT NULL CHECK (char_length(title) <= 300),
  completed BOOLEAN NOT NULL DEFAULT false,
  position INTEGER NOT NULL DEFAULT 0,
  created_at TIMESTAMPTZ NOT NULL DEFAULT now()
);

-- Index for fast lookup by task
CREATE INDEX idx_subtasks_task_id ON subtasks(task_id);

-- RLS (same policy as tasks - all authenticated users)
ALTER TABLE subtasks ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Authenticated users can manage subtasks"
  ON subtasks FOR ALL
  TO authenticated
  USING (true)
  WITH CHECK (true);
