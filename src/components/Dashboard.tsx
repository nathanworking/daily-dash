import { useEffect, useState } from 'react'
import {
  Clock,
  FileText,
  Plus,
  Edit,
  LogOut,
} from 'lucide-react'
import type { DashboardData } from '../types'
import { IconMapper } from './IconMapper'
import { DateNav } from './DateNav'
import { useAuth } from '../hooks/useAuth'

interface DashboardProps {
  data: DashboardData
  onEdit?: () => void
}

export function Dashboard({ data, onEdit }: DashboardProps) {
  const [time, setTime] = useState('--:-- --')
  const { isAuthenticated, logout } = useAuth()

  useEffect(() => {
    const updateClock = () => {
      const now = new Date()
      setTime(
        now.toLocaleTimeString('en-US', {
          hour: '2-digit',
          minute: '2-digit',
          hour12: true,
        })
      )
    }
    updateClock()
    const interval = setInterval(updateClock, 1000)
    return () => clearInterval(interval)
  }, [])

  return (
    <div className="h-screen w-screen flex flex-col overflow-hidden">
      {/* Header */}
      <header className="flex flex-wrap items-center justify-between px-4 md:px-6 py-3 border-b border-border-subtle gap-2">
        <div className="min-w-0">
          <h1 className="font-cal text-lg md:text-xl tracking-tight truncate">{data.displayDate}</h1>
          <p className="text-xs text-muted-foreground mt-0.5">{data.subtitle}</p>
        </div>

        {/* Human Mode - hidden on mobile */}
        {data.humanMode.length > 0 && (
          <div className="hidden lg:flex items-center gap-6">
            <div className="flex items-center gap-1.5 text-personal">
              <IconMapper name="Brain" className="w-3.5 h-3.5 opacity-80" />
              <span className="text-[0.7rem] font-semibold uppercase tracking-wider">
                Human Mode
              </span>
            </div>
            <div className="flex items-center gap-4 text-muted-foreground text-sm">
              {data.humanMode.map((item, i) => (
                <span key={i} className="flex items-center gap-1.5">
                  <IconMapper name={item.icon} className="w-3.5 h-3.5 opacity-50" />
                  {item.text}
                </span>
              ))}
            </div>
          </div>
        )}

        <div className="flex items-center gap-2 md:gap-4">
          {/* Date Navigation */}
          <DateNav currentDate={data.date} />

          <div className="hidden sm:flex items-center gap-2 px-3 py-1.5 rounded-full bg-secondary border border-border">
            <span className="w-1.5 h-1.5 rounded-full bg-[oklch(0.65_0.2_145)] animate-pulse" />
            <span className="text-xs font-medium text-muted-foreground">
              {data.statusBadge}
            </span>
          </div>
          <div className="hidden sm:flex items-center gap-2 text-muted-foreground font-mono text-sm">
            <Clock className="w-3.5 h-3.5 opacity-50" />
            <span>{time}</span>
          </div>

          {/* Auth actions */}
          {isAuthenticated && (
            <div className="flex items-center gap-1 ml-1 md:ml-2 pl-1 md:pl-2 border-l border-border-subtle">
              <button
                onClick={onEdit}
                className="p-2 rounded-lg text-muted-foreground hover:text-foreground hover:bg-muted transition-colors"
                title="Edit Dashboard"
              >
                <Edit className="w-4 h-4" />
              </button>
              <button
                onClick={logout}
                className="p-2 rounded-lg text-muted-foreground hover:text-personal hover:bg-personal/10 transition-colors"
                title="Logout"
              >
                <LogOut className="w-4 h-4" />
              </button>
            </div>
          )}
        </div>
      </header>

      {/* Main Content */}
      <div className="flex-1 flex flex-col md:flex-row overflow-auto">
        {/* Work Section */}
        <main className="flex-1 p-4 md:p-5 flex flex-col gap-4 min-w-0">
          <div className="text-[0.625rem] font-semibold uppercase tracking-[0.2em] text-muted-foreground">
            Daytime / Primary Work
          </div>

          {/* Hero Task */}
          {data.heroTask && (
            <div className="relative rounded-xl border-2 border-hero/25 bg-gradient-to-br from-hero-glow via-hero-glow/50 to-transparent p-4 md:p-5 shadow-[0_0_40px_-10px] shadow-hero-glow">
              <div className="absolute top-4 md:top-5 right-4 md:right-5">
                <IconMapper
                  name={data.heroTask.icon}
                  className="w-5 h-5 text-hero opacity-50"
                />
              </div>

              <div className="inline-flex items-center gap-2 px-2.5 py-1 rounded-md bg-hero/20 text-hero text-[0.625rem] font-bold uppercase tracking-wider mb-3">
                <span className="w-1.5 h-1.5 rounded-full bg-hero animate-pulse" />
                {data.heroTask.badge}
              </div>

              <h2 className="font-cal text-xl md:text-2xl tracking-tight mb-2 pr-8">
                {data.heroTask.title}
              </h2>
              <p className="text-sm text-muted-foreground leading-relaxed max-w-md mb-4">
                {data.heroTask.subtitle}
              </p>

              <div className="flex flex-col gap-2 text-xs text-muted-foreground">
                {data.heroTask.details.map((detail, i) => (
                  <div key={i} className="flex items-center gap-2.5">
                    <IconMapper
                      name={detail.icon}
                      className="w-3.5 h-3.5 text-hero opacity-60 flex-shrink-0"
                    />
                    <span>{detail.text}</span>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Task Grid */}
          {data.tasks.length > 0 && (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5 gap-3 flex-1">
              {data.tasks.map((task, i) => (
                <TaskCard key={i} {...task} />
              ))}
            </div>
          )}

          {/* Empty state for tasks */}
          {data.tasks.length === 0 && !data.heroTask && (
            <div className="flex-1 flex items-center justify-center">
              <div className="text-center">
                <Plus className="w-8 h-8 text-muted-foreground/30 mx-auto mb-2" />
                <p className="text-sm text-muted-foreground">No tasks for today</p>
              </div>
            </div>
          )}
        </main>

        {/* Evening Section */}
        {data.eveningTasks.length > 0 && (
          <aside className="w-full md:w-[280px] lg:w-[300px] border-t md:border-t-0 md:border-l border-border bg-[oklch(0.15_0.004_260)] p-4 md:p-5 flex flex-col gap-4">
            <div className="text-[0.625rem] font-semibold uppercase tracking-[0.2em] text-evening">
              After Hours
            </div>

            <div className="flex flex-col gap-3 flex-1">
              {data.eveningTasks.map((task, i) => (
                <EveningCard key={i} {...task} />
              ))}
            </div>
          </aside>
        )}
      </div>

      {/* Footer */}
      {data.sessionNotes.length > 0 && (
        <footer className="px-4 md:px-6 py-3 border-t border-border-subtle bg-[oklch(0.14_0.004_260)] overflow-x-auto">
          <div className="flex items-center gap-4 md:gap-6 text-xs text-muted-foreground/60 min-w-max">
            <div className="flex items-center gap-2">
              <FileText className="w-3 h-3 opacity-50 flex-shrink-0" />
              <span className="uppercase tracking-wider text-[0.625rem] font-medium whitespace-nowrap">
                Session Notes
              </span>
            </div>
            <span className="opacity-50">|</span>
            {data.sessionNotes.map((note, i) => (
              <span
                key={i}
                className={`whitespace-nowrap ${
                  note.type === 'warning'
                    ? 'text-personal/60'
                    : note.type === 'code'
                    ? 'font-mono text-[0.65rem]'
                    : note.type === 'arrow'
                    ? 'opacity-30'
                    : ''
                }`}
              >
                {note.text}
              </span>
            ))}
          </div>
        </footer>
      )}
    </div>
  )
}

interface TaskCardProps {
  num: string
  icon: string
  title: string
  desc: string
  tag: string
  backlog?: boolean
}

function TaskCard({ num, icon, title, desc, tag, backlog }: TaskCardProps) {
  return (
    <div
      className={`task-card rounded-lg border p-4 flex flex-col ${
        backlog
          ? 'border-dashed border-border-subtle bg-[oklch(0.16_0.004_260)] opacity-60 hover:opacity-85'
          : 'border-border bg-card'
      }`}
    >
      <div className="flex items-center justify-between mb-3">
        <span className="task-num font-mono text-[0.7rem] text-muted-foreground/50 transition-colors">
          {num}
        </span>
        <span className="text-muted-foreground/40">
          <IconMapper name={icon} className="w-4 h-4" />
        </span>
      </div>
      <h3 className="font-cal text-sm tracking-tight mb-1">{title}</h3>
      <p className="text-xs text-muted-foreground leading-relaxed flex-1">{desc}</p>
      <div className="mt-3 pt-2 border-t border-border-subtle">
        <span className="text-[0.6rem] uppercase tracking-wider text-muted-foreground/50">
          {tag}
        </span>
      </div>
    </div>
  )
}

interface EveningCardProps {
  priority: string
  title: string
  icon: string
  items: { text: string; highlight?: boolean }[]
  secondary?: boolean
}

function EveningCard({ priority, title, icon, items, secondary }: EveningCardProps) {
  return (
    <div
      className={`rounded-lg border p-4 flex flex-col ${
        secondary
          ? 'border-dashed border-energy/20 bg-energy/10 opacity-70'
          : 'border-evening/25 bg-evening-muted'
      }`}
    >
      <div className="flex items-center justify-between mb-3">
        <span
          className={`text-[0.6rem] font-semibold uppercase tracking-wider ${
            secondary ? 'text-energy/70' : 'text-evening'
          }`}
        >
          {priority}
        </span>
        <IconMapper
          name={icon}
          className={`w-4 h-4 opacity-50 ${secondary ? 'text-energy' : 'text-evening'}`}
        />
      </div>
      <h3
        className={`font-cal tracking-tight mb-2 ${
          secondary ? 'text-sm text-foreground/80' : 'text-base'
        }`}
      >
        {title}
      </h3>
      <ul className={`space-y-1.5 text-xs ${secondary ? 'text-muted-foreground/70' : 'text-muted-foreground'}`}>
        {items.map((item, i) => (
          <li
            key={i}
            className={`flex items-start gap-2 ${item.highlight ? 'text-evening font-medium' : ''}`}
          >
            <span
              className={`mt-0.5 flex-shrink-0 ${
                item.highlight
                  ? 'text-evening'
                  : secondary
                  ? 'opacity-50'
                  : 'text-evening/60'
              }`}
            >
              {item.highlight ? '★' : '›'}
            </span>
            <span>{item.text}</span>
          </li>
        ))}
      </ul>
    </div>
  )
}
