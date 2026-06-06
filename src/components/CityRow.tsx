import type { City } from '../data/cities'
import { formatUtcOffset } from '../utils/timezone'
import HourCell from './HourCell'

interface CityRowProps {
  city: City
  refDate: Date
  currentUtcHour: number
  activeColumn: number | null
  selectedColumn: number | null
  isHovered: boolean
  onColumnHover: (utcHour: number | null) => void
  onColumnSelect: (utcHour: number) => void
  onCityHover: (cityId: string | null) => void
  onRemove: (cityId: string) => void
  canRemove: boolean
}

const UTC_HOURS = Array.from({ length: 24 }, (_, index) => index)

export default function CityRow({
  city,
  refDate,
  currentUtcHour,
  activeColumn,
  selectedColumn,
  isHovered,
  onColumnHover,
  onColumnSelect,
  onCityHover,
  onRemove,
  canRemove,
}: CityRowProps) {
  return (
    <div
      className={[
        'flex border-b border-slate-800 transition-colors',
        isHovered ? 'bg-slate-900/80' : '',
      ].join(' ')}
      onMouseEnter={() => onCityHover(city.id)}
      onMouseLeave={() => onCityHover(null)}
    >
      <div
        className={[
          'sticky left-0 z-10 flex w-44 shrink-0 items-center gap-2 border-r border-slate-800 px-3 py-2 transition-colors',
          isHovered ? 'bg-slate-900' : 'bg-slate-950',
        ].join(' ')}
      >
        <button
          type="button"
          onClick={() => onRemove(city.id)}
          disabled={!canRemove}
          className="flex h-5 w-5 shrink-0 items-center justify-center rounded text-slate-500 transition hover:bg-slate-800 hover:text-slate-200 disabled:cursor-not-allowed disabled:opacity-30"
          aria-label={`移除 ${city.nameZh}`}
        >
          ×
        </button>
        <div className="min-w-0">
          <div className="truncate text-sm font-medium text-slate-100">
            {city.nameZh}
            <span className="ml-1 text-xs font-normal text-slate-500">
              {city.nameEn}
            </span>
          </div>
          <div className="text-xs text-slate-500">
            {formatUtcOffset(city.timezone, refDate)}
          </div>
        </div>
      </div>

      <div className="flex min-w-0 flex-1">
        {UTC_HOURS.map((utcHour) => (
          <HourCell
            key={utcHour}
            timezone={city.timezone}
            utcHour={utcHour}
            refDate={refDate}
            isCurrentUtcHour={utcHour === currentUtcHour}
            activeColumn={activeColumn}
            selectedColumn={selectedColumn}
            onColumnHover={onColumnHover}
            onColumnSelect={onColumnSelect}
          />
        ))}
      </div>
    </div>
  )
}
