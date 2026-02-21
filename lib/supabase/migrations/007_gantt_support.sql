-- 007: Gantt Chart Support
-- Adds start_date and is_milestone to tasks, creates task_dependencies table

-- Add new columns to tasks
ALTER TABLE tasks ADD COLUMN IF NOT EXISTS start_date DATE;
ALTER TABLE tasks ADD COLUMN IF NOT EXISTS is_milestone BOOLEAN DEFAULT false NOT NULL;

-- Index for Gantt queries
CREATE INDEX IF NOT EXISTS idx_tasks_start_date ON tasks(start_date);

-- Task Dependencies table
CREATE TABLE IF NOT EXISTS task_dependencies (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  predecessor_id UUID NOT NULL REFERENCES tasks(id) ON DELETE CASCADE,
  successor_id UUID NOT NULL REFERENCES tasks(id) ON DELETE CASCADE,
  type VARCHAR(10) NOT NULL DEFAULT 'e2s'
    CHECK (type IN ('e2s', 'e2e', 's2s', 's2e')),
  created_at TIMESTAMPTZ DEFAULT now() NOT NULL,
  UNIQUE(predecessor_id, successor_id),
  CHECK (predecessor_id != successor_id)
);

-- Indexes
CREATE INDEX IF NOT EXISTS idx_task_deps_predecessor ON task_dependencies(predecessor_id);
CREATE INDEX IF NOT EXISTS idx_task_deps_successor ON task_dependencies(successor_id);

-- RLS
ALTER TABLE task_dependencies ENABLE ROW LEVEL SECURITY;
DROP POLICY IF EXISTS "Authenticated users can view task dependencies" ON task_dependencies;
DROP POLICY IF EXISTS "Authenticated users can manage task dependencies" ON task_dependencies;
DROP POLICY IF EXISTS "Authenticated users can update task dependencies" ON task_dependencies;
DROP POLICY IF EXISTS "Authenticated users can delete task dependencies" ON task_dependencies;
CREATE POLICY "Authenticated users can view task dependencies" ON task_dependencies FOR SELECT TO authenticated USING (true);
CREATE POLICY "Authenticated users can manage task dependencies" ON task_dependencies FOR INSERT TO authenticated WITH CHECK (true);
CREATE POLICY "Authenticated users can update task dependencies" ON task_dependencies FOR UPDATE TO authenticated USING (true);
CREATE POLICY "Authenticated users can delete task dependencies" ON task_dependencies FOR DELETE TO authenticated USING (true);
