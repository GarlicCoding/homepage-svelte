<script lang="ts">
  import { tick } from 'svelte'
  import { fly, fade } from 'svelte/transition'
  import { flip } from 'svelte/animate'
  import { emojis } from '../data'
  import { formatDateTime } from '../format'
  import { ms } from '../motion'
  import { guestbook } from '../store.svelte'

  const PER_PAGE = 4

  let name = $state('')
  let message = $state('')
  let secret = $state(false)
  let pickerOpen = $state(false)
  let page = $state(1)
  let textarea: HTMLTextAreaElement | undefined = $state()

  const entries = $derived(guestbook.value)
  const totalPages = $derived(Math.max(1, Math.ceil(entries.length / PER_PAGE)))
  const current = $derived(Math.min(page, totalPages))
  const visible = $derived(entries.slice((current - 1) * PER_PAGE, current * PER_PAGE))
  const canSubmit = $derived(name.trim().length > 0 && message.trim().length > 0)

  function newId() {
    return typeof crypto !== 'undefined' && 'randomUUID' in crypto
      ? crypto.randomUUID()
      : `${Date.now()}-${Math.random().toString(36).slice(2)}`
  }

  function submit(e: SubmitEvent) {
    e.preventDefault()
    if (!canSubmit) return
    guestbook.value.unshift({
      id: newId(),
      name: name.trim(),
      message: message.trim(),
      secret,
      at: formatDateTime(),
    })
    name = ''
    message = ''
    secret = false
    pickerOpen = false
    page = 1
  }

  function remove(id: string) {
    if (!confirm('이 글을 삭제할까요?')) return
    guestbook.value = guestbook.value.filter((g) => g.id !== id)
  }

  // 커서 위치에 이모지를 넣고 포커스를 다시 돌려줍니다.
  async function insertEmoji(emoji: string) {
    const el = textarea
    const start = el?.selectionStart ?? message.length
    const end = el?.selectionEnd ?? message.length
    message = message.slice(0, start) + emoji + message.slice(end)
    pickerOpen = false
    if (el) {
      await tick()
      el.focus()
      el.setSelectionRange(start + emoji.length, start + emoji.length)
    }
  }

  function onkeydown(e: KeyboardEvent) {
    if (pickerOpen && e.key === 'Escape') pickerOpen = false
  }
</script>

<svelte:window {onkeydown} />

<h2 class="title">방명록</h2>

