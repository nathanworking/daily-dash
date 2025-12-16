import { CalendarX, Plus, FileText } from 'lucide-react'
import { formatDisplayDate } from '../lib/date-utils'

interface EmptyStateProps {
  date: string
  onCreateNew: () => void
  isAuthenticated: boolean
}

export function EmptyState({ date, onCreateNew, isAuthenticated }: EmptyStateProps) {
  const displayDate = formatDisplayDate(date)

  return (
    <div className="h-full flex flex-col items-center justify-center p-8">
      <div className="text-center max-w-md">
        <div className="inline-flex items-center justify-center w-16 h-16 rounded-2xl bg-muted/50 border border-border-subtle mb-6">
          <CalendarX className="w-8 h-8 text-muted-foreground" />
        </div>

        <h2 className="font-cal text-2xl tracking-tight mb-2">{displayDate}</h2>
        <p className="text-muted-foreground mb-8">
          No dashboard exists for this day yet.
          {isAuthenticated && ' Create one by pasting your markdown.'}
        </p>

        {isAuthenticated && (
          <button
            onClick={onCreateNew}
            className="inline-flex items-center gap-2 px-5 py-2.5 bg-hero text-background font-medium rounded-lg hover:bg-hero/90 focus:outline-none focus:ring-2 focus:ring-hero/50 focus:ring-offset-2 focus:ring-offset-background transition-all"
          >
            <Plus className="w-4 h-4" />
            <span>Create Dashboard</span>
          </button>
        )}

        {!isAuthenticated && (
          <div className="flex items-center justify-center gap-2 text-sm text-muted-foreground/60">
            <FileText className="w-4 h-4" />
            <span>Login to create a dashboard</span>
          </div>
        )}
      </div>
    </div>
  )
}
