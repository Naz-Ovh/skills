<script lang="ts">
  import type { PageProps } from './$types';
  import CopyButton from '#lib/CopyButton.svelte';
  import Header from '#lib/Header.svelte';
  import { INSTALL } from '#lib/site.ts';
  let { data }: PageProps = $props();
</script>

<svelte:head>
  <title>skills.naz.ovh: skills for your coding agent</title>
  <meta name="description" content="Agent skills you can install with one command.">
</svelte:head>

<Header />
<main class="wrap" id="content">
  <section class="hero">
    <span class="pill"><span class="count">{data.skills.length} {data.skills.length === 1 ? 'skill' : 'skills'}</span>Open source, MIT licensed</span>
    <h1>Teach your agent<br>something <em>useful</em>.</h1>
    <p class="lede">Small, focused skills for coding agents. Install them all with one command, or pick just the one you need.</p>
    <div class="terminal">
      <div class="screen">
        <div class="screen-label">Run in your project</div>
        <div class="command">
          <code>{INSTALL}</code>
          <CopyButton text={INSTALL} />
        </div>
      </div>
    </div>
  </section>
  <section class="skills">
    <h2>Skills</h2>
    <ul class="grid">
      {#each data.skills as skill (skill.name)}
        <li class="skill">
          <h3>{skill.name}</h3>
          <p>{skill.summary}</p>
          <div class="actions">
            <a href={skill.href} aria-label="Learn more about {skill.name}">Learn more</a>
            <CopyButton text="{INSTALL} --skill {skill.name}" label="Copy install" />
          </div>
        </li>
      {/each}
    </ul>
  </section>
  <ol class="steps">
    <li><span>01</span><h3>Run the command</h3><p>The skills CLI reads the list from this site.</p></li>
    <li><span>02</span><h3>Choose your skills</h3><p>Pick the skills and the agents that should get them.</p></li>
    <li><span>03</span><h3>Ask your agent</h3><p>It loads a skill when your request calls for it.</p></li>
  </ol>
</main>
<footer class="wrap">Skills run with your agent's permissions, so read them before you install.</footer>
