// @ts-check
import { defineConfig } from 'astro/config';
import tailwindcss from '@tailwindcss/vite';

// Alan adı henüz seçilmedi: seçilince `site` alanına yazılacak (sitemap ve canonical için).
export default defineConfig({
  // site: 'https://[YER TUTUCU: alan adı]',
  vite: {
    plugins: [tailwindcss()],
  },
});
