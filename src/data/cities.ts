export interface City {
  id: string
  nameZh: string
  nameEn: string
  timezone: string
  lat: number
  lng: number
}

export const CITIES: City[] = [
  { id: 'beijing', nameZh: '北京', nameEn: 'Beijing', timezone: 'Asia/Shanghai', lat: 39.9, lng: 116.4 },
  { id: 'tokyo', nameZh: '东京', nameEn: 'Tokyo', timezone: 'Asia/Tokyo', lat: 35.7, lng: 139.7 },
  { id: 'london', nameZh: '伦敦', nameEn: 'London', timezone: 'Europe/London', lat: 51.5, lng: -0.1 },
  { id: 'new-york', nameZh: '纽约', nameEn: 'New York', timezone: 'America/New_York', lat: 40.7, lng: -74.0 },
  { id: 'los-angeles', nameZh: '洛杉矶', nameEn: 'Los Angeles', timezone: 'America/Los_Angeles', lat: 34.05, lng: -118.24 },
  { id: 'taipei', nameZh: '台北', nameEn: 'Taipei', timezone: 'Asia/Taipei', lat: 25.0, lng: 121.6 },
  { id: 'san-francisco', nameZh: '旧金山', nameEn: 'San Francisco', timezone: 'America/Los_Angeles', lat: 37.8, lng: -122.4 },
  { id: 'singapore', nameZh: '新加坡', nameEn: 'Singapore', timezone: 'Asia/Singapore', lat: 1.3, lng: 103.8 },
  { id: 'bangalore', nameZh: '班加罗尔', nameEn: 'Bangalore', timezone: 'Asia/Kolkata', lat: 12.97, lng: 77.6 },
  { id: 'berlin', nameZh: '柏林', nameEn: 'Berlin', timezone: 'Europe/Berlin', lat: 52.5, lng: 13.4 },
  { id: 'munich', nameZh: '慕尼黑', nameEn: 'Munich', timezone: 'Europe/Berlin', lat: 48.1, lng: 11.6 },
  { id: 'sydney', nameZh: '悉尼', nameEn: 'Sydney', timezone: 'Australia/Sydney', lat: -33.9, lng: 151.2 },
  { id: 'tel-aviv', nameZh: '特拉维夫', nameEn: 'Tel Aviv', timezone: 'Asia/Jerusalem', lat: 32.1, lng: 34.8 },
]

export const DEFAULT_CITY_IDS = [
  'beijing',
  'tokyo',
  'london',
  'new-york',
  'los-angeles',
] as const

const MAP_LABELS: Record<string, string> = {
  'los-angeles': 'LA',
  'san-francisco': 'SF',
  'new-york': 'NYC',
}

export function getCityMapLabel(city: City): string {
  return MAP_LABELS[city.id] ?? city.nameEn.toUpperCase()
}

export const MAX_CITIES = 6

export function getCityById(id: string): City | undefined {
  return CITIES.find((city) => city.id === id)
}

export function getDefaultCities(): City[] {
  return DEFAULT_CITY_IDS.map((id) => getCityById(id)!)
}
