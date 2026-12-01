<script lang="ts">
  import { goto } from '$app/navigation';
  import { onMount } from 'svelte';
  import type { FileTree, SkillFiles } from './files.server.ts';

  let { skill }: { skill: SkillFiles } = $props();

  // Until this runs, or without JavaScript, every file is listed in order.
  let selected = $state<string>();
  let showSource = $state<Record<string, boolean>>({});
  let explorer: HTMLElement;
  let viewer: HTMLElement;

  const fromHash = () => skill.files.find(({ id }) => id === location.hash.slice(1));

  onMount(() => {
    const linked = fromHash();
    selected = (linked ?? skill.files[0]).id;
    if (linked) explorer.scrollIntoView();
  });

  function onhashchange() {
    selected = fromHash()?.id ?? selected;
  }

  function open(event: MouseEvent, id: string) {
    if (event.ctrlKey || event.metaKey || event.shiftKey) return;
    event.preventDefault();
    selected = id;
    viewer.scrollTop = 0;
    goto(`#${id}`, { replace: true, reset: false });
  }
</script>

<svelte:window {onhashchange} />

{#snippet branch(node: FileTree)}
  <ul>
    {#each node.folders as folder (folder.name)}
      <li>
        <details open>
          <summary>{folder.name}/</summary>
          {@render branch(folder)}
        </details>
      </li>
    {/each}
    {#each node.files as file (file.id)}
      <li><a href="#{file.id}" data-file={file.id} aria-current={selected === file.id ? 'true' : undefined} onclick={(event) => open(event, file.id)}>{file.label}</a></li>
    {/each}
  </ul>
{/snippet}

<section class="files" aria-labelledby="files">
  <h2 id="files">Files</h2>
  <p>Everything this skill installs. Select a file to read it.</p>
  <div class={['explorer', selected && 'ready']} bind:this={explorer}>
    <nav class="tree" aria-label="Files in {skill.name}">
      <p class="tree-root">{skill.name}/</p>
      {@render branch(skill.tree)}
    </nav>
    <div class="viewer" bind:this={viewer}>
      {#each skill.files as file (file.id)}
        <article class="file" id={file.id} aria-label={file.path} hidden={selected !== undefined && selected !== file.id}>
          <header>
            <strong>{file.path}</strong><span>{file.size}</span>
            {#if file.html && selected}
              <button type="button" data-toggle-source aria-pressed={showSource[file.id] ?? false} onclick={() => (showSource[file.id] = !showSource[file.id])}>Source</button>
            {/if}
            <a href={file.raw} rel="external">Raw</a>
          </header>
          {#if file.html}
            <div class="rendered" hidden={showSource[file.id]}>
              {#if file.frontmatter}<pre class="frontmatter"><code>{file.frontmatter}</code></pre>{/if}
              <!-- files.server.js escapes raw HTML. -->
              {@html file.html}
            </div>
            <pre class="raw" hidden={!showSource[file.id]}><code>{file.source}</code></pre>
          {:else if file.source !== undefined}
            <pre class="raw"><code>{file.source}</code></pre>
          {:else}
            <p class="unavailable">This file can't be previewed. Open it with Raw.</p>
          {/if}
        </article>
      {/each}
    </div>
  </div>
</section>
