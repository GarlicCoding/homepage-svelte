import { tabs } from './data'
import type { TabId } from './types'

const ids = tabs.map((t) => t.id)

function isTabId(value: string): value is TabId {
  return (ids as string[]).includes(value)
}

function fromHash(): TabId {
  const id = decodeURIComponent(location.hash.replace(/^#\/?/, ''))
  return isTabId(id) ? id : 'home'
}

/** location.hash와 동기화되는 현재 탭 상태 */
class Router {
  current = $state<TabId>(fromHash())

  constructor() {
    window.addEventListener('hashchange', () => {
      this.current = fromHash()
    })
  }

  go(id: TabId) {
    if (id === this.current) return
    // hashchange 이벤트가 current를 갱신하고, 뒤로 가기 기록도 남습니다.
    location.hash = `/${id}`
  }
}

export const router = new Router()
