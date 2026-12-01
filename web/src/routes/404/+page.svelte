<script lang="ts">
  import { resolve } from '$app/paths';
  import Header from '#lib/Header.svelte';
</script>

<svelte:head><title>Page not found · skills.naz.ovh</title></svelte:head>

<Header />
<main class="wrap missing" id="content">
  <h1>Page not <em>found</em>.</h1>
  <p><a href={resolve('/')}>Go home</a> or <a href={resolve('docs/')}>read the docs</a>.</p>
</main>
