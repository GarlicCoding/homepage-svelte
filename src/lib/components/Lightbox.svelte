<script lang="ts">
  import { onMount } from 'svelte'
  import { fade, fly, scale } from 'svelte/transition'
  import type { Photo } from '../types'
  import { ms } from '../motion'

  interface Props {
    photos: Photo[]
    index: number
    onclose: () => void
  }

  let { photos, index = $bindable(), onclose }: Props = $props()

  const photo = $derived(photos[index])
  let closeButton: HTMLButtonElement | undefined = $state()
  let direction = $state(1)

  function prev() {
    direction = -1
    index = (index - 1 + photos.length) % photos.length
  }

  function next() {
    direction = 1
    index = (index + 1) % photos.length
  }

  function onkeydown(e: KeyboardEvent) {
    if (e.key === 'Escape') onclose()
    else if (e.key === 'ArrowLeft') prev()
    else if (e.key === 'ArrowRight') next()
  }

  onMount(() => {
    // 모달이 열려 있는 동안 배경 스크롤을 막고, 닫히면 원래 포커스로 돌아갑니다.
    const previous = document.activeElement as HTMLElement | null
    const overflow = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    closeButton?.focus()
    return () => {
      document.body.style.overflow = overflow
      previous?.focus()
    }
  })
</script>

<svelte:window {onkeydown} />

<div class="backdrop" transition:fade={{ duration: ms(200) }}>
  <button class="dim" type="button" tabindex="-1" aria-label="닫기" onclick={onclose}></button>

  <div
    class="dialog"
    role="dialog"
    aria-modal="true"
    aria-labelledby="lightbox-title"
    transition:scale={{ start: 0.92, duration: ms(220) }}
  >
    <button class="close" type="button" bind:this={closeButton} onclick={onclose} aria-label="닫기">✕</button>

    <div class="viewer">
      {#key photo.id}
        <figure
          style:background={photo.color}
          in:fly={{ x: 40 * direction, duration: ms(240) }}
        >
          <span aria-hidden="true">{photo.emoji}</span>
        </figure>
      {/key}
      <button class="nav prev" type="button" onclick={prev} aria-label="이전 사진">‹</button>
      <button class="nav next" type="button" onclick={next} aria-label="다음 사진">›</button>
    </div>

    <div class="info">
      <h3 id="lightbox-title">{photo.caption}</h3>
      <p>{photo.note}</p>
      <small>{photo.date} · {index + 1} / {photos.length}</small>
    </div>
  </div>
</div>

<style>
  .backdrop {
    position: fixed;
    inset: 0;
    z-index: 100;
    display: grid;
    place-items: center;
    padding: 20px;
  }

  .dim {
    position: absolute;
    inset: 0;
    border: 0;
    background: rgba(30, 50, 45, 0.55);
    cursor: zoom-out;
  }

  .dialog {
    position: relative;
    width: min(520px, 100%);
    background: var(--paper);
    border: 2px solid var(--line);
    border-radius: 20px;
    box-shadow: 0 10px 0 var(--line);
    padding: 16px;
  }

  .close {
    position: absolute;
    top: -14px;
    right: -14px;
    z-index: 2;
    width: 36px;
    height: 36px;
    border-radius: 50%;
    border: 2px solid var(--line);
    background: var(--paper);
    color: var(--muted);
  }

  .viewer {
    position: relative;
    aspect-ratio: 4 / 3;
    border-radius: 14px;
    overflow: hidden;
  }

  figure {
    position: absolute;
    inset: 0;
    display: grid;
    place-items: center;
    font-size: clamp(64px, 18vw, 120px);
  }

  .nav {
    position: absolute;
    top: 50%;
    translate: 0 -50%;
    width: 40px;
    height: 40px;
    border-radius: 50%;
    border: 0;
    background: rgba(255, 255, 255, 0.85);
    font-size: 26px;
    line-height: 1;
    color: var(--accent);
  }

  .nav:hover {
    background: #fff;
  }

  .prev {
    left: 10px;
  }

  .next {
    right: 10px;
  }

  .info {
    padding: 14px 6px 4px;
  }

  h3 {
    font-size: 18px;
  }

  small {
    color: var(--muted);
  }
</style>
