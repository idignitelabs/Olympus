-- 009_phase3_infrastructure.sql
-- Phase 3 infrastructure: user profiles, notification preferences, AI insights,
-- audit log, task recurrence, overdue tracking

-- ============================================================
-- 1. USER PROFILES (Story 3.9)
-- ============================================================
CREATE TABLE IF NOT EXISTS user_profiles (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  user_id UUID NOT NULL UNIQUE,
  display_name VARCHAR(255),
  role_title VARCHAR(100),
  whatsapp VARCHAR(20),
  avatar_url TEXT,
  created_at TIMESTAMPTZ DEFAULT now() NOT NULL,
  updated_at TIMESTAMPTZ DEFAULT now() NOT NULL
);

DROP TRIGGER IF EXISTS set_user_profiles_updated_at ON user_profiles;
CREATE TRIGGER set_user_profiles_updated_at
  BEFORE UPDATE ON user_profiles
  FOR EACH ROW
  EXECUTE FUNCTION update_updated_at_column();

CREATE INDEX IF NOT EXISTS idx_user_profiles_user_id ON user_profiles(user_id);

ALTER TABLE user_profiles ENABLE ROW LEVEL SECURITY;
CREATE POLICY "Authenticated users can view user profiles" ON user_profiles FOR SELECT TO authenticated USING (true);
CREATE POLICY "Authenticated users can insert user profiles" ON user_profiles FOR INSERT TO authenticated WITH CHECK (true);
CREATE POLICY "Authenticated users can update user profiles" ON user_profiles FOR UPDATE TO authenticated USING (true);

-- ============================================================
-- 2. NOTIFICATION PREFERENCES (Story 3.9)
-- ============================================================
CREATE TABLE IF NOT EXISTS notification_preferences (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  user_id UUID NOT NULL,
  notification_type VARCHAR(50) NOT NULL,
  email_enabled BOOLEAN DEFAULT true NOT NULL,
  whatsapp_enabled BOOLEAN DEFAULT false NOT NULL,
  created_at TIMESTAMPTZ DEFAULT now() NOT NULL,
  updated_at TIMESTAMPTZ DEFAULT now() NOT NULL,
  UNIQUE(user_id, notification_type)
);

DROP TRIGGER IF EXISTS set_notification_preferences_updated_at ON notification_preferences;
CREATE TRIGGER set_notification_preferences_updated_at
  BEFORE UPDATE ON notification_preferences
  FOR EACH ROW
  EXECUTE FUNCTION update_updated_at_column();

CREATE INDEX IF NOT EXISTS idx_notification_preferences_user ON notification_preferences(user_id);

ALTER TABLE notification_preferences ENABLE ROW LEVEL SECURITY;
CREATE POLICY "Authenticated users can view notification preferences" ON notification_preferences FOR SELECT TO authenticated USING (true);
CREATE POLICY "Authenticated users can insert notification preferences" ON notification_preferences FOR INSERT TO authenticated WITH CHECK (true);
CREATE POLICY "Authenticated users can update notification preferences" ON notification_preferences FOR UPDATE TO authenticated USING (true);

-- ============================================================
-- 3. AI INSIGHTS (Story 3.8)
-- ============================================================
CREATE TABLE IF NOT EXISTS ai_insights (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  type VARCHAR(30) NOT NULL CHECK (type IN ('alerta', 'tendencia', 'conquista', 'sugestao')),
  title TEXT NOT NULL,
  description TEXT NOT NULL,
  severity VARCHAR(20) NOT NULL CHECK (severity IN ('info', 'warning', 'critical')),
  recommendation TEXT,
  created_at TIMESTAMPTZ DEFAULT now() NOT NULL,
  expires_at TIMESTAMPTZ NOT NULL
);

CREATE INDEX IF NOT EXISTS idx_ai_insights_expires ON ai_insights(expires_at);
CREATE INDEX IF NOT EXISTS idx_ai_insights_type ON ai_insights(type);

