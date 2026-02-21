-- 011_olympus_businesses.sql
-- Olympus multi-business infrastructure: businesses, members, cross-business links
-- Transforms Gestao Ignite into Olympus - a multi-business management system

-- ============================================================
-- 1. BUSINESSES TABLE
-- ============================================================
CREATE TABLE IF NOT EXISTS businesses (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  name VARCHAR(255) NOT NULL,
  slug VARCHAR(100) NOT NULL UNIQUE,
  description TEXT,
  color VARCHAR(20) DEFAULT '#6b7280',
  logo_url TEXT,
  is_active BOOLEAN DEFAULT true NOT NULL,
  created_at TIMESTAMPTZ DEFAULT now() NOT NULL,
  updated_at TIMESTAMPTZ DEFAULT now() NOT NULL
);

DROP TRIGGER IF EXISTS set_businesses_updated_at ON businesses;
CREATE TRIGGER set_businesses_updated_at
  BEFORE UPDATE ON businesses
  FOR EACH ROW
  EXECUTE FUNCTION update_updated_at_column();

CREATE INDEX IF NOT EXISTS idx_businesses_slug ON businesses(slug);
CREATE INDEX IF NOT EXISTS idx_businesses_is_active ON businesses(is_active);

ALTER TABLE businesses ENABLE ROW LEVEL SECURITY;
CREATE POLICY "Authenticated users can view businesses" ON businesses FOR SELECT TO authenticated USING (true);
CREATE POLICY "Authenticated users can insert businesses" ON businesses FOR INSERT TO authenticated WITH CHECK (true);
CREATE POLICY "Authenticated users can update businesses" ON businesses FOR UPDATE TO authenticated USING (true);

-- ============================================================
-- 2. BUSINESS MEMBERS TABLE
-- ============================================================
CREATE TABLE IF NOT EXISTS business_members (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  business_id UUID NOT NULL REFERENCES businesses(id) ON DELETE CASCADE,
  user_id UUID,
  team_member_id UUID REFERENCES team_members(id) ON DELETE SET NULL,
  role VARCHAR(20) NOT NULL DEFAULT 'member' CHECK (role IN ('owner', 'admin', 'member')),
  created_at TIMESTAMPTZ DEFAULT now() NOT NULL,
  UNIQUE(business_id, user_id)
);

CREATE INDEX IF NOT EXISTS idx_business_members_business ON business_members(business_id);
CREATE INDEX IF NOT EXISTS idx_business_members_user ON business_members(user_id);
CREATE INDEX IF NOT EXISTS idx_business_members_team_member ON business_members(team_member_id);

ALTER TABLE business_members ENABLE ROW LEVEL SECURITY;
CREATE POLICY "Authenticated users can view business members" ON business_members FOR SELECT TO authenticated USING (true);
CREATE POLICY "Authenticated users can insert business members" ON business_members FOR INSERT TO authenticated WITH CHECK (true);
CREATE POLICY "Authenticated users can update business members" ON business_members FOR UPDATE TO authenticated USING (true);
CREATE POLICY "Authenticated users can delete business members" ON business_members FOR DELETE TO authenticated USING (true);

-- ============================================================
-- 3. PROJECT_BUSINESSES JUNCTION TABLE
-- ============================================================
CREATE TABLE IF NOT EXISTS project_businesses (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  project_id UUID NOT NULL REFERENCES projects(id) ON DELETE CASCADE,
  business_id UUID NOT NULL REFERENCES businesses(id) ON DELETE CASCADE,
  created_at TIMESTAMPTZ DEFAULT now() NOT NULL,
  UNIQUE(project_id, business_id)
);

CREATE INDEX IF NOT EXISTS idx_project_businesses_project ON project_businesses(project_id);
CREATE INDEX IF NOT EXISTS idx_project_businesses_business ON project_businesses(business_id);

