import { seedGuestbook } from './data'
import { persisted } from './persisted.svelte'
import type { GuestEntry, Theme, VisitorState } from './types'

export const theme = persisted<Theme>('hp-theme', 'mint')

export const guestbook = persisted<GuestEntry[]>('hp-guestbook', seedGuestbook)

export const visitors = persisted<VisitorState>('hp-visit', { day: '', today: 0, total: 120 })

/** 새로고침마다 방문 수를 1씩 올립니다. 날짜가 바뀌면 오늘 카운트를 초기화합니다. */
export function countVisit() {
  const day = new Date().toDateString()
  const v = visitors.value
  if (v.day !== day) {
    v.day = day
    v.today = 0
  }
  v.today += 1
  v.total += 1
}
