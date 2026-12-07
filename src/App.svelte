<script lang="ts">
  import { onMount } from 'svelte'
  import { fly } from 'svelte/transition'
  import Sidebar from './lib/components/Sidebar.svelte'
  import Tabs from './lib/components/Tabs.svelte'
  import Home from './lib/tabs/Home.svelte'
  import Profile from './lib/tabs/Profile.svelte'
  import Diary from './lib/tabs/Diary.svelte'
  import PhotoAlbum from './lib/tabs/PhotoAlbum.svelte'
  import Guestbook from './lib/tabs/Guestbook.svelte'
  import { footer, tabs } from './lib/data'
  import { router } from './lib/router.svelte'
  import { countVisit, theme } from './lib/store.svelte'
  import { ms } from './lib/motion'

  const pages = {
    home: Home,
    profile: Profile,
    diary: Diary,
    photo: PhotoAlbum,
    guestbook: Guestbook,
  }

  const Page = $derived(pages[router.current])
  const label = $derived(tabs.find((t) => t.id === router.current)?.label ?? '')

  onMount(countVisit)

  $effect(() => {
    document.documentElement.dataset.theme = theme.value
  })

  $effect(() => {
    document.title = `${label} · 민트의 작은 방`
  })
</script>

<div class="frame">
  <Sidebar />

  <main class="main">
    <Tabs />

    {#key router.current}
      <div
        class="page"
        id="panel-{router.current}"
        role="tabpanel"
        aria-labelledby="tab-{router.current}"
        in:fly={{ y: 16, duration: ms(280) }}
      >
        <Page />
      </div>
    {/key}
  </main>
</div>

<footer>{footer}</footer>

<style>
  .frame {
    max-width: 1000px;
    margin: 0 auto;
    background: var(--paper);
    border-radius: 22px;
    border: 2px solid var(--line);
    box-shadow: 0 10px 0 var(--line);
    display: grid;
    grid-template-columns: 260px 1fr;
    overflow: hidden;
  }

  .main {
    display: flex;
    flex-direction: column;
    min-height: 640px;
    min-width: 0;
  }

  .page {
    padding: 28px 30px;
  }

  footer {
    text-align: center;
    font-size: 12px;
    color: var(--muted);
    margin-top: 24px;
  }

  @media (max-width: 760px) {
    .frame {
      grid-template-columns: 1fr;
    }

    .main {
      min-height: 0;
    }

    .page {
      padding: 22px 18px;
    }
  }
</style>
