import dotenv from 'dotenv';
dotenv.config({ path: '.env.local' });
dotenv.config({ path: '.env' });
import pg from 'pg';

function normalizePgUrl(raw?: string): string {
  if (!raw) return '';
  const u = new URL(raw);
  u.searchParams.delete('sslmode');
  return u.toString();
}

async function main() {
  const conn = normalizePgUrl(process.env.POSTGRES_URL_NON_POOLING || process.env.POSTGRES_URL);
  if (!conn) {
    throw new Error('Missing POSTGRES_URL_NON_POOLING or POSTGRES_URL in environment.');
  }

  const pool = new pg.Pool({
    connectionString: conn,
    ssl: { rejectUnauthorized: false },
    connectionTimeoutMillis: 10000,
  });

  try {
    await pool.query(`
      CREATE TABLE IF NOT EXISTS public.cards (
        slug VARCHAR(16) PRIMARY KEY,
        card_type VARCHAR(32) NOT NULL DEFAULT 'studio',
        recipient_name TEXT NOT NULL DEFAULT '',
        sender_name TEXT NOT NULL DEFAULT '',
        title TEXT NOT NULL DEFAULT '',
        message TEXT NOT NULL DEFAULT '',
        occasion TEXT NOT NULL DEFAULT 'birthday',
        theme_id TEXT NOT NULL DEFAULT '',
        font_pairing TEXT NOT NULL DEFAULT '',
        media_urls JSONB NOT NULL DEFAULT '[]'::jsonb,
        design JSONB,
        payload JSONB,
        views INTEGER NOT NULL DEFAULT 0,
        created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
        updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
      );
    `);

    await pool.query(`
      CREATE INDEX IF NOT EXISTS idx_cards_created_at ON public.cards (created_at DESC);
    `);

    await pool.query(`
      ALTER TABLE public.cards ENABLE ROW LEVEL SECURITY;
    `);

    // Allow public read access for shared card delivery via anon/publishable key if ever queried,
    // while writes go exclusively through server/service_role endpoints.
    await pool.query(`
      DO $$
      BEGIN
        IF NOT EXISTS (
          SELECT 1 FROM pg_policies
          WHERE schemaname = 'public' AND tablename = 'cards' AND policyname = 'Public read shared cards'
        ) THEN
          CREATE POLICY "Public read shared cards" ON public.cards
            FOR SELECT USING (true);
        END IF;
      END $$;
    `);

    const cols = await pool.query(`
      SELECT column_name, data_type
      FROM information_schema.columns
      WHERE table_schema = 'public' AND table_name = 'cards'
      ORDER BY ordinal_position;
    `);
    console.log('✅ public.cards table ready:', cols.rows);
  } finally {
    await pool.end();
  }
}

main().catch((err) => {
  console.error('❌ Migration failed:', err);
  process.exit(1);
});
