<script lang="ts">
  import type { PageProps } from './$types';
  import { onMount } from 'svelte';
  import { copyButtons } from '#lib/copy.ts';
  import FileExplorer from '#lib/FileExplorer.svelte';
  import Header from '#lib/Header.svelte';
  let { data }: PageProps = $props();
  let page = $derived(data.page);
  let alwaysOpen = $state(false);

  // Browsers without ::details-content can't show a closed sidebar on wide screens.
  onMount(() => {
    alwaysOpen =
      !CSS.supports('selector(::details-content)') && matchMedia('(min-width: 48.01rem)').matches;
  });
</script>

<svelte:head>
  <title>{page.title} · skills.naz.ovh</title>
  <meta name="description" content={page.summary}>
</svelte:head>

<Header docs />
{#key page.href}
<div class="docs">
  <aside class="sidebar">
    <details open={alwaysOpen}>
      <summary>{page.title}</summary>
      <nav aria-label="Documentation">
        {#each data.navigation as group (group.title)}
          <p class="group">{group.title}</p>
          <ul class="topics">
            {#each group.pages as item (item.href)}
              <li><a href={item.href} aria-current={item.href === page.href ? 'page' : undefined}>{item.title}</a></li>
            {/each}
          </ul>
        {/each}
      </nav>
    </details>
  </aside>

  <main class="article" id="content">
    <p class="group">{page.group}</p>
    <h1>{page.title}</h1>
    <p class="summary">{page.summary}</p>
    <!-- Rendered at build time from docs/ in this repository. -->
    <div class="prose" {@attach copyButtons}>{@html page.html}</div>
    {#if data.skill}<FileExplorer skill={data.skill} />{/if}
    <nav class="pager" aria-label="Previous and next page">
      {#if page.previous}<a href={page.previous.href}><small>Previous</small>{page.previous.title}</a>{/if}
      {#if page.next}<a class="next" href={page.next.href}><small>Next</small>{page.next.title}</a>{/if}
    </nav>
  </main>

  {#if page.toc.length > 1}
    <aside class="toc">
      <nav aria-label="On this page">
        <p class="group">On this page</p>
        <ul>
          {#each page.toc as item (item.id)}
            <li><a href="#{item.id}">{@html item.label}</a></li>
          {/each}
          {#if data.skill}<li><a href="#files">Files</a></li>{/if}
        </ul>
      </nav>
    </aside>
  {/if}
</div>
{/key}
