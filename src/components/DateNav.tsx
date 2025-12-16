import { ChevronLeft, ChevronRight, Calendar, Home } from 'lucide-react'
import { Link, useNavigate } from 'react-router-dom'
import { getAdjacentDates, isToday, formatDisplayDate } from '../lib/date-utils'
import { useDashboard } from '../hooks/useDashboard'
import { useState } from 'react'

interface DateNavProps {
  currentDate: string
}

export function DateNav({ currentDate }: DateNavProps) {
  const { prev, next } = getAdjacentDates(currentDate)
  const navigate = useNavigate()
  const { availableDates } = useDashboard()
  const [showPicker, setShowPicker] = useState(false)

  const isTodayDate = isToday(currentDate)

  return (
    <div className="flex items-center gap-2">
      {/* Previous Day */}
      <Link
        to={`/${prev}`}
        className="p-2 rounded-lg text-muted-foreground hover:text-foreground hover:bg-muted transition-colors"
        title={formatDisplayDate(prev)}
      >
        <ChevronLeft className="w-4 h-4" />
      </Link>

      {/* Date Picker */}
      <div className="relative">
        <button
          onClick={() => setShowPicker(!showPicker)}
          className="flex items-center gap-2 px-3 py-1.5 rounded-lg text-sm font-medium text-muted-foreground hover:text-foreground hover:bg-muted transition-colors"
        >
          <Calendar className="w-4 h-4" />
          <span className="font-mono text-xs">{currentDate}</span>
        </button>

        {showPicker && (
          <>
            <div
              className="fixed inset-0 z-40"
              onClick={() => setShowPicker(false)}
            />
            <div className="absolute top-full right-0 mt-2 z-50 w-64 bg-card border border-border rounded-xl shadow-xl overflow-hidden animate-in fade-in slide-in-from-top-2 duration-200">
              <div className="p-3 border-b border-border-subtle">
                <h3 className="text-sm font-medium text-muted-foreground">
                  Available Dashboards
                </h3>
              </div>
              <div className="max-h-64 overflow-y-auto">
                {availableDates.length === 0 ? (
                  <div className="p-4 text-sm text-muted-foreground text-center">
                    No dashboards yet
                  </div>
                ) : (
                  <div className="p-2">
                    {availableDates.map((date) => (
                      <button
                        key={date}
                        onClick={() => {
                          navigate(`/${date}`)
                          setShowPicker(false)
                        }}
                        className={`w-full flex items-center gap-3 px-3 py-2 rounded-lg text-left text-sm transition-colors ${
                          date === currentDate
                            ? 'bg-hero/10 text-hero'
                            : 'hover:bg-muted text-foreground'
                        }`}
                      >
                        <span className="font-mono text-xs text-muted-foreground">
                          {date}
                        </span>
                        <span className="truncate">
                          {formatDisplayDate(date)}
                        </span>
                        {isToday(date) && (
                          <span className="ml-auto text-xs text-hero">Today</span>
                        )}
                      </button>
                    ))}
                  </div>
                )}
              </div>
            </div>
          </>
        )}
      </div>

      {/* Next Day */}
      <Link
        to={`/${next}`}
        className="p-2 rounded-lg text-muted-foreground hover:text-foreground hover:bg-muted transition-colors"
        title={formatDisplayDate(next)}
      >
        <ChevronRight className="w-4 h-4" />
      </Link>

      {/* Today Button */}
      {!isTodayDate && (
        <Link
          to="/today"
          className="flex items-center gap-1.5 ml-2 px-3 py-1.5 rounded-lg text-sm font-medium text-hero/80 hover:text-hero hover:bg-hero/10 transition-colors"
        >
          <Home className="w-3.5 h-3.5" />
          <span>Today</span>
        </Link>
      )}
    </div>
  )
}
