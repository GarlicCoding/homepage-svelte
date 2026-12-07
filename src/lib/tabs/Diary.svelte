<script lang="ts">
  import { slide } from 'svelte/transition'
  import { diary, weatherIcon } from '../data'
  import type { Weather } from '../types'
  import { ms } from '../motion'

  const filters: (Weather | '전체')[] = ['전체', '맑음', '흐림', '비', '눈']

  let openId = $state<number | null>(diary[0]?.id ?? null)
  let filter = $state<Weather | '전체'>('전체')

  const entries = $derived(filter === '전체' ? diary : diary.filter((d) => d.weather === filter))

  function toggle(id: number) {
    openId = openId === id ? null : id
  }
</script>

<h2 class="title">다이어리</h2>

<div class="filters" role="group" aria-label="날씨로 거르기">
  {#each filters as f (f)}
    <button type="button" class:on={filter === f} aria-pressed={filter === f} onclick={() => (filter = f)}>
      {f === '전체' ? '전체' : `${weatherIcon[f]} ${f}`}
    </button>
  {/each}
</div>

{#each entries as entry (entry.id)}
  {@const open = openId === entry.id}
  <article class:open>
    <button
      type="button"
      class="head"
      aria-expanded={open}
      aria-controls="diary-{entry.id}"
      onclick={() => toggle(entry.id)}
    >
      <span class="meta">
        <time>{entry.date}</time>
        <span class="tag weather">{weatherIcon[entry.weather]} {entry.weather}</span>
        <span class="tag mood">{entry.mood}</span>
      </span>
      <span class="row">
        <h3>{entry.title}</h3>
        <span class="chev" aria-hidden="true">▾</span>
      </span>
    </button>

    {#if open}
      <div class="body" id="diary-{entry.id}" transition:slide={{ duration: ms(220) }}>
        {#each entry.body as p, i (i)}
          <p>{p}</p>
        {/each}
      </div>
    {/if}
  </article>
{:else}
  <p class="empty">이 날씨의 일기는 아직 없어요.</p>
{/each}

<style>
  .filters {
    display: flex;
    flex-wrap: wrap;
    gap: 6px;
    margin-bottom: 20px;
  }

  .filters button {
    border: 1px solid var(--line);
    background: var(--soft);
    border-radius: 999px;
    padding: 2px 12px;
    font-size: 13px;
    color: var(--muted);
  }

  .filters button.on {
    background: var(--accent);
    border-color: var(--accent);
    color: #fff;
  }

  article {
    border-left: 4px solid var(--line);
    padding: 4px 0 4px 18px;
    margin-bottom: 22px;
    transition: border-color 0.2s;
  }

  article.open,
  article:hover {
    border-left-color: var(--accent);
  }

  .head {
    display: block;
    width: 100%;
    text-align: left;
    background: none;
    border: 0;
  }

  .meta {
    display: flex;
    flex-wrap: wrap;
    align-items: center;
    gap: 6px;
    font-size: 13px;
    color: var(--muted);
  }

  .tag {
    border-radius: 999px;
    padding: 0 8px;
    font-size: 12px;
    background: var(--soft);
    border: 1px solid var(--line);
  }

  .tag.mood {
    color: var(--point);
  }

  .row {
    display: flex;
    align-items: center;
    justify-content: space-between;
  }

  h3 {
    font-size: 18px;
    margin: 2px 0 6px;
  }

  .chev {
    color: var(--muted);
    transition: transform 0.2s;
  }

  .open .chev {
    transform: rotate(180deg);
  }

  .body p + p {
    margin-top: 6px;
  }

  .empty {
    color: var(--muted);
    text-align: center;
    padding: 30px 0;
  }
</style>