ALTER TABLE ai_insights ENABLE ROW LEVEL SECURITY;
CREATE POLICY "Authenticated users can view ai insights" ON ai_insights FOR SELECT TO authenticated USING (true);
CREATE POLICY "Service role can manage ai insights" ON ai_insights FOR ALL TO service_role USING (true);

-- ============================================================
-- 4. AUDIT LOG (Story 3.10)
-- ============================================================
CREATE TABLE IF NOT EXISTS audit_log (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  entity_type VARCHAR(50) NOT NULL,
  entity_id UUID NOT NULL,
  action VARCHAR(30) NOT NULL,
  changes_json JSONB,
  user_id UUID,
  user_name VARCHAR(255),
  created_at TIMESTAMPTZ DEFAULT now() NOT NULL
);

CREATE INDEX IF NOT EXISTS idx_audit_log_entity ON audit_log(entity_type, entity_id);
CREATE INDEX IF NOT EXISTS idx_audit_log_created ON audit_log(created_at DESC);
CREATE INDEX IF NOT EXISTS idx_audit_log_user ON audit_log(user_id);

ALTER TABLE audit_log ENABLE ROW LEVEL SECURITY;
CREATE POLICY "Authenticated users can view audit log" ON audit_log FOR SELECT TO authenticated USING (true);
CREATE POLICY "Authenticated users can insert audit log" ON audit_log FOR INSERT TO authenticated WITH CHECK (true);
CREATE POLICY "Service role can manage audit log" ON audit_log FOR ALL TO service_role USING (true);

-- ============================================================
-- 5. TASK OVERDUE TRACKING (Story 3.7)
-- ============================================================
ALTER TABLE tasks ADD COLUMN IF NOT EXISTS notified_overdue_at TIMESTAMPTZ;

-- ============================================================
-- 6. TASK RECURRENCE (Story 3.10)
-- ============================================================
ALTER TABLE tasks ADD COLUMN IF NOT EXISTS recurrence_rule VARCHAR(30);
ALTER TABLE tasks ADD COLUMN IF NOT EXISTS recurrence_end_date DATE;

-- ============================================================
-- 7. TAQTIC SYNC LOG (Story 3.7)
-- ============================================================
CREATE TABLE IF NOT EXISTS taqtic_sync_log (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  synced_at TIMESTAMPTZ DEFAULT now() NOT NULL,
  records_imported INTEGER DEFAULT 0,
  status VARCHAR(20) NOT NULL CHECK (status IN ('success', 'error', 'partial')),
  error TEXT
);

ALTER TABLE taqtic_sync_log ENABLE ROW LEVEL SECURITY;
CREATE POLICY "Authenticated users can view taqtic sync log" ON taqtic_sync_log FOR SELECT TO authenticated USING (true);
CREATE POLICY "Service role can manage taqtic sync log" ON taqtic_sync_log FOR ALL TO service_role USING (true);

-- ============================================================
-- 8. STORAGE BUCKETS
-- ============================================================
-- Avatars bucket for user profile photos
INSERT INTO storage.buckets (id, name, public)
VALUES ('avatars', 'avatars', true)
ON CONFLICT (id) DO NOTHING;

CREATE POLICY "Authenticated users can upload avatars"
  ON storage.objects FOR INSERT TO authenticated
  WITH CHECK (bucket_id = 'avatars');

CREATE POLICY "Anyone can view avatars"
  ON storage.objects FOR SELECT
  USING (bucket_id = 'avatars');

-- Reports bucket for weekly PDF reports
INSERT INTO storage.buckets (id, name, public)
VALUES ('reports', 'reports', false)
ON CONFLICT (id) DO NOTHING;

CREATE POLICY "Authenticated users can read reports"
  ON storage.objects FOR SELECT TO authenticated
  USING (bucket_id = 'reports');

CREATE POLICY "Service role can manage reports"
  ON storage.objects FOR INSERT TO service_role
  WITH CHECK (bucket_id = 'reports');
