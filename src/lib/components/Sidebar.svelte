<script lang="ts">
  import { owner } from '../data'
  import { theme, visitors } from '../store.svelte'

  const nextTheme = $derived(theme.value === 'mint' ? 'pink' : 'mint')

  function toggleTheme() {
    theme.value = nextTheme
  }
</script>

<aside class="side">
  <div class="top">
    <p class="counter">
      TODAY <b>{visitors.value.today.toLocaleString()}</b> | TOTAL
      <b>{visitors.value.total.toLocaleString()}</b>
    </p>
    <button
      class="theme"
      type="button"
      onclick={toggleTheme}
      aria-label="{nextTheme === 'pink' ? '핑크' : '민트'} 테마로 바꾸기"
      title="테마 바꾸기"
    >
      {nextTheme === 'pink' ? '🌸' : '🌿'}
    </button>
  </div>

  <div class="avatar" aria-hidden="true">{theme.value === 'pink' ? '🌸' : owner.avatar}</div>

  <div>
    <h1>{owner.name}</h1>
    <p class="bio">
      {#each owner.bio as line, i (i)}
        {line}{#if i < owner.bio.length - 1}<br />{/if}
      {/each}
    </p>
  </div>

  <div class="mood">
    오늘의 기분: <b>{owner.mood}</b><br />
    요즘 빠진 것: {owner.into}
  </div>

  <section>
    <h2>BGM</h2>
    <ul class="bgm">
      {#each owner.bgm as song (song)}
        <li>{song}</li>
      {/each}
    </ul>
  </section>

  <section>
    <h2>LINK</h2>
    <ul class="links">
      {#each owner.links as link (link.label)}
        <li>
          <a href={link.href}><span aria-hidden="true">{link.icon}</span> {link.label}</a>
        </li>
      {/each}
    </ul>
  </section>
</aside>

<style>
  .side {
    background: var(--soft);
    border-right: 2px dashed var(--line);
    padding: 28px 22px;
    display: flex;
    flex-direction: column;
    gap: 20px;
  }

  .top {
    display: flex;
    align-items: center;
    justify-content: center;
    gap: 8px;
  }

  .counter {
    font-size: 12px;
    color: var(--muted);
  }

  .counter b {
    color: var(--point);
  }

  .theme {
    width: 28px;
    height: 28px;
    border-radius: 50%;
    border: 1px solid var(--line);
    background: var(--paper);
    font-size: 14px;
    line-height: 1;
    transition: transform 0.2s;
  }

  .theme:hover {
    transform: rotate(-15deg) scale(1.1);
  }

  .avatar {
    width: 150px;
    height: 150px;
    margin: 0 auto;
    border-radius: 50%;
    background: var(--avatar);
    display: grid;
    place-items: center;
    font-size: 64px;
    border: 4px solid #fff;
    box-shadow: 0 0 0 2px var(--line);
  }

  h1 {
    text-align: center;
    font-size: 22px;
  }

  .bio {
    font-size: 14px;
    color: var(--muted);
    text-align: center;
  }

  .mood {
    background: var(--paper);
    border: 1px solid var(--line);
    border-radius: 12px;
    padding: 10px 14px;
    font-size: 13px;
  }

  .mood b {
    color: var(--accent);
  }

  h2 {
    font-size: 13px;
    color: var(--muted);
    margin-bottom: 6px;
  }

  ul {
    list-style: none;
    font-size: 14px;
    display: grid;
    gap: 6px;
  }

  .bgm li::before {
    content: '♪ ';
    color: var(--point);
  }

  .links a:hover {
    color: var(--accent);
  }

  @media (max-width: 760px) {
    .side {
      border-right: 0;
      border-bottom: 2px dashed var(--line);
    }

    .avatar {
      width: 110px;
      height: 110px;
      font-size: 48px;
    }
  }
</style>
