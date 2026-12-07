export type TabId = 'home' | 'profile' | 'diary' | 'photo' | 'guestbook'

export interface Tab {
  id: TabId
  label: string
}

export interface Owner {
  name: string
  avatar: string
  bio: string[]
  mood: string
  into: string
  bgm: string[]
  links: { icon: string; label: string; href: string }[]
}

export interface NewsItem {
  title: string
  date: string
  tab?: TabId
}

export interface ProfileRow {
  label: string
  value: string
}

export type Weather = '맑음' | '흐림' | '비' | '눈'

export interface DiaryEntry {
  id: number
  date: string
  title: string
  weather: Weather
  mood: string
  body: string[]
}

export interface Photo {
  id: number
  caption: string
  date: string
  emoji: string
  color: string
  note: string
}

export interface GuestEntry {
  id: string
  name: string
  message: string
  secret: boolean
  at: string
}

export type Theme = 'mint' | 'pink'

export interface VisitorState {
  day: string
  today: number
  total: number
}
