import { useState } from 'react'
import type { City } from '../data/cities'
import { CITIES, MAX_CITIES } from '../data/cities'

interface CitySelectorProps {
  selectedCities: City[]
  onAdd: (city: City) => void
}

export default function CitySelector({ selectedCities, onAdd }: CitySelectorProps) {
  const [selectedId, setSelectedId] = useState('')

  const availableCities = CITIES.filter(
    (city) => !selectedCities.some((selected) => selected.id === city.id),
  )

  const isFull = selectedCities.length >= MAX_CITIES

  function handleAdd() {
    const city = CITIES.find((item) => item.id === selectedId)
    if (!city || isFull) {
      return
    }

    onAdd(city)
    setSelectedId('')
  }

  return (
    <div className="flex flex-wrap items-center gap-3">
      <span className="text-sm text-slate-400">
        添加城市 ({selectedCities.length} / {MAX_CITIES})
      </span>
      <select
        value={selectedId}
        onChange={(event) => setSelectedId(event.target.value)}
        disabled={isFull || availableCities.length === 0}
        className="rounded-md border border-slate-700 bg-slate-900 px-3 py-2 text-sm text-slate-100 outline-none focus:border-blue-500 disabled:cursor-not-allowed disabled:opacity-50"
      >
        <option value="">选择城市</option>
        {availableCities.map((city) => (
          <option key={city.id} value={city.id}>
            {city.nameZh} ({city.nameEn})
          </option>
        ))}
      </select>
      <button
        type="button"
        onClick={handleAdd}
        disabled={!selectedId || isFull}
        className="rounded-md bg-blue-600 px-4 py-2 text-sm font-medium text-white transition hover:bg-blue-500 disabled:cursor-not-allowed disabled:opacity-50"
      >
        添加
      </button>
    </div>
  )
}
