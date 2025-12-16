// Markdown parser for Daily Dash format
import type { DashboardData, EveningTask, SessionNote } from '../types'
import { format, parse } from 'date-fns'

// Map of text to icon names for common items
const ICON_MAP: Record<string, string> = {
  // Work icons
  bug: 'Bug',
  bugs: 'Bug',
  fix: 'Bug',
  code: 'Code',
  design: 'Paintbrush',
  polish: 'Paintbrush',
  email: 'Mail',
  sort: 'Mail',
  quick: 'Zap',
  win: 'Zap',
  momentum: 'Zap',
  explore: 'Palette',
  app: 'Palette',
  linkedin: 'FileText',
  post: 'FileText',
  content: 'FileText',
  recipe: 'Package',
  build: 'Package',
  project: 'Package',
  review: 'RefreshCw',
  refresh: 'RefreshCw',
  scan: 'RefreshCw',
  call: 'Phone',
  meeting: 'Users',
  team: 'Users',
  docs: 'BookOpen',
  write: 'Pen',
  test: 'TestTube',
  deploy: 'Rocket',
  ship: 'Rocket',
  database: 'Database',
  api: 'Plug',
  security: 'Shield',
  settings: 'Settings',
  config: 'Settings',
  // Human mode icons
  lunch: 'Sandwich',
  food: 'Sandwich',
  dinner: 'ChefHat',
  cook: 'ChefHat',
  cat: 'Cat',
  dog: 'Dog',
  pet: 'PawPrint',
  groom: 'Scissors',
  haircut: 'Scissors',
  exercise: 'Dumbbell',
  gym: 'Dumbbell',
  walk: 'Footprints',
  run: 'Timer',
  sleep: 'Moon',
  rest: 'Coffee',
  break: 'Coffee',
  water: 'Droplet',
  medicine: 'Pill',
  doctor: 'Stethoscope',
  shop: 'ShoppingCart',
  grocery: 'ShoppingCart',
  clean: 'Sparkles',
  laundry: 'Shirt',
  brain: 'Brain',
}

function guessIcon(text: string): string {
  const lower = text.toLowerCase()
  for (const [keyword, icon] of Object.entries(ICON_MAP)) {
    if (lower.includes(keyword)) {
      return icon
    }
  }
  return 'Circle'
}

function parseDate(dateStr: string): { date: string; displayDate: string } {
  // Try to parse various date formats
  const formats = [
    'EEEE, MMMM d', // Wednesday, December 17
    'MMMM d, yyyy', // December 17, 2024
    'yyyy-MM-dd', // 2024-12-17
    'MM/dd/yyyy', // 12/17/2024
    'd MMMM yyyy', // 17 December 2024
  ]

  const now = new Date()

  for (const fmt of formats) {
    try {
      const parsed = parse(dateStr.trim(), fmt, now)
      if (!isNaN(parsed.getTime())) {
        return {
          date: format(parsed, 'yyyy-MM-dd'),
          displayDate: format(parsed, 'EEEE, MMMM d'),
        }
      }
    } catch {
      // Try next format
    }
  }

  // Default to today
  return {
    date: format(now, 'yyyy-MM-dd'),
    displayDate: format(now, 'EEEE, MMMM d'),
  }
}

