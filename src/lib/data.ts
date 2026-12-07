import type {
  DiaryEntry,
  GuestEntry,
  NewsItem,
  Owner,
  Photo,
  ProfileRow,
  Tab,
  Weather,
} from './types'

export const tabs: Tab[] = [
  { id: 'home', label: '홈' },
  { id: 'profile', label: '프로필' },
  { id: 'diary', label: '다이어리' },
  { id: 'photo', label: '사진첩' },
  { id: 'guestbook', label: '방명록' },
]

export const owner: Owner = {
  name: '민트의 작은 방',
  avatar: '🌿',
  bio: ['좋아하는 것들을 천천히 모아 두는 곳.', '놀러 와 줘서 고마워요!'],
  mood: '맑음 ☀️',
  into: '뜨개질, 귤',
  bgm: ['비 오는 날의 산책', '겨울 창가', '작은 정원'],
  links: [
    { icon: '📷', label: 'Instagram', href: '#' },
    { icon: '💻', label: 'GitHub', href: '#' },
    { icon: '✉️', label: 'mail@example.com', href: 'mailto:mail@example.com' },
  ],
}

export const news: NewsItem[] = [
  { title: '홈페이지 리뉴얼했어요! 🎉', date: '12.01', tab: 'home' },
  { title: '첫 목도리 완성 사진 올렸어요', date: '11.27', tab: 'photo' },
  { title: '11월에 읽은 책 정리', date: '11.20', tab: 'diary' },
  { title: '방명록 답장 다 했어요~', date: '11.15', tab: 'guestbook' },
]

export const profile: ProfileRow[] = [
  { label: '이름', value: '민트 (본명은 비밀)' },
  { label: '사는 곳', value: '바다가 보이는 작은 도시' },
  { label: '하는 일', value: '낮에는 회사원, 밤에는 뜨개질하는 사람' },
  { label: '좋아하는 것', value: '귤, 고양이, 비 오는 소리, 손글씨' },
  { label: '올해 목표', value: '스웨터 하나 완성하기 🧶' },
]

export const weatherIcon: Record<Weather, string> = {
  맑음: '☀️',
  흐림: '☁️',
  비: '🌧️',
  눈: '❄️',
}

export const diary: DiaryEntry[] = [
  {
    id: 4,
    date: '2026.12.01',
    title: '12월의 첫날',
    weather: '맑음',
    mood: '😌 평온',
    body: [
      '올해도 한 달 남았다. 달력을 넘기면서 이번 달에는 무리하지 않기로 다짐했다.',
      '따뜻한 차 한 잔이면 충분한 하루.',
    ],
  },
  {
    id: 3,
    date: '2026.11.27',
    title: '목도리 완성!',
    weather: '흐림',
    mood: '🥳 뿌듯',
    body: [
      '3주 동안 붙잡고 있던 목도리를 드디어 다 떴다.',
      '코가 좀 삐뚤어도 내 눈엔 제일 예쁘다. 다음엔 장갑에 도전해 볼까?',
    ],
  },
  {
    id: 2,
    date: '2026.11.20',
    title: '11월에 읽은 책',
    weather: '비',
    mood: '📚 차분',
    body: [
      '비 오는 주말, 창가에 앉아 밀린 책을 읽었다.',
      '에세이 두 권과 소설 한 권. 문장 하나하나를 천천히 곱씹는 시간이 좋았다.',
    ],
  },
  {
    id: 1,
    date: '2026.11.12',
    title: '첫눈 같은 진눈깨비',
    weather: '눈',
    mood: '🤩 설렘',
    body: [
      '퇴근길에 하늘에서 뭔가 하얀 게 떨어졌다. 첫눈이라고 우기기로 했다.',
      '집에 와서 귤을 다섯 개나 먹었다.',
    ],
  },
]

export const photos: Photo[] = [
  { id: 1, caption: '귤 바구니', date: '2026.12.02', emoji: '🍊', color: '#9cd3c6', note: '시장에서 한 바구니 가득 사 왔어요.' },
  { id: 2, caption: '첫 목도리', date: '2026.11.27', emoji: '🧣', color: '#f6b8c8', note: '3주 동안 뜬 첫 작품!' },
  { id: 3, caption: '겨울 하늘', date: '2026.11.24', emoji: '☁️', color: '#a9c2e8', note: '구름이 솜사탕 같던 날.' },
  { id: 4, caption: '노을', date: '2026.11.18', emoji: '🌇', color: '#f7d488', note: '바닷가 산책길에서 본 노을.' },
  { id: 5, caption: '책상 위', date: '2026.11.10', emoji: '📒', color: '#b8a9e0', note: '요즘 쓰는 손글씨 노트.' },
  { id: 6, caption: '산책길', date: '2026.11.03', emoji: '🌳', color: '#8fcfa0', note: '단풍이 다 지기 전에 한 장.' },
]

export const seedGuestbook: GuestEntry[] = [
  { id: 'seed-3', name: '지나가던 고양이', message: '홈페이지 너무 귀여워요! 자주 놀러 올게요 🐱', secret: false, at: '2026.11.30 21:14' },
  { id: 'seed-2', name: '뜨개 친구', message: '목도리 색 진짜 예쁘다~ 다음엔 같이 떠요', secret: false, at: '2026.11.28 09:02' },
  { id: 'seed-1', name: '비밀 손님', message: '몰래 응원하고 있어요!', secret: true, at: '2026.11.25 18:40' },
]

export const emojis = ['😊', '🥰', '😆', '🥹', '👋', '💚', '💗', '🌿', '🍊', '🐱', '🧶', '☕', '🌧️', '✨', '🎉', '🍀']

export const footer = '© 2026 민트의 작은 방 · 오래오래 놀러 와 주세요'
