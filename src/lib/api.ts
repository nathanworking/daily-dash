// API client for dashboard operations
import type { DashboardData } from '../types'

const API_BASE = '/api/dashboards'

export interface DashboardSummary {
  date: string
  displayDate: string
  subtitle: string
  statusBadge: string
  createdAt: string
  updatedAt: string
}

export async function fetchAllDashboards(): Promise<DashboardSummary[]> {
  const res = await fetch(API_BASE)
  if (!res.ok) {
    throw new Error('Failed to fetch dashboards')
  }
  const data = await res.json()
  return data.dashboards
}

export async function fetchDashboard(date: string): Promise<DashboardData | null> {
  const res = await fetch(`${API_BASE}/${date}`)
  if (res.status === 404) {
    return null
  }
  if (!res.ok) {
    throw new Error('Failed to fetch dashboard')
  }
  return res.json()
}

export async function saveDashboard(dashboard: DashboardData): Promise<void> {
  const res = await fetch(API_BASE, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
    },
    body: JSON.stringify({
      date: dashboard.date,
      displayDate: dashboard.displayDate,
      subtitle: dashboard.subtitle,
      statusBadge: dashboard.statusBadge,
      rawMarkdown: dashboard.rawMarkdown,
      data: {
        humanMode: dashboard.humanMode,
        heroTask: dashboard.heroTask,
        tasks: dashboard.tasks,
        eveningTasks: dashboard.eveningTasks,
        sessionNotes: dashboard.sessionNotes,
      },
    }),
  })
  if (!res.ok) {
    throw new Error('Failed to save dashboard')
  }
}

export async function deleteDashboard(date: string): Promise<void> {
  const res = await fetch(`${API_BASE}/${date}`, {
    method: 'DELETE',
  })
  if (!res.ok) {
    throw new Error('Failed to delete dashboard')
  }
}
