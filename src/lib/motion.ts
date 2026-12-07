/** 사용자가 움직임 줄이기를 선택했다면 전환 효과 시간을 0으로 만듭니다. */
const reduced =
  typeof window !== 'undefined' && window.matchMedia('(prefers-reduced-motion: reduce)').matches

export const ms = (duration: number) => (reduced ? 0 : duration)
