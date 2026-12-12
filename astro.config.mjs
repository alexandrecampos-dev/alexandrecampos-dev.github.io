// @ts-check
import { defineConfig } from 'astro/config';
import tailwindcss from '@tailwindcss/vite';
import sitemap from '@astrojs/sitemap';

export default defineConfig({
  site: 'https://alexandrecamposia.com.br',
  // Sitemap para o Google e o Bing. A página de indicação é para quem já recebeu o link, não para busca.
  integrations: [sitemap({ filter: (page) => !page.includes('/indique/') })],
  vite: {
    plugins: [tailwindcss()],
  },
});
