import { useState } from 'react'
import type { City } from '../data/cities'
import { getDefaultCities } from '../data/cities'
import CityRow from './CityRow'
import CitySelector from './CitySelector'
import GridHeader from './GridHeader'
import Legend from './Legend'
import WorldMap from './WorldMap'
import { useCurrentUtc } from './useCurrentUtc'
import { formatLocalHour, formatUtcClock } from '../utils/timezone'

export default function TimezoneGrid() {
  const now = useCurrentUtc()
  const [selectedCities, setSelectedCities] = useState<City[]>(getDefaultCities)
  const [hoveredColumn, setHoveredColumn] = useState<number | null>(null)
  const [selectedColumn, setSelectedColumn] = useState<number | null>(null)
  const [hoveredCityId, setHoveredCityId] = useState<string | null>(null)

  const currentUtcHour = now.getUTCHours()
  const activeColumn = hoveredColumn ?? selectedColumn

  function handleAdd(city: City) {
    setSelectedCities((current) => [...current, city])
  }

  function handleRemove(cityId: string) {
    setSelectedCities((current) => current.filter((city) => city.id !== cityId))
  }

  function handleColumnHover(utcHour: number | null) {
    setHoveredColumn(utcHour)
  }

  function handleColumnSelect(utcHour: number) {
    setSelectedColumn((current) => (current === utcHour ? null : utcHour))
  }

  function handleGridMouseLeave() {
    setHoveredColumn(null)
  }

  function handleCityHover(cityId: string | null) {
    setHoveredCityId(cityId)
  }

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <CitySelector selectedCities={selectedCities} onAdd={handleAdd} />
        <div className="flex flex-col items-end gap-1 font-mono text-sm text-slate-300">
          <span>{formatUtcClock(now)}</span>
          {selectedColumn !== null && (
            <span className="text-xs text-cyan-400/80">
              已选中 UTC {formatLocalHour(selectedColumn)}
            </span>
          )}
        </div>
      </div>

      <div
        className="overflow-x-auto rounded-lg border border-slate-800 bg-slate-950"
        onMouseLeave={handleGridMouseLeave}
      >
        <GridHeader
          currentUtcHour={currentUtcHour}
          activeColumn={activeColumn}
          selectedColumn={selectedColumn}
          onColumnHover={handleColumnHover}
          onColumnSelect={handleColumnSelect}
        />
        {selectedCities.map((city) => (
          <CityRow
            key={city.id}
            city={city}
            refDate={now}
            currentUtcHour={currentUtcHour}
            activeColumn={activeColumn}
            selectedColumn={selectedColumn}
            isHovered={hoveredCityId === city.id}
            onColumnHover={handleColumnHover}
            onColumnSelect={handleColumnSelect}
            onCityHover={handleCityHover}
            onRemove={handleRemove}
            canRemove={selectedCities.length > 1}
          />
        ))}
      </div>

      <Legend />

      <WorldMap cities={selectedCities} hoveredCityId={hoveredCityId} />
    </div>
  )
}