ALTER TABLE project_businesses ENABLE ROW LEVEL SECURITY;
CREATE POLICY "Authenticated users can view project_businesses" ON project_businesses FOR SELECT TO authenticated USING (true);
CREATE POLICY "Authenticated users can insert project_businesses" ON project_businesses FOR INSERT TO authenticated WITH CHECK (true);
CREATE POLICY "Authenticated users can delete project_businesses" ON project_businesses FOR DELETE TO authenticated USING (true);

-- ============================================================
-- 4. MEETING_BUSINESSES JUNCTION TABLE
-- ============================================================
CREATE TABLE IF NOT EXISTS meeting_businesses (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  meeting_id UUID NOT NULL REFERENCES meetings(id) ON DELETE CASCADE,
  business_id UUID NOT NULL REFERENCES businesses(id) ON DELETE CASCADE,
  created_at TIMESTAMPTZ DEFAULT now() NOT NULL,
  UNIQUE(meeting_id, business_id)
);

CREATE INDEX IF NOT EXISTS idx_meeting_businesses_meeting ON meeting_businesses(meeting_id);
CREATE INDEX IF NOT EXISTS idx_meeting_businesses_business ON meeting_businesses(business_id);

ALTER TABLE meeting_businesses ENABLE ROW LEVEL SECURITY;
CREATE POLICY "Authenticated users can view meeting_businesses" ON meeting_businesses FOR SELECT TO authenticated USING (true);
CREATE POLICY "Authenticated users can insert meeting_businesses" ON meeting_businesses FOR INSERT TO authenticated WITH CHECK (true);
CREATE POLICY "Authenticated users can delete meeting_businesses" ON meeting_businesses FOR DELETE TO authenticated USING (true);

-- ============================================================
-- 5. ADD business_id TO EXISTING TABLES (NULLABLE first)
-- ============================================================

-- Projects
ALTER TABLE projects ADD COLUMN IF NOT EXISTS business_id UUID REFERENCES businesses(id) ON DELETE SET NULL;
CREATE INDEX IF NOT EXISTS idx_projects_business ON projects(business_id);

-- Meetings
ALTER TABLE meetings ADD COLUMN IF NOT EXISTS business_id UUID REFERENCES businesses(id) ON DELETE SET NULL;
CREATE INDEX IF NOT EXISTS idx_meetings_business ON meetings(business_id);

-- Tasks
ALTER TABLE tasks ADD COLUMN IF NOT EXISTS business_id UUID REFERENCES businesses(id) ON DELETE SET NULL;
CREATE INDEX IF NOT EXISTS idx_tasks_business ON tasks(business_id);

-- Calendar Events
ALTER TABLE calendar_events ADD COLUMN IF NOT EXISTS business_id UUID REFERENCES businesses(id) ON DELETE SET NULL;
CREATE INDEX IF NOT EXISTS idx_calendar_events_business ON calendar_events(business_id);

-- Contacts
ALTER TABLE contacts ADD COLUMN IF NOT EXISTS business_id UUID REFERENCES businesses(id) ON DELETE SET NULL;
CREATE INDEX IF NOT EXISTS idx_contacts_business ON contacts(business_id);

-- Pipelines
ALTER TABLE pipelines ADD COLUMN IF NOT EXISTS business_id UUID REFERENCES businesses(id) ON DELETE SET NULL;
CREATE INDEX IF NOT EXISTS idx_pipelines_business ON pipelines(business_id);

-- AI Insights
ALTER TABLE ai_insights ADD COLUMN IF NOT EXISTS business_id UUID REFERENCES businesses(id) ON DELETE SET NULL;
CREATE INDEX IF NOT EXISTS idx_ai_insights_business ON ai_insights(business_id);

-- Audit Log
ALTER TABLE audit_log ADD COLUMN IF NOT EXISTS business_id UUID REFERENCES businesses(id) ON DELETE SET NULL;
CREATE INDEX IF NOT EXISTS idx_audit_log_business ON audit_log(business_id);

