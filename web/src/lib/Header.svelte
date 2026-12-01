<script lang="ts">
  import { asset, resolve } from '$app/paths';
  import { REPO } from '#lib/site.ts';
  let { docs = false }: { docs?: boolean } = $props();
</script>

<a class="skip" href="#content">Skip to content</a>
<header class={['wrap', docs && 'docs-header']}>
  <a class="brand" href={resolve('/')}><img src={asset('favicon.svg')} alt="">skills.naz.ovh</a>
  <nav class="nav" aria-label="Main">
    <a href={resolve('docs/')} aria-current={docs ? 'true' : undefined}>Docs</a>
    <a class="pill" href={REPO}>GitHub</a>
  </nav>
</header>
