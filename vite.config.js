import { defineConfig } from 'vite';

// Each game lives in games/<name>/index.html and is served as its own page.
// appType 'mpa' means Vite serves real files and does not rewrite every
// URL to a single root index.html.
export default defineConfig({
  appType: 'mpa',
  server: {
    // No home screen yet, so open the arena directly.
    open: '/games/gladiator-arena/',
  },
});
