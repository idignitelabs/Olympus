-- Calendar events table
CREATE TABLE IF NOT EXISTS calendar_events (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  title VARCHAR(255) NOT NULL,
  description TEXT,
  start_at TIMESTAMPTZ NOT NULL,
  end_at TIMESTAMPTZ,
  type VARCHAR(30) NOT NULL DEFAULT 'event',
  color VARCHAR(20),
  project_id UUID REFERENCES projects(id) ON DELETE SET NULL,
  meeting_id UUID REFERENCES meetings(id) ON DELETE CASCADE,
  task_id UUID REFERENCES tasks(id) ON DELETE CASCADE,
  google_event_id VARCHAR(255),
  created_by UUID DEFAULT auth.uid() REFERENCES auth.users(id) ON DELETE SET NULL,
  created_at TIMESTAMPTZ DEFAULT now() NOT NULL
);

-- Indexes
CREATE INDEX idx_calendar_events_date ON calendar_events(start_at);
CREATE INDEX idx_calendar_events_type ON calendar_events(type);

-- RLS
ALTER TABLE calendar_events ENABLE ROW LEVEL SECURITY;
CREATE POLICY "Authenticated users can view calendar events" ON calendar_events FOR SELECT TO authenticated USING (true);
CREATE POLICY "Authenticated users can create calendar events" ON calendar_events FOR INSERT TO authenticated WITH CHECK (true);
CREATE POLICY "Authenticated users can update calendar events" ON calendar_events FOR UPDATE TO authenticated USING (true);
CREATE POLICY "Authenticated users can delete calendar events" ON calendar_events FOR DELETE TO authenticated USING (true);
