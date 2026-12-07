<script lang="ts">
  import type { Photo } from '../types'

  interface Props {
    photo: Photo
    onclick?: () => void
    href?: string
  }

  let { photo, onclick, href }: Props = $props()
</script>

{#snippet inner()}
  <span class="emoji" aria-hidden="true">{photo.emoji}</span>
  <span class="cap">{photo.caption}</span>
{/snippet}

{#if href}
  <a {href} class="tile" style:background={photo.color} aria-label="{photo.caption} 사진 보러 가기">
    {@render inner()}
  </a>
{:else}
  <button type="button" class="tile" style:background={photo.color} aria-label="{photo.caption} 크게 보기" {onclick}>
    {@render inner()}
  </button>
{/if}

<style>
  .tile {
    position: relative;
    display: grid;
    place-items: end start;
    aspect-ratio: 1;
    width: 100%;
    border: 0;
    border-radius: 12px;
    padding: 10px;
    font-size: 13px;
    color: #fff;
    text-align: left;
    text-shadow: 0 1px 3px rgba(0, 0, 0, 0.3);
    overflow: hidden;
    transition: transform 0.2s, box-shadow 0.2s;
  }

  .tile:hover {
    transform: translateY(-3px) rotate(-1deg);
    box-shadow: 0 6px 0 var(--line);
  }

  .emoji {
    position: absolute;
    inset: 0;
    display: grid;
    place-items: center;
    font-size: clamp(32px, 7vw, 54px);
    text-shadow: none;
    transition: transform 0.3s;
  }

  .tile:hover .emoji {
    transform: scale(1.15);
  }

  .cap {
    position: relative;
  }
</style>
