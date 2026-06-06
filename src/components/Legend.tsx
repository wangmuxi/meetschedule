import { HOUR_CATEGORY_STYLES } from '../utils/timezone'

const LEGEND_ITEMS = [
  { label: '工作时间 (9–17)', category: 'work' as const },
  { label: '清晨 / 傍晚 (7–8, 18–20)', category: 'marginal' as const },
  { label: '深夜 (21–6)', category: 'night' as const },
]

export default function Legend() {
  return (
    <div className="flex flex-wrap items-center gap-4 text-sm text-slate-300">
      {LEGEND_ITEMS.map((item) => (
        <div key={item.category} className="flex items-center gap-2">
          <span
            className={[
              'inline-block h-4 w-8 rounded-sm border border-slate-700/60',
              HOUR_CATEGORY_STYLES[item.category],
            ].join(' ')}
          />
          <span>{item.label}</span>
        </div>
      ))}
    </div>
  )
}
