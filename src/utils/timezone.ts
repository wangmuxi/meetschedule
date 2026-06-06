export type HourCategory = 'work' | 'marginal' | 'night'

const WORK_START = 9
const WORK_END = 18
const MARGINAL_MORNING_START = 7
const MARGINAL_MORNING_END = 9
const MARGINAL_EVENING_START = 18
const MARGINAL_EVENING_END = 21

export function getLocalHourForUtcColumn(
  timezone: string,
  utcHour: number,
  refDate: Date,
): number {
  const date = new Date(
    Date.UTC(
      refDate.getUTCFullYear(),
      refDate.getUTCMonth(),
      refDate.getUTCDate(),
      utcHour,
      0,
      0,
    ),
  )

  const formatter = new Intl.DateTimeFormat('en-US', {
    timeZone: timezone,
    hour: 'numeric',
    hour12: false,
  })

  const hour = Number(formatter.format(date))
  return hour === 24 ? 0 : hour
}

export function getHourCategory(localHour: number): HourCategory {
  if (localHour >= WORK_START && localHour < WORK_END) {
    return 'work'
  }

  if (
    (localHour >= MARGINAL_MORNING_START && localHour < MARGINAL_MORNING_END) ||
    (localHour >= MARGINAL_EVENING_START && localHour < MARGINAL_EVENING_END)
  ) {
    return 'marginal'
  }

  return 'night'
}

export function formatUtcOffset(timezone: string, refDate: Date): string {
  const formatter = new Intl.DateTimeFormat('en-US', {
    timeZone: timezone,
    timeZoneName: 'longOffset',
  })

  const parts = formatter.formatToParts(refDate)
  const offset = parts.find((part) => part.type === 'timeZoneName')?.value

  if (!offset) {
    return 'UTC'
  }

  return offset.replace('GMT', 'UTC')
}

export function formatUtcClock(refDate: Date): string {
  const hours = String(refDate.getUTCHours()).padStart(2, '0')
  const minutes = String(refDate.getUTCMinutes()).padStart(2, '0')
  const seconds = String(refDate.getUTCSeconds()).padStart(2, '0')
  return `UTC ${hours}:${minutes}:${seconds}`
}

export function formatLocalHour(hour: number): string {
  return String(hour).padStart(2, '0')
}

export const HOUR_CATEGORY_STYLES: Record<HourCategory, string> = {
  work: 'bg-blue-500/80 text-white',
  marginal: 'bg-amber-400/70 text-slate-900',
  night: 'bg-slate-800 text-slate-400',
}

export function getColumnHighlightClass(
  isActiveColumn: boolean,
  isPinned: boolean,
): string {
  if (!isActiveColumn) {
    return ''
  }

  if (isPinned) {
    return 'relative z-[1] bg-white/15 ring-2 ring-inset ring-cyan-400 shadow-[inset_0_0_12px_rgba(34,211,238,0.15)]'
  }

  return 'relative z-[1] bg-white/10 ring-2 ring-inset ring-cyan-300/70 shadow-[inset_0_0_8px_rgba(34,211,238,0.1)]'
}
