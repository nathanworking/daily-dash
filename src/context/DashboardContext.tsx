/* eslint-disable react-refresh/only-export-components */
import { createContext, useState, useCallback, useEffect, type ReactNode } from 'react'
import type { DashboardData } from '../types'
import { parseMarkdown } from '../lib/markdown-parser'
import * as api from '../lib/api'
import * as storage from '../lib/storage'

export interface DashboardContextType {
  dashboards: Record<string, DashboardData>
  availableDates: string[]
  isLoading: boolean
  error: string | null
  getDashboardForDate: (date: string) => Promise<DashboardData | null>
  saveDashboardFromMarkdown: (markdown: string) => Promise<DashboardData>
  deleteDashboardForDate: (date: string) => Promise<void>
  refreshDashboards: () => Promise<void>
}

export const DashboardContext = createContext<DashboardContextType | null>(null)

export function DashboardProvider({ children }: { children: ReactNode }) {
  const [dashboards, setDashboards] = useState<Record<string, DashboardData>>({})
  const [availableDates, setAvailableDates] = useState<string[]>([])
  const [isLoading, setIsLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)

  // Load available dates on mount
  const refreshDashboards = useCallback(async () => {
    setIsLoading(true)
    setError(null)

    try {
      // Try API first
      const summaries = await api.fetchAllDashboards()
      setAvailableDates(summaries.map((s) => s.date))

      // Also sync to localStorage for offline access
      const localDashboards = storage.getAllDashboards()
      setDashboards(localDashboards)
    } catch (err) {
      console.warn('API unavailable, using localStorage:', err)
      // Fall back to localStorage
      const localDashboards = storage.getAllDashboards()
      setDashboards(localDashboards)
      setAvailableDates(storage.getDashboardDates())
    } finally {
      setIsLoading(false)
    }
  }, [])

  useEffect(() => {
    refreshDashboards()
  }, [refreshDashboards])

  const getDashboardForDate = useCallback(
    async (date: string): Promise<DashboardData | null> => {
      // Check local cache first
      if (dashboards[date]) {
        return dashboards[date]
      }

      try {
        // Try API
        const dashboard = await api.fetchDashboard(date)
        if (dashboard) {
          // Cache locally
          setDashboards((prev) => ({ ...prev, [date]: dashboard }))
          storage.saveDashboard(dashboard)
          return dashboard
        }
      } catch (err) {
        console.warn('API fetch failed, checking localStorage:', err)
      }

      // Fall back to localStorage
      return storage.getDashboard(date)
    },
    [dashboards]
  )

  const saveDashboardFromMarkdown = useCallback(async (markdown: string): Promise<DashboardData> => {
    const parsed = parseMarkdown(markdown)

    try {
      // Save to API
      await api.saveDashboard(parsed)
    } catch (err) {
      console.warn('API save failed, saving locally only:', err)
    }

    // Always save locally
    storage.saveDashboard(parsed)
    setDashboards((prev) => ({ ...prev, [parsed.date]: parsed }))
    setAvailableDates((prev) => {
      if (!prev.includes(parsed.date)) {
        return [...prev, parsed.date].sort((a, b) => b.localeCompare(a))
      }
      return prev
    })

    return parsed
  }, [])

  const deleteDashboardForDate = useCallback(async (date: string): Promise<void> => {
    try {
      // Delete from API
      await api.deleteDashboard(date)
    } catch (err) {
      console.warn('API delete failed, deleting locally only:', err)
    }

    // Always delete locally
    storage.deleteDashboard(date)
    setDashboards((prev) => {
      const next = { ...prev }
      delete next[date]
      return next
    })
    setAvailableDates((prev) => prev.filter((d) => d !== date))
  }, [])

  return (
    <DashboardContext.Provider
      value={{
        dashboards,
        availableDates,
        isLoading,
        error,
        getDashboardForDate,
        saveDashboardFromMarkdown,
        deleteDashboardForDate,
        refreshDashboards,
      }}
    >
      {children}
    </DashboardContext.Provider>
  )
}
