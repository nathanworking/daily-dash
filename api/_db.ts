import { createClient } from '@libsql/client'

// Create Turso client
export const db = createClient({
  url: process.env.TURSO_DATABASE_URL!,
  authToken: process.env.TURSO_AUTH_TOKEN,
})

// Initialize database schema
export async function initDb() {
  await db.execute(`
    CREATE TABLE IF NOT EXISTS dashboards (
      date TEXT PRIMARY KEY,
      display_date TEXT NOT NULL,
      subtitle TEXT,
      status_badge TEXT,
      raw_markdown TEXT NOT NULL,
      data JSON NOT NULL,
      created_at TEXT DEFAULT CURRENT_TIMESTAMP,
      updated_at TEXT DEFAULT CURRENT_TIMESTAMP
    )
  `)
}
