import adapter from '@sveltejs/adapter-static';
import { sveltekit } from '@sveltejs/kit/vite';
import { defineConfig } from 'vite';

export default defineConfig({
  // ../docs is outside the app.
  server: { fs: { allow: ['..'] } },
  plugins: [
    sveltekit({
      compilerOptions: {
        runes: ({ filename }) =>
          filename.split(/[/\\]/).includes('node_modules') ? undefined : true
      },
      adapter: adapter({ pages: '../dist', assets: '../dist' }),
      // 404.html is served at any depth, so asset URLs must be absolute.
      paths: {
        base: (process.env.PAGES_BASE_PATH || '') as '' | `/${string}`,
        origin: process.env.PAGES_ORIGIN || 'https://skills.naz.ovh',
        relative: false
      }
    })
  ]
});
