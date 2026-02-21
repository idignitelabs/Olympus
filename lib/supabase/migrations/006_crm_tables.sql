-- CRM Pipelines table
CREATE TABLE IF NOT EXISTS pipelines (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  name VARCHAR(255) NOT NULL,
  description TEXT,
  created_at TIMESTAMPTZ DEFAULT now() NOT NULL,
  updated_at TIMESTAMPTZ DEFAULT now() NOT NULL
);

-- Auto-update trigger (idempotent)
DROP TRIGGER IF EXISTS set_pipelines_updated_at ON pipelines;
CREATE TRIGGER set_pipelines_updated_at
  BEFORE UPDATE ON pipelines
  FOR EACH ROW
  EXECUTE FUNCTION update_updated_at_column();

-- RLS
ALTER TABLE pipelines ENABLE ROW LEVEL SECURITY;
DROP POLICY IF EXISTS "Authenticated users can view pipelines" ON pipelines;
DROP POLICY IF EXISTS "Authenticated users can manage pipelines" ON pipelines;
DROP POLICY IF EXISTS "Authenticated users can update pipelines" ON pipelines;
DROP POLICY IF EXISTS "Authenticated users can delete pipelines" ON pipelines;
CREATE POLICY "Authenticated users can view pipelines" ON pipelines FOR SELECT TO authenticated USING (true);
CREATE POLICY "Authenticated users can manage pipelines" ON pipelines FOR INSERT TO authenticated WITH CHECK (true);
CREATE POLICY "Authenticated users can update pipelines" ON pipelines FOR UPDATE TO authenticated USING (true);
CREATE POLICY "Authenticated users can delete pipelines" ON pipelines FOR DELETE TO authenticated USING (true);

-- Pipeline Stages table
CREATE TABLE IF NOT EXISTS pipeline_stages (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  pipeline_id UUID NOT NULL REFERENCES pipelines(id) ON DELETE CASCADE,
  name VARCHAR(255) NOT NULL,
  color VARCHAR(20) DEFAULT '#6b7280',
  position INTEGER NOT NULL DEFAULT 0,
  created_at TIMESTAMPTZ DEFAULT now() NOT NULL
);

-- Indexes
CREATE INDEX IF NOT EXISTS idx_pipeline_stages_pipeline ON pipeline_stages(pipeline_id);

-- RLS
ALTER TABLE pipeline_stages ENABLE ROW LEVEL SECURITY;
DROP POLICY IF EXISTS "Authenticated users can view pipeline stages" ON pipeline_stages;
DROP POLICY IF EXISTS "Authenticated users can manage pipeline stages" ON pipeline_stages;
DROP POLICY IF EXISTS "Authenticated users can update pipeline stages" ON pipeline_stages;
DROP POLICY IF EXISTS "Authenticated users can delete pipeline stages" ON pipeline_stages;
CREATE POLICY "Authenticated users can view pipeline stages" ON pipeline_stages FOR SELECT TO authenticated USING (true);
CREATE POLICY "Authenticated users can manage pipeline stages" ON pipeline_stages FOR INSERT TO authenticated WITH CHECK (true);
CREATE POLICY "Authenticated users can update pipeline stages" ON pipeline_stages FOR UPDATE TO authenticated USING (true);
CREATE POLICY "Authenticated users can delete pipeline stages" ON pipeline_stages FOR DELETE TO authenticated USING (true);

-- Contacts table
CREATE TABLE IF NOT EXISTS contacts (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  name VARCHAR(255) NOT NULL,
  email VARCHAR(255),
  phone VARCHAR(20),
  instagram VARCHAR(100),
  origin VARCHAR(30) NOT NULL DEFAULT 'manual',
  tags TEXT[] DEFAULT '{}',
  notes TEXT,
  stage_id UUID REFERENCES pipeline_stages(id) ON DELETE SET NULL,
  created_at TIMESTAMPTZ DEFAULT now() NOT NULL,
  updated_at TIMESTAMPTZ DEFAULT now() NOT NULL
);