-- ============================================================
-- 6. SEED DATA
-- ============================================================

-- Insert Ignite business
INSERT INTO businesses (id, name, slug, description, color, is_active)
VALUES (
  'a0000000-0000-0000-0000-000000000001',
  'Ignite',
  'ignite',
  'Agencia de Marketing Digital',
  '#f97316',
  true
) ON CONFLICT (slug) DO NOTHING;

-- Insert Timo business
INSERT INTO businesses (id, name, slug, description, color, is_active)
VALUES (
  'a0000000-0000-0000-0000-000000000002',
  'Timo',
  'timo',
  'SaaS - Plataforma Timo',
  '#3b82f6',
  true
) ON CONFLICT (slug) DO NOTHING;

-- ============================================================
-- 7. MIGRATE EXISTING DATA TO IGNITE BUSINESS
-- ============================================================

-- Assign all existing projects to Ignite
UPDATE projects SET business_id = 'a0000000-0000-0000-0000-000000000001' WHERE business_id IS NULL;

-- Assign all existing meetings to Ignite
UPDATE meetings SET business_id = 'a0000000-0000-0000-0000-000000000001' WHERE business_id IS NULL;

-- Assign all existing tasks to Ignite
UPDATE tasks SET business_id = 'a0000000-0000-0000-0000-000000000001' WHERE business_id IS NULL;

-- Assign all existing calendar events to Ignite
UPDATE calendar_events SET business_id = 'a0000000-0000-0000-0000-000000000001' WHERE business_id IS NULL;

-- Assign all existing contacts to Ignite
UPDATE contacts SET business_id = 'a0000000-0000-0000-0000-000000000001' WHERE business_id IS NULL;

-- Assign all existing pipelines to Ignite
UPDATE pipelines SET business_id = 'a0000000-0000-0000-0000-000000000001' WHERE business_id IS NULL;

-- Assign all existing AI insights to Ignite
UPDATE ai_insights SET business_id = 'a0000000-0000-0000-0000-000000000001' WHERE business_id IS NULL;

-- Assign all existing audit logs to Ignite
UPDATE audit_log SET business_id = 'a0000000-0000-0000-0000-000000000001' WHERE business_id IS NULL;

-- ============================================================
-- 8. MAP EXISTING TEAM MEMBERS TO BOTH BUSINESSES
-- ============================================================
INSERT INTO business_members (business_id, team_member_id, user_id, role)
SELECT
  'a0000000-0000-0000-0000-000000000001',
  tm.id,
  tm.auth_user_id,
  CASE WHEN tm.role = 'admin' THEN 'owner' ELSE 'member' END
FROM team_members tm
WHERE tm.is_active = true
ON CONFLICT (business_id, user_id) DO NOTHING;

INSERT INTO business_members (business_id, team_member_id, user_id, role)
SELECT
  'a0000000-0000-0000-0000-000000000002',
  tm.id,
  tm.auth_user_id,
  CASE WHEN tm.role = 'admin' THEN 'owner' ELSE 'member' END
FROM team_members tm
WHERE tm.is_active = true
ON CONFLICT (business_id, user_id) DO NOTHING;

-- Also create project_businesses entries for existing projects
INSERT INTO project_businesses (project_id, business_id)
SELECT id, 'a0000000-0000-0000-0000-000000000001'
FROM projects
WHERE business_id = 'a0000000-0000-0000-0000-000000000001'
ON CONFLICT (project_id, business_id) DO NOTHING;

-- Also create meeting_businesses entries for existing meetings
INSERT INTO meeting_businesses (meeting_id, business_id)
SELECT id, 'a0000000-0000-0000-0000-000000000001'
FROM meetings
WHERE business_id = 'a0000000-0000-0000-0000-000000000001'
ON CONFLICT (meeting_id, business_id) DO NOTHING;
