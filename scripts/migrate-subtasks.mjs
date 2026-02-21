// Migration script: Create subtasks table via Supabase Management API
// Usage: node scripts/migrate-subtasks.mjs

const SUPABASE_URL = process.env.NEXT_PUBLIC_SUPABASE_URL || "https://wyqpbocbyfdvtccuktyg.supabase.co";
const SERVICE_ROLE_KEY = process.env.SUPABASE_SERVICE_ROLE_KEY;

if (!SERVICE_ROLE_KEY) {
  // Read from .env file
  const fs = await import("fs");
  const envContent = fs.readFileSync(".env", "utf-8");
  const match = envContent.match(/SUPABASE_SERVICE_ROLE_KEY=(.+)/);
  if (match) {
    process.env.SUPABASE_SERVICE_ROLE_KEY = match[1].trim();
  }
}

const key = process.env.SUPABASE_SERVICE_ROLE_KEY;
if (!key) {
  console.error("SUPABASE_SERVICE_ROLE_KEY not found");
  process.exit(1);
}

const sql = `
CREATE TABLE IF NOT EXISTS subtasks (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  task_id UUID NOT NULL REFERENCES tasks(id) ON DELETE CASCADE,
  title TEXT NOT NULL CHECK (char_length(title) <= 300),
  completed BOOLEAN NOT NULL DEFAULT false,
  position INTEGER NOT NULL DEFAULT 0,
  created_at TIMESTAMPTZ NOT NULL DEFAULT now()
);

CREATE INDEX IF NOT EXISTS idx_subtasks_task_id ON subtasks(task_id);

ALTER TABLE subtasks ENABLE ROW LEVEL SECURITY;

DO $$
BEGIN
  IF NOT EXISTS (
    SELECT 1 FROM pg_policies WHERE tablename = 'subtasks' AND policyname = 'Authenticated users can manage subtasks'
  ) THEN
    CREATE POLICY "Authenticated users can manage subtasks"
      ON subtasks FOR ALL
      TO authenticated
      USING (true)
      WITH CHECK (true);
  END IF;
END $$;
`;

// Use Supabase's pg endpoint (available with service role)
const response = await fetch(`${SUPABASE_URL}/rest/v1/rpc/`, {
  method: "POST",
  headers: {
    "apikey": key,
    "Authorization": `Bearer ${key}`,
    "Content-Type": "application/json",
  },
});

// Try the SQL query approach via the postgrest RPC
// Since direct SQL isn't available via REST, we'll use a workaround:
// Create the table by calling the Supabase query endpoint
const pgResponse = await fetch(`${SUPABASE_URL.replace('.supabase.co', '.supabase.co')}/pg/query`, {
  method: "POST",
  headers: {
    "Authorization": `Bearer ${key}`,
    "Content-Type": "application/json",
  },
  body: JSON.stringify({ query: sql }),
});

if (pgResponse.ok) {
  console.log("✅ Tabela subtasks criada com sucesso!");
} else {
  // Fallback: try via fetch to management API
  console.log("Tentando via Management API...");

  // Alternative: use the database URL directly
  const pgUrl = SUPABASE_URL.replace("https://", "").replace(".supabase.co", "");

  console.log(`❌ Nao foi possivel executar via API automaticamente.`);
  console.log(`\nPor favor, execute o SQL manualmente no Supabase Dashboard:`);
  console.log(`URL: https://supabase.com/dashboard/project/${pgUrl}/sql\n`);
  console.log(sql);
}
