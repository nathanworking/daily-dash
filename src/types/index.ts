// Types for the Daily Dash application

export interface HumanModeItem {
  icon: string
  text: string
}

export interface HeroTask {
  badge: string
  title: string
  subtitle: string
  details: {
    icon: string
    text: string
  }[]
  icon: string
}

export interface Task {
  num: string
  icon: string
  title: string
  desc: string
  tag: string
  backlog?: boolean
}

export interface EveningTask {
  priority: string
  title: string
  icon: string
  items: {
    text: string
    highlight?: boolean
  }[]
  secondary?: boolean
}

export interface SessionNote {
  text: string
  type?: 'normal' | 'arrow' | 'code' | 'warning' | 'divider'
}

export interface DashboardData {
  date: string // YYYY-MM-DD format
  displayDate: string // e.g., "Wednesday, December 17"
  subtitle: string // e.g., "Tomorrow's Work · Priority Order"
  statusBadge: string // e.g., "Execution Day"
  humanMode: HumanModeItem[]
  heroTask: HeroTask | null
  tasks: Task[]
  eveningTasks: EveningTask[]
  sessionNotes: SessionNote[]
  rawMarkdown: string // Store original markdown for editing
  createdAt: string
  updatedAt: string
}

export interface AuthState {
  isAuthenticated: boolean
  login: (password: string) => boolean
  logout: () => void
}
