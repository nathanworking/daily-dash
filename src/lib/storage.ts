// Local storage utilities for dashboard persistence
import type { DashboardData } from '../types'

const STORAGE_KEY = 'daily-dash-boards'
const AUTH_KEY = 'daily-dash-auth'

export function getAllDashboards(): Record<string, DashboardData> {
  try {
    const data = localStorage.getItem(STORAGE_KEY)
    return data ? JSON.parse(data) : {}
  } catch {
    return {}
  }
}

export function getDashboard(date: string): DashboardData | null {
  const dashboards = getAllDashboards()
  return dashboards[date] || null
}

export function saveDashboard(dashboard: DashboardData): void {
  const dashboards = getAllDashboards()
  dashboards[dashboard.date] = {
    ...dashboard,
    updatedAt: new Date().toISOString(),
  }
  localStorage.setItem(STORAGE_KEY, JSON.stringify(dashboards))
}

export function deleteDashboard(date: string): void {
  const dashboards = getAllDashboards()
  delete dashboards[date]
  localStorage.setItem(STORAGE_KEY, JSON.stringify(dashboards))
}

export function getDashboardDates(): string[] {
  const dashboards = getAllDashboards()
  return Object.keys(dashboards).sort((a, b) => b.localeCompare(a))
}

// Simple auth persistence
export function getAuthToken(): string | null {
  return sessionStorage.getItem(AUTH_KEY)
}

export function setAuthToken(token: string): void {
  sessionStorage.setItem(AUTH_KEY, token)
}

export function clearAuthToken(): void {
  sessionStorage.removeItem(AUTH_KEY)
}
