<script lang="ts">
  import PhotoTile from '../components/PhotoTile.svelte'
  import { news, photos } from '../data'

  const recent = photos.slice(0, 3)
</script>

<h2 class="title">새 소식</h2>
<ul class="news">
  {#each news as item (item.title)}
    <li>
      <a href="#/{item.tab ?? 'home'}">{item.title}</a>
      <time>{item.date}</time>
    </li>
  {/each}
</ul>

<h2 class="title">최근 사진</h2>
<div class="gallery">
  {#each recent as photo (photo.id)}
    <PhotoTile {photo} href="#/photo" />
  {/each}
</div>

<style>
  .news {
    list-style: none;
    border: 1px solid var(--line);
    border-radius: 14px;
    padding: 16px 20px;
    margin-bottom: 24px;
  }

  li {
    display: flex;
    justify-content: space-between;
    gap: 12px;
    padding: 6px 0;
    border-bottom: 1px dotted var(--line);
    font-size: 15px;
  }

  li:last-child {
    border: 0;
  }

  a:hover {
    color: var(--accent);
  }

  time {
    flex: none;
    color: var(--muted);
    font-size: 13px;
  }

  .gallery {
    display: grid;
    grid-template-columns: repeat(3, 1fr);
    gap: 12px;
  }
</style>
