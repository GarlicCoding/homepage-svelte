<script lang="ts">
  import Lightbox from '../components/Lightbox.svelte'
  import PhotoTile from '../components/PhotoTile.svelte'
  import { photos } from '../data'

  let open = $state(false)
  let index = $state(0)

  function show(i: number) {
    index = i
    open = true
  }
</script>

<h2 class="title">사진첩</h2>
<p class="hint">사진을 누르면 크게 볼 수 있어요. (← → 이동, Esc 닫기)</p>

<div class="gallery">
  {#each photos as photo, i (photo.id)}
    <PhotoTile {photo} onclick={() => show(i)} />
  {/each}
</div>

{#if open}
  <Lightbox {photos} bind:index onclose={() => (open = false)} />
{/if}

<style>
  .hint {
    font-size: 13px;
    color: var(--muted);
    margin: -8px 0 14px;
  }

  .gallery {
    display: grid;
    grid-template-columns: repeat(3, 1fr);
    gap: 12px;
  }

  @media (max-width: 760px) {
    .gallery {
      grid-template-columns: repeat(2, 1fr);
    }
  }
</style>
