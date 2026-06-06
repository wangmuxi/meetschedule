import {
  formatLocalHour,
  getColumnHighlightClass,
  getHourCategory,
  getLocalHourForUtcColumn,
  HOUR_CATEGORY_STYLES,
} from '../utils/timezone'

interface HourCellProps {
  timezone: string
  utcHour: number
  refDate: Date
  isCurrentUtcHour: boolean
  activeColumn: number | null
  selectedColumn: number | null
  onColumnHover: (utcHour: number | null) => void
  onColumnSelect: (utcHour: number) => void
}

export default function HourCell({
  timezone,
  utcHour,
  refDate,
  isCurrentUtcHour,
  activeColumn,
  selectedColumn,
  onColumnHover,
  onColumnSelect,
}: HourCellProps) {
  const localHour = getLocalHourForUtcColumn(timezone, utcHour, refDate)
  const category = getHourCategory(localHour)
  const isActiveColumn = activeColumn === utcHour
  const columnHighlight = getColumnHighlightClass(isActiveColumn, selectedColumn === utcHour)

  return (
    <button
      type="button"
      onMouseEnter={() => onColumnHover(utcHour)}
      onClick={() => onColumnSelect(utcHour)}
      className={[
        'm-0 flex h-10 min-w-10 cursor-pointer appearance-none items-center justify-center border border-slate-700/60 p-0 text-xs font-medium tabular-nums transition-[box-shadow,background-color] duration-150',
        HOUR_CATEGORY_STYLES[category],
        columnHighlight,
        isCurrentUtcHour && !isActiveColumn ? 'ring-1 ring-inset ring-white/40' : '',
      ].join(' ')}
      title={`UTC ${formatLocalHour(utcHour)} → 本地 ${formatLocalHour(localHour)}`}
      aria-pressed={selectedColumn === utcHour}
    >
      {formatLocalHour(localHour)}
    </button>
  )
}
