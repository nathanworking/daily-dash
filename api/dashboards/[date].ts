import type { VercelRequest, VercelResponse } from '@vercel/node'
import { db, initDb } from '../_db'

export default async function handler(req: VercelRequest, res: VercelResponse) {
  await initDb()

  // CORS headers
  res.setHeader('Access-Control-Allow-Origin', '*')
  res.setHeader('Access-Control-Allow-Methods', 'GET, DELETE, OPTIONS')
  res.setHeader('Access-Control-Allow-Headers', 'Content-Type')

  if (req.method === 'OPTIONS') {
    return res.status(200).end()
  }

  const { date } = req.query

  if (!date || typeof date !== 'string') {
    return res.status(400).json({ error: 'Date parameter required' })
  }

  try {
    if (req.method === 'GET') {
      // Get a specific dashboard
      const result = await db.execute({
        sql: 'SELECT * FROM dashboards WHERE date = ?',
        args: [date],
      })

      if (result.rows.length === 0) {
        return res.status(404).json({ error: 'Dashboard not found' })
      }

      const row = result.rows[0]
      const data = typeof row.data === 'string' ? JSON.parse(row.data) : row.data

      return res.status(200).json({
        date: row.date,
        displayDate: row.display_date,
        subtitle: row.subtitle,
        statusBadge: row.status_badge,
        rawMarkdown: row.raw_markdown,
        ...data,
        createdAt: row.created_at,
        updatedAt: row.updated_at,
      })
    }

    if (req.method === 'DELETE') {
      // Delete a dashboard
      await db.execute({
        sql: 'DELETE FROM dashboards WHERE date = ?',
        args: [date],
      })

      return res.status(200).json({ success: true })
    }

    return res.status(405).json({ error: 'Method not allowed' })
  } catch (error) {
    console.error('Database error:', error)
    return res.status(500).json({ error: 'Database error' })
  }
}