export function parseMarkdown(markdown: string): DashboardData {
  const lines = markdown.split('\n')
  const now = new Date().toISOString()

  // Default structure
  const dashboard: DashboardData = {
    date: format(new Date(), 'yyyy-MM-dd'),
    displayDate: format(new Date(), 'EEEE, MMMM d'),
    subtitle: "Today's Work",
    statusBadge: 'Daily Dash',
    humanMode: [],
    heroTask: null,
    tasks: [],
    eveningTasks: [],
    sessionNotes: [],
    rawMarkdown: markdown,
    createdAt: now,
    updatedAt: now,
  }

  let currentSection = ''
  let currentEveningTask: Partial<EveningTask> | null = null
  let taskCounter = 2 // Hero is 01

  for (let i = 0; i < lines.length; i++) {
    const line = lines[i].trim()

    // Skip empty lines
    if (!line) continue

    // Parse main title (# Date)
    if (line.startsWith('# ')) {
      const dateText = line.slice(2).trim()
      const { date, displayDate } = parseDate(dateText)
      dashboard.date = date
      dashboard.displayDate = displayDate
      continue
    }

    // Parse section headers (## Section)
    if (line.startsWith('## ')) {
      const section = line.slice(3).trim().toLowerCase()
      currentSection = section

      // Save previous evening task if exists
      if (currentEveningTask && currentEveningTask.title) {
        dashboard.eveningTasks.push(currentEveningTask as EveningTask)
        currentEveningTask = null
      }
      continue
    }

    // Parse subsection (### Subsection)
    if (line.startsWith('### ')) {
      const subsection = line.slice(4).trim()

      if (currentSection.includes('hero') || currentSection.includes('priority 1') || currentSection.includes('critical')) {
        // Hero task title
        if (!dashboard.heroTask) {
          dashboard.heroTask = {
            badge: 'Priority 1 — Critical',
            title: subsection,
            subtitle: '',
            details: [],
            icon: guessIcon(subsection),
          }
        }
      } else if (currentSection.includes('evening') || currentSection.includes('after hours') || currentSection.includes('night')) {
        // Save previous evening task
        if (currentEveningTask && currentEveningTask.title) {
          dashboard.eveningTasks.push(currentEveningTask as EveningTask)
        }

        const isSecondary = currentSection.includes('if energy') || currentSection.includes('optional')
        currentEveningTask = {
          priority: isSecondary ? 'If Energy Allows' : `Priority ${dashboard.eveningTasks.length + 1}`,
          title: subsection,
          icon: guessIcon(subsection),
          items: [],
          secondary: isSecondary,
        }
      } else if (currentSection.includes('task') || currentSection.includes('work') || currentSection.includes('daytime')) {
        // Regular task
        const isBacklog = line.toLowerCase().includes('backlog') || line.toLowerCase().includes('later')
        dashboard.tasks.push({
          num: String(taskCounter).padStart(2, '0'),
          icon: guessIcon(subsection),
          title: subsection,
          desc: '',
          tag: isBacklog ? 'Backlog' : 'Task',
          backlog: isBacklog,
        })
        taskCounter++
      }
      continue
    }

    // Parse metadata (key: value)
    if (line.includes(':') && !line.startsWith('-') && !line.startsWith('*')) {
      const colonIndex = line.indexOf(':')
      const key = line.slice(0, colonIndex).trim().toLowerCase()
      const value = line.slice(colonIndex + 1).trim()

      if (key === 'subtitle' || key === 'sub') {
        dashboard.subtitle = value
      } else if (key === 'status' || key === 'badge') {
        dashboard.statusBadge = value
      } else if (key === 'tag' && dashboard.tasks.length > 0) {
        dashboard.tasks[dashboard.tasks.length - 1].tag = value
      } else if (key === 'priority' && dashboard.heroTask) {
        dashboard.heroTask.badge = value
      }
      continue
    }

    // Parse list items
    if (line.startsWith('- ') || line.startsWith('* ')) {
      const text = line.slice(2).trim()

      if (currentSection.includes('human') || currentSection.includes('personal')) {
        dashboard.humanMode.push({
          icon: guessIcon(text),
          text: text,
        })
      } else if (currentSection.includes('hero') || currentSection.includes('priority 1')) {
        if (dashboard.heroTask) {
          // First item is subtitle, rest are details
          if (!dashboard.heroTask.subtitle) {
            dashboard.heroTask.subtitle = text
          } else {
            dashboard.heroTask.details.push({
              icon: guessIcon(text),
              text: text,
            })
          }
        }
      } else if (currentSection.includes('evening') || currentSection.includes('after hours')) {
        if (currentEveningTask) {
          const isHighlight = text.startsWith('**') || text.startsWith('★') || text.includes('*')
          const cleanText = text.replace(/\*\*/g, '').replace(/\*/g, '').replace('★', '').trim()
          currentEveningTask.items = currentEveningTask.items || []
          currentEveningTask.items.push({
            text: cleanText,
            highlight: isHighlight,
          })
        }
      } else if (currentSection.includes('note') || currentSection.includes('session')) {
        const isWarning = text.toLowerCase().includes('warn') || text.toLowerCase().includes('block') || text.toLowerCase().includes('!') || text.toLowerCase().includes('careful')
        const isArrow = text.includes('→') || text.includes('->')
        const isCode = text.includes('→') && text.split('→').length > 2

        let type: SessionNote['type'] = 'normal'
        if (isCode) type = 'code'
        else if (isWarning) type = 'warning'
        else if (isArrow) type = 'arrow'

        dashboard.sessionNotes.push({
          text: text.replace('->', '→'),
          type,
        })
      } else if (currentSection.includes('task') || currentSection.includes('work')) {
        // Description for last task
        if (dashboard.tasks.length > 0) {
          const lastTask = dashboard.tasks[dashboard.tasks.length - 1]
          if (lastTask.desc) {
            lastTask.desc += ' ' + text
          } else {
            lastTask.desc = text
          }
        }
      }
      continue
    }

    // Plain text as description for current context
    if (line && !line.startsWith('#')) {
      if (currentSection.includes('hero') && dashboard.heroTask && !dashboard.heroTask.subtitle) {
        dashboard.heroTask.subtitle = line
      } else if (dashboard.tasks.length > 0) {
        const lastTask = dashboard.tasks[dashboard.tasks.length - 1]
        if (!lastTask.desc) {
          lastTask.desc = line
        }
      }
    }
  }

  // Save any remaining evening task
  if (currentEveningTask && currentEveningTask.title) {
    dashboard.eveningTasks.push(currentEveningTask as EveningTask)
  }

  return dashboard
}

// Generate sample markdown template
export function generateSampleMarkdown(date: Date = new Date()): string {
  const displayDate = format(date, 'EEEE, MMMM d')

  return `# ${displayDate}

Subtitle: Today's Work · Priority Order
Status: Execution Day

## Human Mode
- Make lunch
- Cook dinner
- Exercise

## Hero Task
### Main Focus Task
- Description of what this task involves
- Detail about priority or deadline
- Additional context

Priority: Priority 1 — Critical

## Tasks

### Task Name
- Description of the task
Tag: Quick Win

### Another Task
- Another description here
Tag: High Priority

### Backlog Item
- Something for later
Tag: Backlog

## Evening / After Hours

### Evening Project
- First item to work on
- Second item
- **Highlight important item**

### If Energy Allows
- Optional task
- Lower priority

## Session Notes
- Main note about the day
- First → Second → Third
- Important warning about blockers!
`
}
