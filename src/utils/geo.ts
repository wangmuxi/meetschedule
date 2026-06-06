/** Equirectangular projection bounds — matches Natural Earth 110m 2:1 world map. */
export const MAP_GEO_BOUNDS = {
  width: 1000,
  height: 500,
  minLng: -180,
  maxLng: 180,
  minLat: -90,
  maxLat: 90,
} as const

export const MAP_WIDTH = MAP_GEO_BOUNDS.width
export const MAP_HEIGHT = MAP_GEO_BOUNDS.height

/**
 * Convert WGS84 latitude/longitude to SVG coordinates.
 * Projection: Plate Carrée (equirectangular), bounds [-180,180] × [-90,90].
 */
export function latLngToXY(lat: number, lng: number): { x: number; y: number } {
  const { width, height, minLng, maxLng, maxLat, minLat } = MAP_GEO_BOUNDS

  const x = ((lng - minLng) / (maxLng - minLng)) * width
  const y = ((maxLat - lat) / (maxLat - minLat)) * height

  return { x, y }
}
