import { useEffect, useState } from 'react'
import {
  Bug,
  Package,
  AlertTriangle,
  Clock,
  Paintbrush,
  Mail,
  Zap,
  Palette,
  FileText,
  Brain,
  Sandwich,
  ChefHat,
  Cat,
  Scissors,
  RefreshCw,
} from 'lucide-react'

function App() {
  const [time, setTime] = useState('--:-- --')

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
      <header className="flex items-center justify-between px-6 py-3 border-b border-border-subtle">
        <div>
          <h1 className="font-cal text-xl tracking-tight">Wednesday, December 17</h1>
          <p className="text-xs text-muted-foreground mt-0.5">Tomorrow's Work · Priority Order</p>
        </div>

        {/* Human Mode */}
        <div className="flex items-center gap-6">
          <div className="flex items-center gap-1.5 text-personal">
            <Brain className="w-3.5 h-3.5 opacity-80" />
            <span className="text-[0.7rem] font-semibold uppercase tracking-wider">Human Mode</span>
          </div>
          <div className="flex items-center gap-4 text-muted-foreground text-sm">
            <span className="flex items-center gap-1.5">
              <Sandwich className="w-3.5 h-3.5 opacity-50" />
              Make lunch
            </span>
            <span className="flex items-center gap-1.5">
              <ChefHat className="w-3.5 h-3.5 opacity-50" />
              Cook dinner
            </span>
            <span className="flex items-center gap-1.5">
              <Cat className="w-3.5 h-3.5 opacity-50" />
              Ask neighbors about cat
            </span>
            <span className="flex items-center gap-1.5">
              <Scissors className="w-3.5 h-3.5 opacity-50" />
              Book grooming
            </span>
          </div>
        </div>

        <div className="flex items-center gap-4">
          <div className="flex items-center gap-2 px-3 py-1.5 rounded-full bg-secondary border border-border">
            <span className="w-1.5 h-1.5 rounded-full bg-[oklch(0.65_0.2_145)] animate-pulse" />
            <span className="text-xs font-medium text-muted-foreground">Execution Day</span>
          </div>
          <div className="flex items-center gap-2 text-muted-foreground font-mono">
            <Clock className="w-3.5 h-3.5 opacity-50" />
            <span>{time}</span>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <div className="flex-1 flex overflow-hidden">
        {/* Work Section */}
        <main className="flex-1 p-5 flex flex-col gap-4 overflow-hidden">
          <div className="text-[0.625rem] font-semibold uppercase tracking-[0.2em] text-muted-foreground">
            Daytime / Primary Work
          </div>

          {/* Hero Task */}
          <div className="relative rounded-xl border-2 border-hero/25 bg-gradient-to-br from-hero-glow via-hero-glow/50 to-transparent p-5 shadow-[0_0_40px_-10px] shadow-hero-glow">
            <div className="absolute top-5 right-5">
              <Bug className="w-5 h-5 text-hero opacity-50" />
            </div>

            <div className="inline-flex items-center gap-2 px-2.5 py-1 rounded-md bg-hero/20 text-hero text-[0.625rem] font-bold uppercase tracking-wider mb-3">
              <span className="w-1.5 h-1.5 rounded-full bg-hero animate-pulse" />
              Priority 1 — Critical
            </div>

            <h2 className="font-cal text-2xl tracking-tight mb-2">RDH Bugs</h2>
            <p className="text-sm text-muted-foreground leading-relaxed max-w-md mb-4">
              Work through the bugs in Red Door Homes CRM/project. High priority — may be blocking client.
            </p>

            <div className="flex flex-col gap-2 text-xs text-muted-foreground">
              <div className="flex items-center gap-2.5">
                <Package className="w-3.5 h-3.5 text-hero opacity-60" />
                <span>Red Door Homes CRM/project bugs</span>
              </div>
              <div className="flex items-center gap-2.5">
                <AlertTriangle className="w-3.5 h-3.5 text-hero opacity-60" />
                <span>High priority — may be blocking client</span>
              </div>
              <div className="flex items-center gap-2.5">
                <Clock className="w-3.5 h-3.5 text-hero opacity-60" />
                <span>Time TBD based on bug complexity</span>
              </div>
            </div>
          </div>

          {/* Task Grid */}
          <div className="grid grid-cols-5 gap-3 flex-1">
            <TaskCard
              num="02"
              icon={<Paintbrush className="w-4 h-4" />}
              title="SHS Page Polish"
              desc="Design is good, build needs refinement. Make it feel right, not just functional."
              tag="High Priority"
            />
            <TaskCard
              num="03"
              icon={<Mail className="w-4 h-4" />}
              title="Email + GC.io Sort"
              desc="Configure goodcraft.io email. Sort & organize existing emails."
              tag="Quick Win"
            />
            <TaskCard
              num="04"
              icon={<Zap className="w-4 h-4" />}
              title="GC.io Wins"
              desc="Quick improvements identified. Build momentum for the day."
              tag="Momentum"
            />
            <TaskCard
              num="05"
              icon={<Palette className="w-4 h-4" />}
              title="Dovetail App"
              desc="New features up and running. Explore what's new, lower time pressure."
              tag="Explore"
            />
            <TaskCard
              num="06"
              icon={<FileText className="w-4 h-4" />}
              title="LinkedIn Scan Posts"
              desc="SUP-313/314: Create 12-15 post variations. Too much on the plate today."
              tag="Backlog"
              backlog
            />
          </div>
        </main>

        {/* Evening Section */}
        <aside className="w-[300px] border-l border-border bg-[oklch(0.15_0.004_260)] p-5 flex flex-col gap-4">
          <div className="text-[0.625rem] font-semibold uppercase tracking-[0.2em] text-evening">
            After Hours
          </div>

          <div className="flex flex-col gap-3 flex-1">
            {/* Recipe Box */}
            <div className="rounded-lg border border-evening/25 bg-evening-muted p-4 flex-1 flex flex-col">
              <div className="flex items-center justify-between mb-3">
                <span className="text-[0.6rem] font-semibold uppercase tracking-wider text-evening">
                  Priority 1
                </span>
                <Package className="w-4 h-4 text-evening opacity-50" />
              </div>
              <h3 className="font-cal text-base tracking-tight mb-2">Recipe Box</h3>
              <ul className="space-y-1.5 text-xs text-muted-foreground">
                <li className="flex items-start gap-2">
                  <span className="text-evening/60 mt-0.5">›</span>
                  Building GoodCraft around Recipe Box
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-evening/60 mt-0.5">›</span>
                  Import/recognition feature
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-evening/60 mt-0.5">›</span>
                  Load 25-50 recipes from URLs/Docs
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-evening/60 mt-0.5">›</span>
                  Ship basic app functionality
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-evening mt-0.5">★</span>
                  <span className="text-evening font-medium">Foundation for GoodCraft strategy</span>
                </li>
              </ul>
            </div>

            {/* Scan Posts */}
            <div className="rounded-lg border border-dashed border-energy/20 bg-energy/10 p-4 flex-1 flex flex-col opacity-70">
              <div className="flex items-center justify-between mb-3">
                <span className="text-[0.6rem] font-medium uppercase tracking-wider text-energy/70">
                  If Energy Allows
                </span>
                <RefreshCw className="w-4 h-4 text-energy opacity-40" />
              </div>
              <h3 className="font-cal text-sm tracking-tight text-foreground/80 mb-2">Scan Posts</h3>
              <ul className="space-y-1.5 text-xs text-muted-foreground/70">
                <li className="flex items-start gap-2">
                  <span className="opacity-50 mt-0.5">›</span>
                  LinkedIn posts for Scan promotion
                </li>
                <li className="flex items-start gap-2">
                  <span className="opacity-50 mt-0.5">›</span>
                  Lower priority than Recipe Box
                </li>
                <li className="flex items-start gap-2">
                  <span className="opacity-50 mt-0.5">›</span>
                  Only if focus remains after main day
                </li>
              </ul>
            </div>
          </div>
        </aside>
      </div>

      {/* Footer */}
      <footer className="px-6 py-3 border-t border-border-subtle bg-[oklch(0.14_0.004_260)]">
        <div className="flex items-center gap-6 text-xs text-muted-foreground/60">
          <div className="flex items-center gap-2">
            <FileText className="w-3 h-3 opacity-50" />
            <span className="uppercase tracking-wider text-[0.625rem] font-medium">Session Notes</span>
          </div>
          <span className="opacity-50">|</span>
          <span>Main day is packed but doable</span>
          <span className="opacity-30">→</span>
          <span className="font-mono text-[0.65rem]">RDH → SHS → Email → GC.io → Dovetail</span>
          <span className="opacity-50">|</span>
          <span>LinkedIn is backlog this week</span>
          <span className="opacity-50">|</span>
          <span className="text-personal/60">Sleep discipline is the real blocker</span>
        </div>
      </footer>
    </div>
  )
}

interface TaskCardProps {
  num: string
  icon: React.ReactNode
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
        <span className="text-muted-foreground/40">{icon}</span>
      </div>
      <h3 className="font-cal text-sm tracking-tight mb-1">{title}</h3>
      <p className="text-xs text-muted-foreground leading-relaxed flex-1">{desc}</p>
      <div className="mt-3 pt-2 border-t border-border-subtle">
        <span className="text-[0.6rem] uppercase tracking-wider text-muted-foreground/50">{tag}</span>
      </div>
    </div>
  )
}

export default App
