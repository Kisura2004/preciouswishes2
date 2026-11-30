import dotenv from 'dotenv';
import fs from 'fs';
import path from 'path';
import pg from 'pg';

dotenv.config({ path: '.env.local' });
dotenv.config({ path: '.env' });

function normalizePgUrl(raw?: string): string {
  if (!raw) return '';
  const u = new URL(raw);
  u.searchParams.delete('sslmode');
  return u.toString();
}

async function main() {
  const conn = normalizePgUrl(
    process.env.POSTGRES_URL_NON_POOLING ||
      process.env.POSTGRES_URL ||
      process.env.DATABASE_URL
  );
  if (!conn) {
    throw new Error('Missing POSTGRES_URL_NON_POOLING, POSTGRES_URL, or DATABASE_URL.');
  }

  const sqlPath = path.join(process.cwd(), 'supabase', 'migrations', 'wedding_invitations.sql');
  const sql = fs.readFileSync(sqlPath, 'utf8');

  const pool = new pg.Pool({
    connectionString: conn,
    ssl: { rejectUnauthorized: false },
    connectionTimeoutMillis: 15000,
  });

  try {
    await pool.query(sql);

    const tables = await pool.query(`
      SELECT tablename, rowsecurity
      FROM pg_tables
      WHERE schemaname = 'public' AND tablename IN ('weddings', 'wedding_guests')
      ORDER BY tablename;
    `);

    const cols = await pool.query(`
      SELECT table_name, column_name, data_type
      FROM information_schema.columns
      WHERE table_schema = 'public' AND table_name IN ('weddings', 'wedding_guests')
      ORDER BY table_name, ordinal_position;
    `);

    console.log('WEDDING_TABLES_RLS:', JSON.stringify(tables.rows));
    console.log('WEDDING_COLUMNS_COUNT:', cols.rows.length);
  } finally {
    await pool.end();
  }
}

main().catch((err) => {
  console.error('Migration failed:', err);
  process.exit(1);
});
