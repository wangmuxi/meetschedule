import type { City } from '../data/cities'
import { getCityMapLabel } from '../data/cities'
import { WORLD_MAP_DOTS } from '../data/worldMapDots'
import { latLngToXY, MAP_GEO_BOUNDS, MAP_HEIGHT, MAP_WIDTH } from '../utils/geo'

interface WorldMapProps {
  cities: City[]
  hoveredCityId: string | null
}

const GRID_LINES = {
  lat: [-60, -30, 0, 30, 60],
  lng: [-120, -60, 0, 60, 120],
}

const MONO_FONT =
  'ui-monospace, SFMono-Regular, Menlo, Monaco, Consolas, "Liberation Mono", monospace'

export default function WorldMap({ cities, hoveredCityId }: WorldMapProps) {
  return (
    <div className="relative overflow-hidden rounded-lg border border-slate-800 bg-slate-950">
      <div className="pointer-events-none absolute inset-0 bg-[linear-gradient(rgba(15,23,42,0)_50%,rgba(15,23,42,0.25)_50%)] bg-[length:100%_4px] opacity-30" />
      <div className="pointer-events-none absolute left-3 top-3 h-4 w-4 border-l border-t border-slate-600/60" />
      <div className="pointer-events-none absolute right-3 top-3 h-4 w-4 border-r border-t border-slate-600/60" />
      <div className="pointer-events-none absolute bottom-3 left-3 h-4 w-4 border-b border-l border-slate-600/60" />
      <div className="pointer-events-none absolute bottom-3 right-3 h-4 w-4 border-b border-r border-slate-600/60" />

      <svg
        viewBox={`0 0 ${MAP_WIDTH} ${MAP_HEIGHT}`}
        className="block h-auto w-full"
        aria-hidden="true"
      >
        <rect width={MAP_WIDTH} height={MAP_HEIGHT} fill="#020617" />

        {GRID_LINES.lat.map((lat) => {
          const { y } = latLngToXY(lat, 0)
          return (
            <line
              key={`lat-${lat}`}
              x1={0}
              y1={y}
              x2={MAP_WIDTH}
              y2={y}
              stroke="#1e293b"
              strokeWidth={0.5}
              strokeDasharray="4 6"
              opacity={0.6}
            />
          )
        })}

        {GRID_LINES.lng.map((lng) => {
          const { x } = latLngToXY(0, lng)
          return (
            <line
              key={`lng-${lng}`}
              x1={x}
              y1={0}
              x2={x}
              y2={MAP_HEIGHT}
              stroke="#1e293b"
              strokeWidth={0.5}
              strokeDasharray="4 6"
              opacity={0.6}
            />
          )
        })}

        <g className="land-dots">
          {WORLD_MAP_DOTS.map(([, , x, y], index) => (
            <circle
              key={index}
              cx={x}
              cy={y}
              r={1.15}
              fill="#64748b"
              opacity={0.75}
            />
          ))}
        </g>

        {cities.map((city) => {
          const { x, y } = latLngToXY(city.lat, city.lng)
          const isHovered = hoveredCityId === city.id
          const label = getCityMapLabel(city)

          return (
            <g key={city.id}>
              {!isHovered && (
                <>
                  <circle
                    cx={x}
                    cy={y}
                    r={8}
                    className="map-marker-pulse"
                    fill="none"
                    stroke="#22c55e"
                    strokeWidth={1}
                  />
                  <circle
                    cx={x}
                    cy={y}
                    r={3}
                    className="map-marker-core"
                    fill="#22c55e"
                  />
                </>
              )}
              {isHovered && (
                <>
                  <circle cx={x} cy={y} r={10} fill="#3b82f6" opacity={0.25} />
                  <circle
                    cx={x}
                    cy={y}
                    r={5}
                    fill="#60a5fa"
                    stroke="#93c5fd"
                    strokeWidth={1.5}
                  />
                </>
              )}
              <text
                x={x + 6}
                y={y - 5}
                fill={isHovered ? '#e0f2fe' : 'rgba(148, 163, 184, 0.6)'}
                fontSize={10}
                fontFamily={MONO_FONT}
                letterSpacing="0.12em"
                style={{ transition: 'fill 150ms ease' }}
              >
                {label}
              </text>
            </g>
          )
        })}
      </svg>

      <div className="pointer-events-none absolute bottom-2 right-3 font-mono text-[10px] text-slate-600">
        {MAP_GEO_BOUNDS.minLng}°–{MAP_GEO_BOUNDS.maxLng}° · {MAP_GEO_BOUNDS.minLat}°–
        {MAP_GEO_BOUNDS.maxLat}°
      </div>
    </div>
  )
}
