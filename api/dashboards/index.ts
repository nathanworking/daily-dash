import type { VercelRequest, VercelResponse } from '@vercel/node'
import { db, initDb } from '../_db'

export default async function handler(req: VercelRequest, res: VercelResponse) {
  // Initialize DB on first request
  await initDb()

  // CORS headers
  res.setHeader('Access-Control-Allow-Origin', '*')
  res.setHeader('Access-Control-Allow-Methods', 'GET, POST, DELETE, OPTIONS')
  res.setHeader('Access-Control-Allow-Headers', 'Content-Type')

  if (req.method === 'OPTIONS') {
    return res.status(200).end()
  }

  try {
    if (req.method === 'GET') {
      // Get all dashboards (just dates and display info)
      const result = await db.execute(
        'SELECT date, display_date, subtitle, status_badge, created_at, updated_at FROM dashboards ORDER BY date DESC'
      )

      return res.status(200).json({
        dashboards: result.rows.map((row) => ({
          date: row.date,
          displayDate: row.display_date,
          subtitle: row.subtitle,
          statusBadge: row.status_badge,
          createdAt: row.created_at,
          updatedAt: row.updated_at,
        })),
      })
    }

    if (req.method === 'POST') {
      // Save a dashboard
      const { date, displayDate, subtitle, statusBadge, rawMarkdown, data } = req.body

      if (!date || !rawMarkdown || !data) {
        return res.status(400).json({ error: 'Missing required fields' })
      }

      await db.execute({
        sql: `INSERT INTO dashboards (date, display_date, subtitle, status_badge, raw_markdown, data, updated_at)
              VALUES (?, ?, ?, ?, ?, ?, CURRENT_TIMESTAMP)
              ON CONFLICT(date) DO UPDATE SET
                display_date = excluded.display_date,
                subtitle = excluded.subtitle,
                status_badge = excluded.status_badge,
                raw_markdown = excluded.raw_markdown,
                data = excluded.data,
                updated_at = CURRENT_TIMESTAMP`,
        args: [date, displayDate, subtitle, statusBadge, rawMarkdown, JSON.stringify(data)],
      })

      return res.status(200).json({ success: true, date })
    }

    return res.status(405).json({ error: 'Method not allowed' })
  } catch (error) {
    console.error('Database error:', error)
    return res.status(500).json({ error: 'Database error' })
  }
}
