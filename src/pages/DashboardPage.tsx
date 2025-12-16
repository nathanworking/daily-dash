import { useState, useEffect } from 'react'
import { useParams, useNavigate } from 'react-router-dom'
import { Dashboard } from '../components/Dashboard'
import { EmptyState } from '../components/EmptyState'
import { MarkdownEditor } from '../components/MarkdownEditor'
import { useDashboard } from '../hooks/useDashboard'
import { useAuth } from '../hooks/useAuth'
import { parseDateParam, getTodayDate } from '../lib/date-utils'
import type { DashboardData } from '../types'
import { Loader2 } from 'lucide-react'

export function DashboardPage() {
  const { date: dateParam } = useParams<{ date?: string }>()
  const navigate = useNavigate()
  const { getDashboardForDate, isLoading: contextLoading } = useDashboard()
  const { isAuthenticated } = useAuth()
  const [isEditorOpen, setIsEditorOpen] = useState(false)
  const [dashboard, setDashboard] = useState<DashboardData | null>(null)
  const [isLoading, setIsLoading] = useState(true)

  // Parse the date parameter or default to today
  const currentDate = dateParam ? parseDateParam(dateParam) : getTodayDate()

  // If invalid date, redirect to today
  useEffect(() => {
    if (dateParam && !currentDate) {
      navigate('/today', { replace: true })
    }
  }, [dateParam, currentDate, navigate])

  // Load dashboard for the current date
  useEffect(() => {
    if (!currentDate) return

    setIsLoading(true)
    getDashboardForDate(currentDate)
      .then((data) => {
        setDashboard(data)
      })
      .catch((err) => {
        console.error('Error loading dashboard:', err)
        setDashboard(null)
      })
      .finally(() => {
        setIsLoading(false)
      })
  }, [currentDate, getDashboardForDate])

  const handleSave = (savedDate: string) => {
    navigate(`/${savedDate}`)
    // Reload the dashboard
    getDashboardForDate(savedDate).then(setDashboard)
  }

  if (!currentDate) {
    return null // Will redirect
  }

  // Show loading state
  if (isLoading || contextLoading) {
    return (
      <div className="h-screen w-screen bg-background flex items-center justify-center">
        <Loader2 className="w-8 h-8 text-muted-foreground animate-spin" />
      </div>
    )
  }

  return (
    <>
      {dashboard ? (
        <Dashboard
          data={dashboard}
          onEdit={() => setIsEditorOpen(true)}
        />
      ) : (
        <div className="h-screen w-screen bg-background">
          <EmptyState
            date={currentDate}
            onCreateNew={() => setIsEditorOpen(true)}
            isAuthenticated={isAuthenticated}
          />
        </div>
      )}

      <MarkdownEditor
        isOpen={isEditorOpen}
        onClose={() => setIsEditorOpen(false)}
        onSave={handleSave}
        initialMarkdown={dashboard?.rawMarkdown || ''}
        editingDate={dashboard?.date}
      />
    </>
  )
}
