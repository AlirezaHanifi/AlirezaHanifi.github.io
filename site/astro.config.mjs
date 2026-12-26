import { defineConfig } from 'astro/config';

export default defineConfig({
  // User page of the AlirezaHanifi/AlirezaHanifi.github.io repo, served from the root.
  site: 'https://alirezahanifi.github.io',
  // The site lived at /hanifi/ until December 2026; keep old links working.
  redirects: { '/hanifi': '/' },
  devToolbar: { enabled: false },
  // content/profile.yaml lives one level above the Astro root.
  vite: { server: { fs: { allow: ['..'] } } },
});
