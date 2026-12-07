/**
 * localStorage와 동기화되는 반응형 상태를 만듭니다.
 *
 * const count = persisted('key', 0)
 * count.value++ // 자동으로 저장됨
 *
 * 객체나 배열은 깊은 반응성을 가지므로 push/splice 같은 변경도 저장됩니다.
 */
export interface Persisted<T> {
  value: T
  reset(): void
}

function read<T>(key: string, fallback: T): T {
  try {
    const raw = localStorage.getItem(key)
    return raw === null ? fallback : (JSON.parse(raw) as T)
  } catch {
    return fallback
  }
}

export function persisted<T>(key: string, initial: T): Persisted<T> {
  let value = $state<T>(read(key, structuredClone(initial)))

  // 컴포넌트 밖에서도 쓸 수 있도록 독립적인 effect 루트를 만듭니다.
  $effect.root(() => {
    $effect(() => {
      // JSON.stringify가 모든 속성을 읽으므로 깊은 변경까지 추적됩니다.
      const json = JSON.stringify(value)
      try {
        localStorage.setItem(key, json)
      } catch {
        // 시크릿 모드 등 저장소를 쓸 수 없는 환경은 조용히 무시합니다.
      }
    })
  })

  // 다른 탭에서 바뀐 값도 반영합니다.
  if (typeof window !== 'undefined') {
    window.addEventListener('storage', (e) => {
      if (e.key === key && e.newValue !== null) {
        try {
          value = JSON.parse(e.newValue) as T
        } catch {
          /* 잘못된 값은 무시 */
        }
      }
    })
  }

  return {
    get value() {
      return value
    },
    set value(next: T) {
      value = next
    },
    reset() {
      value = structuredClone(initial)
    },
  }
}
