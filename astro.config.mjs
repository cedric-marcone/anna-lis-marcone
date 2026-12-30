import { defineConfig } from 'astro/config';

export default defineConfig({
  // À renseigner quand le nom de domaine sera choisi : site: 'https://…',
  prefetch: { prefetchAll: true, defaultStrategy: 'hover' },
  image: {
    remotePatterns: [
      { protocol: 'https', hostname: '**.cdninstagram.com' },
      { protocol: 'https', hostname: '**.fbcdn.net' },
    ],
  },
});
