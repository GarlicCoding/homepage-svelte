<script lang="ts">
  import { tabs } from '../data'
  import { router } from '../router.svelte'

  let buttons: HTMLButtonElement[] = $state([])

  // 좌우 화살표 / Home / End 키로 탭 사이를 이동합니다.
  function onkeydown(e: KeyboardEvent, index: number) {
    const last = tabs.length - 1
    const next =
      e.key === 'ArrowRight' ? (index === last ? 0 : index + 1)
      : e.key === 'ArrowLeft' ? (index === 0 ? last : index - 1)
      : e.key === 'Home' ? 0
      : e.key === 'End' ? last
      : -1
    if (next < 0) return
    e.preventDefault()
    router.go(tabs[next].id)
    buttons[next]?.focus()
  }
</script>

<div class="menu" role="tablist" aria-label="메뉴">
  {#each tabs as tab, i (tab.id)}
    {@const active = router.current === tab.id}
    <button
      bind:this={buttons[i]}
      id="tab-{tab.id}"
      type="button"
      role="tab"
      class:on={active}
      aria-selected={active}
      aria-controls="panel-{tab.id}"
      tabindex={active ? 0 : -1}
      onclick={() => router.go(tab.id)}
      onkeydown={(e) => onkeydown(e, i)}
    >
      {tab.label}
    </button>
  {/each}
</div>

<style>
  .menu {
    display: flex;
    gap: 6px;
    padding: 16px 20px 0;
    border-bottom: 2px solid var(--line);
    overflow-x: auto;
    scrollbar-width: none;
  }

  button {
    flex: none;
    border: 2px solid var(--line);
    border-bottom: 0;
    background: var(--soft);
    border-radius: 12px 12px 0 0;
    padding: 8px 18px;
    color: var(--muted);
    margin-bottom: -2px;
    transition: color 0.2s, transform 0.2s;
  }

  button:hover:not(.on) {
    color: var(--accent);
    transform: translateY(-2px);
  }

  button.on {
    background: var(--paper);
    color: var(--accent);
    font-weight: 700;
    border-bottom: 2px solid var(--paper);
  }

  @media (max-width: 760px) {
    .menu {
      padding: 12px 12px 0;
      gap: 4px;
    }

    button {
      padding: 6px 12px;
      font-size: 14px;
    }
  }
</style>
