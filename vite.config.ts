import { svelte } from '@sveltejs/vite-plugin-svelte'
import { defineConfig } from 'vite'

// GitHub Pages 하위 경로에서도 동작하도록 상대 경로로 빌드합니다.
export default defineConfig({
  base: './',
  plugins: [svelte()],
})