<form class="form" onsubmit={submit}>
  <div class="row">
    <input bind:value={name} placeholder="이름" maxlength="20" required aria-label="이름" />
    <button class="submit" type="submit" disabled={!canSubmit}>남기기</button>
  </div>

  <textarea
    bind:this={textarea}
    bind:value={message}
    placeholder="한마디 남겨 주세요 :)"
    maxlength="500"
    required
    aria-label="내용"
  ></textarea>

  <div class="tools">
    <div class="picker-wrap">
      <button
        type="button"
        class="emoji-btn"
        aria-expanded={pickerOpen}
        aria-controls="emoji-picker"
        onclick={() => (pickerOpen = !pickerOpen)}
      >
        😊 이모지
      </button>
      {#if pickerOpen}
        <div
          id="emoji-picker"
          class="picker"
          role="group"
          aria-label="이모지 고르기"
          transition:fly={{ y: -6, duration: ms(160) }}
        >
          {#each emojis as emoji (emoji)}
            <button type="button" onclick={() => insertEmoji(emoji)} aria-label="{emoji} 넣기">{emoji}</button>
          {/each}
        </div>
      {/if}
    </div>

    <label class="secret">
      <input type="checkbox" bind:checked={secret} />
      🔒 비밀글
    </label>

    <span class="count">{message.length} / 500</span>
  </div>
</form>

<p class="total">총 <b>{entries.length}</b>개의 글</p>

<div class="list">
  {#each visible as entry (entry.id)}
    <div class="item" animate:flip={{ duration: ms(240) }} in:fly={{ y: -10, duration: ms(240) }}>
      <div class="head">
        <span><b>{entry.name}</b> · {entry.at}</span>
        <button type="button" onclick={() => remove(entry.id)} aria-label="{entry.name}님의 글 삭제">삭제</button>
      </div>
      {#if entry.secret}
        <p class="locked">🔒 비밀글이에요. 방 주인만 볼 수 있어요.</p>
      {:else}
        <p>{entry.message}</p>
      {/if}
    </div>
  {:else}
    <p class="empty" in:fade>아직 글이 없어요. 첫 글을 남겨 주세요!</p>
  {/each}
</div>

{#if totalPages > 1}
  <nav class="pages" aria-label="방명록 페이지">
    <button type="button" disabled={current === 1} onclick={() => (page = current - 1)} aria-label="이전 페이지">‹</button>
    {#each { length: totalPages } as _, i (i)}
      <button
        type="button"
        class:on={current === i + 1}
        aria-current={current === i + 1 ? 'page' : undefined}
        onclick={() => (page = i + 1)}
      >
        {i + 1}
      </button>
    {/each}
    <button type="button" disabled={current === totalPages} onclick={() => (page = current + 1)} aria-label="다음 페이지">›</button>
  </nav>
{/if}

<style>
  .form {
    border: 1px solid var(--line);
    border-radius: 14px;
    padding: 16px;
    display: grid;
    gap: 10px;
    background: var(--soft);
    margin-bottom: 16px;
  }

  .row {
    display: flex;
    gap: 10px;
  }

  input:not([type='checkbox']),
  textarea {
    border: 1px solid var(--line);
    border-radius: 10px;
    padding: 10px 12px;
    background: var(--paper);
    min-width: 0;
  }

  input:not([type='checkbox']) {
    flex: 1;
  }

  textarea {
    min-height: 80px;
    resize: vertical;
  }

  .submit {
    background: var(--accent);
    color: #fff;
    border: 0;
    border-radius: 10px;
    padding: 0 22px;
    transition: opacity 0.2s;
  }

  .submit:disabled {
    opacity: 0.5;
    cursor: not-allowed;
  }

  .tools {
    display: flex;
    align-items: center;
    gap: 14px;
    font-size: 13px;
    color: var(--muted);
  }

  .picker-wrap {
    position: relative;
  }

  .emoji-btn {
    border: 1px solid var(--line);
    background: var(--paper);
    border-radius: 999px;
    padding: 2px 12px;
  }

  .picker {
    position: absolute;
    top: calc(100% + 6px);
    left: 0;
    z-index: 10;
    display: grid;
    grid-template-columns: repeat(8, 32px);
    gap: 2px;
    padding: 8px;
    background: var(--paper);
    border: 2px solid var(--line);
    border-radius: 12px;
    box-shadow: 0 4px 0 var(--line);
  }

  .picker button {
    width: 32px;
    height: 32px;
    border: 0;
    border-radius: 8px;
    background: none;
    font-size: 18px;
  }

  .picker button:hover {
    background: var(--soft);
  }

  .secret {
    display: flex;
    align-items: center;
    gap: 4px;
    cursor: pointer;
  }

  .secret input {
    accent-color: var(--accent);
  }

  .count {
    margin-left: auto;
  }

  .total {
    font-size: 13px;
    color: var(--muted);
    margin-bottom: 10px;
  }

  .total b {
    color: var(--point);
  }

  .item {
    border: 1px solid var(--line);
    border-radius: 14px;
    margin-bottom: 12px;
    overflow: hidden;
    background: var(--paper);
  }

  .head {
    background: var(--soft);
    padding: 8px 14px;
    font-size: 13px;
    display: flex;
    justify-content: space-between;
    gap: 10px;
    color: var(--muted);
  }

  .head b {
    color: var(--text);
  }

  .head button {
    flex: none;
    border: 0;
    background: none;
    color: var(--muted);
    font-size: 12px;
  }

  .head button:hover {
    color: var(--point);
  }

  .item p {
    padding: 12px 14px;
    white-space: pre-wrap;
    word-break: break-all;
  }

  .item p.locked {
    color: var(--muted);
    font-size: 14px;
  }

  .empty {
    text-align: center;
    color: var(--muted);
    padding: 30px 0;
  }

  .pages {
    display: flex;
    justify-content: center;
    gap: 4px;
    margin-top: 8px;
  }

  .pages button {
    min-width: 32px;
    height: 32px;
    border: 1px solid var(--line);
    border-radius: 8px;
    background: var(--paper);
    color: var(--muted);
  }

  .pages button.on {
    background: var(--accent);
    border-color: var(--accent);
    color: #fff;
  }

  .pages button:disabled {
    opacity: 0.4;
    cursor: default;
  }

  @media (max-width: 480px) {
    .tools {
      flex-wrap: wrap;
    }

    .picker {
      grid-template-columns: repeat(6, 32px);
    }
  }
</style>