-- Auto-update trigger (idempotent)
DROP TRIGGER IF EXISTS set_contacts_updated_at ON contacts;
CREATE TRIGGER set_contacts_updated_at
  BEFORE UPDATE ON contacts
  FOR EACH ROW
  EXECUTE FUNCTION update_updated_at_column();

-- Indexes
CREATE INDEX IF NOT EXISTS idx_contacts_stage ON contacts(stage_id);
CREATE INDEX IF NOT EXISTS idx_contacts_origin ON contacts(origin);
CREATE INDEX IF NOT EXISTS idx_contacts_email ON contacts(email);
CREATE INDEX IF NOT EXISTS idx_contacts_name ON contacts(name);

-- RLS
ALTER TABLE contacts ENABLE ROW LEVEL SECURITY;
DROP POLICY IF EXISTS "Authenticated users can view contacts" ON contacts;
DROP POLICY IF EXISTS "Authenticated users can manage contacts" ON contacts;
DROP POLICY IF EXISTS "Authenticated users can update contacts" ON contacts;
DROP POLICY IF EXISTS "Authenticated users can delete contacts" ON contacts;
CREATE POLICY "Authenticated users can view contacts" ON contacts FOR SELECT TO authenticated USING (true);
CREATE POLICY "Authenticated users can manage contacts" ON contacts FOR INSERT TO authenticated WITH CHECK (true);
CREATE POLICY "Authenticated users can update contacts" ON contacts FOR UPDATE TO authenticated USING (true);
CREATE POLICY "Authenticated users can delete contacts" ON contacts FOR DELETE TO authenticated USING (true);

-- Interactions table
CREATE TABLE IF NOT EXISTS interactions (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  contact_id UUID NOT NULL REFERENCES contacts(id) ON DELETE CASCADE,
  type VARCHAR(30) NOT NULL DEFAULT 'note',
  content TEXT NOT NULL,
  created_at TIMESTAMPTZ DEFAULT now() NOT NULL
);

-- Indexes
CREATE INDEX IF NOT EXISTS idx_interactions_contact ON interactions(contact_id);

-- RLS
ALTER TABLE interactions ENABLE ROW LEVEL SECURITY;
DROP POLICY IF EXISTS "Authenticated users can view interactions" ON interactions;
DROP POLICY IF EXISTS "Authenticated users can manage interactions" ON interactions;
DROP POLICY IF EXISTS "Authenticated users can update interactions" ON interactions;
DROP POLICY IF EXISTS "Authenticated users can delete interactions" ON interactions;
CREATE POLICY "Authenticated users can view interactions" ON interactions FOR SELECT TO authenticated USING (true);
CREATE POLICY "Authenticated users can manage interactions" ON interactions FOR INSERT TO authenticated WITH CHECK (true);
CREATE POLICY "Authenticated users can update interactions" ON interactions FOR UPDATE TO authenticated USING (true);
CREATE POLICY "Authenticated users can delete interactions" ON interactions FOR DELETE TO authenticated USING (true);

-- Seed: Default pipeline with stages
INSERT INTO pipelines (id, name, description) VALUES
  ('00000000-0000-0000-0000-000000000001', 'Pipeline de Leads', 'Pipeline padrao para gerenciamento de leads')
ON CONFLICT (id) DO NOTHING;

INSERT INTO pipeline_stages (id, pipeline_id, name, color, position) VALUES
  ('00000000-0000-0000-0000-000000000010', '00000000-0000-0000-0000-000000000001', 'Novo Lead', '#3b82f6', 0),
  ('00000000-0000-0000-0000-000000000011', '00000000-0000-0000-0000-000000000001', 'Qualificado', '#8b5cf6', 1),
  ('00000000-0000-0000-0000-000000000012', '00000000-0000-0000-0000-000000000001', 'Em Contato', '#f59e0b', 2),
  ('00000000-0000-0000-0000-000000000013', '00000000-0000-0000-0000-000000000001', 'Convertido', '#22c55e', 3),
  ('00000000-0000-0000-0000-000000000014', '00000000-0000-0000-0000-000000000001', 'Perdido', '#ef4444', 4)
ON CONFLICT (id) DO NOTHING;
