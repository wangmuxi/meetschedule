import { getColumnHighlightClass } from '../utils/timezone'

const UTC_HOURS = Array.from({ length: 24 }, (_, index) => index)

interface GridHeaderProps {
  currentUtcHour: number
  activeColumn: number | null
  selectedColumn: number | null
  onColumnHover: (utcHour: number | null) => void
  onColumnSelect: (utcHour: number) => void
}

export default function GridHeader({
  currentUtcHour,
  activeColumn,
  selectedColumn,
  onColumnHover,
  onColumnSelect,
}: GridHeaderProps) {
  return (
    <div className="flex border-b border-slate-700">
      <div className="sticky left-0 z-10 w-44 shrink-0 border-r border-slate-800 bg-slate-950 px-3 py-2 text-xs font-semibold uppercase tracking-wider text-slate-400">
        UTC
      </div>
      <div className="flex min-w-0 flex-1">
        {UTC_HOURS.map((hour) => {
          const isActiveColumn = activeColumn === hour
          const columnHighlight = getColumnHighlightClass(
            isActiveColumn,
            selectedColumn === hour,
          )

          return (
            <button
              key={hour}
              type="button"
              onMouseEnter={() => onColumnHover(hour)}
              onClick={() => onColumnSelect(hour)}
              className={[
                'm-0 flex h-8 min-w-10 cursor-pointer appearance-none items-center justify-center border border-slate-800 p-0 text-xs font-medium tabular-nums transition-[box-shadow,background-color] duration-150',
                isActiveColumn ? 'bg-slate-800 text-white' : 'bg-slate-900 text-slate-400',
                columnHighlight,
                hour === currentUtcHour && !isActiveColumn
                  ? 'ring-1 ring-inset ring-white/50 text-white'
                  : '',
              ].join(' ')}
              aria-pressed={selectedColumn === hour}
            >
              {String(hour).padStart(2, '0')}
            </button>
          )
        })}
      </div>
    </div>
  )
}
