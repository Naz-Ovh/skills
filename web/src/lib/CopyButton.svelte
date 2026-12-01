<script lang="ts">
  import { onDestroy } from 'svelte';
  import { copyText } from './copy.ts';

  let { text, label = 'Copy' }: { text: string; label?: string } = $props();

  let result = $state<string>();
  let timer: ReturnType<typeof setTimeout> | undefined;

  async function copy() {
    result = await copyText(text);
    clearTimeout(timer);
    timer = setTimeout(() => (result = undefined), 2000);
  }

  onDestroy(() => clearTimeout(timer));
</script>

<button class="copy" type="button" aria-live="polite" onclick={copy}>{result ?? label}</button>
