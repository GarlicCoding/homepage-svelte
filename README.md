# 🌿 민트의 작은 방

좋아하는 것들을 천천히 모아 두는 **귀여운 개인 홈페이지**입니다.
민트색 도트 배경 위에 카드 모양 프레임, 왼쪽 사이드바와 탭으로 나뉜 본문으로 구성되어 있어요.
**Svelte 5 (runes) + TypeScript + Vite**로 만들었고, 서버 없이 브라우저의 localStorage만으로 동작합니다.

**데모:** https://garliccoding.github.io/homepage-svelte/ · 스크린샷: _(추가 예정)_

## 주요 기능

- **사이드바**: 방문자 카운터(TODAY / TOTAL), 아바타, 자기소개, 오늘의 기분, BGM 목록, 링크
- **탭 메뉴**: 홈 · 프로필 · 다이어리 · 사진첩 · 방명록
  - `location.hash`와 동기화되어 `#/diary`처럼 탭마다 링크를 공유할 수 있고, 뒤로 가기도 동작합니다.
  - 좌우 화살표 / Home / End 키로 탭 이동 (WAI-ARIA tabs 패턴)
- **홈**: 새 소식 목록과 최근 사진
- **프로필**: 표 형태의 자기소개
- **다이어리**: 글 목록을 눌러 펼치기/접기, 날씨·기분 태그, 날씨별 필터
- **사진첩**: 그리드 + 라이트박스 모달 (이전/다음 버튼, ← → 키, Esc로 닫기, 포커스 복원)
- **방명록**: 이름·내용·비밀글 체크, 이모지 피커(커서 위치에 삽입), 삭제, 페이지 나누기
- **테마 전환**: 민트 🌿 ↔ 핑크 🌸
- **persisted 헬퍼**: 방명록, 방문자 수, 테마를 localStorage에 자동 저장
- **전환 효과**: 탭 변경 시 `fly`, 모달 `fade`/`scale`, 다이어리 `slide`, 방명록 `flip` 애니메이션
  - `prefers-reduced-motion` 설정을 존중합니다.
- **반응형**: 760px 이하에서는 사이드바가 위로 올라가는 1단 레이아웃

## 기술 스택

![Svelte](https://img.shields.io/badge/Svelte_5-FF3E00?style=flat-square&logo=svelte&logoColor=white)
![TypeScript](https://img.shields.io/badge/TypeScript-3178C6?style=flat-square&logo=typescript&logoColor=white)
![Vite](https://img.shields.io/badge/Vite-646CFF?style=flat-square&logo=vite&logoColor=white)
![GitHub Pages](https://img.shields.io/badge/GitHub_Pages-222222?style=flat-square&logo=githubpages&logoColor=white)

- Svelte 5 (`$state`, `$derived`, `$effect`, `$props`, `$bindable`, snippet)
- TypeScript
- Vite
- svelte-check
- GitHub Actions + GitHub Pages

## 폴더 구조

```
homepage-svelte/
├── .github/workflows/deploy.yml   # GitHub Pages 자동 배포
├── public/favicon.svg
├── src/
│   ├── App.svelte                 # 전체 레이아웃, 탭 전환
│   ├── app.css                    # 전역 스타일, 테마 변수
│   ├── main.ts
│   └── lib/
│       ├── data.ts                # 홈페이지 내용 (소개, 소식, 일기, 사진 등)
│       ├── types.ts
│       ├── persisted.svelte.ts    # localStorage 동기화 rune 헬퍼
│       ├── store.svelte.ts        # 테마 / 방명록 / 방문자 상태
│       ├── router.svelte.ts       # location.hash 기반 탭 상태
│       ├── motion.ts              # 움직임 줄이기 대응
│       ├── format.ts
│       ├── components/
│       │   ├── Sidebar.svelte
│       │   ├── Tabs.svelte
│       │   ├── PhotoTile.svelte
│       │   └── Lightbox.svelte
│       └── tabs/
│           ├── Home.svelte
│           ├── Profile.svelte
│           ├── Diary.svelte
│           ├── PhotoAlbum.svelte
│           └── Guestbook.svelte
├── index.html
├── vite.config.ts
└── package.json
```

내용을 바꾸고 싶다면 `src/lib/data.ts`만 수정하면 됩니다.

## 실행 방법

Node.js 20 이상이 필요합니다.

```bash
npm install      # 의존성 설치
npm run dev      # 개발 서버 (http://localhost:5173)
npm run check    # 타입 검사 (svelte-check)
npm run build    # dist/ 에 빌드
npm run preview  # 빌드 결과 미리보기
```

## 배포

`main` 브랜치에 push하면 GitHub Actions가 빌드 후 GitHub Pages로 배포합니다.

1. GitHub 저장소의 **Settings → Pages**로 이동합니다.
2. **Source**를 **GitHub Actions**로 선택합니다.
3. `main` 브랜치에 push하면 `.github/workflows/deploy.yml`이 실행됩니다.

`vite.config.ts`에 `base: './'`가 설정되어 있어 `https://<사용자명>.github.io/<저장소명>/` 같은 하위 경로에서도 그대로 동작합니다.

## 참고

- 방명록과 방문자 수는 **이 브라우저의 localStorage**에만 저장되는 예시 기능입니다.
- 등장하는 인물과 내용은 모두 가상입니다.

## 라이선스

[MIT](./LICENSE)
