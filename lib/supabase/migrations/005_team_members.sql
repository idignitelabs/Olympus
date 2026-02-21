-- Team members table
CREATE TABLE IF NOT EXISTS team_members (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  name VARCHAR(255) NOT NULL,
  email VARCHAR(255) NOT NULL UNIQUE,
  role VARCHAR(50) DEFAULT 'member',
  avatar_url TEXT,
  whatsapp_number VARCHAR(20),
  is_active BOOLEAN DEFAULT true NOT NULL,
  auth_user_id UUID REFERENCES auth.users(id) ON DELETE SET NULL,
  created_at TIMESTAMPTZ DEFAULT now() NOT NULL,
  updated_at TIMESTAMPTZ DEFAULT now() NOT NULL
);

-- Auto-update trigger
CREATE TRIGGER set_team_members_updated_at
  BEFORE UPDATE ON team_members
  FOR EACH ROW
  EXECUTE FUNCTION update_updated_at_column();

-- Indexes
CREATE INDEX idx_team_members_email ON team_members(email);
CREATE INDEX idx_team_members_auth_user ON team_members(auth_user_id);

-- RLS
ALTER TABLE team_members ENABLE ROW LEVEL SECURITY;
CREATE POLICY "Authenticated users can view team members" ON team_members FOR SELECT TO authenticated USING (true);
CREATE POLICY "Authenticated users can manage team members" ON team_members FOR INSERT TO authenticated WITH CHECK (true);
CREATE POLICY "Authenticated users can update team members" ON team_members FOR UPDATE TO authenticated USING (true);
CREATE POLICY "Authenticated users can delete team members" ON team_members FOR DELETE TO authenticated USING (true);

-- Seed the 3 initial members (users will need to update emails)
INSERT INTO team_members (name, email, role) VALUES
  ('Socio Tech', 'tech@ignite.com', 'admin'),
  ('Diego', 'diego@ignite.com', 'admin'),
  ('Dra. Carolina Andrade', 'carolina@ignite.com', 'member')
ON CONFLICT (email) DO NOTHING;
