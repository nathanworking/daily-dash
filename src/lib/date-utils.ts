// Date utility functions
import { format, parse, isValid, startOfDay } from 'date-fns'

export function getTodayDate(): string {
  return format(new Date(), 'yyyy-MM-dd')
}

export function formatDisplayDate(dateStr: string): string {
  const date = parse(dateStr, 'yyyy-MM-dd', new Date())
  if (!isValid(date)) return dateStr
  return format(date, 'EEEE, MMMM d')
}

export function isValidDateString(dateStr: string): boolean {
  const date = parse(dateStr, 'yyyy-MM-dd', new Date())
  return isValid(date)
}

export function parseDateParam(param: string): string | null {
  // Handle 'today' special case
  if (param === 'today') {
    return getTodayDate()
  }

  // Try YYYY-MM-DD format
  if (/^\d{4}-\d{2}-\d{2}$/.test(param)) {
    const date = parse(param, 'yyyy-MM-dd', new Date())
    if (isValid(date)) {
      return format(date, 'yyyy-MM-dd')
    }
  }

  // Try other formats
  const formats = [
    'yyyy-MM-dd',
    'MM-dd-yyyy',
    'dd-MM-yyyy',
    'yyyyMMdd',
  ]

  for (const fmt of formats) {
    try {
      const date = parse(param, fmt, new Date())
      if (isValid(date)) {
        return format(date, 'yyyy-MM-dd')
      }
    } catch {
      // Continue trying
    }
  }

  return null
}

export function getAdjacentDates(dateStr: string): { prev: string; next: string } {
  const date = parse(dateStr, 'yyyy-MM-dd', new Date())
  const prevDate = new Date(date)
  prevDate.setDate(prevDate.getDate() - 1)
  const nextDate = new Date(date)
  nextDate.setDate(nextDate.getDate() + 1)

  return {
    prev: format(prevDate, 'yyyy-MM-dd'),
    next: format(nextDate, 'yyyy-MM-dd'),
  }
}

export function isToday(dateStr: string): boolean {
  const today = startOfDay(new Date())
  const date = startOfDay(parse(dateStr, 'yyyy-MM-dd', new Date()))
  return today.getTime() === date.getTime()
}
