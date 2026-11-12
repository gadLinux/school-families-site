// @ts-check
import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';

export default defineConfig({
  site: 'https://familiasdiegovelazquez.es',
  output: 'static',
  // Fuera del sitemap: páginas sin valor para buscadores (moderación, formulario, visor dinámico).
  integrations: [sitemap({ filter: (p) => !/\/(moderacion|experiencias\/nueva|experiencias\/ver|404)\/?$/.test(p) })],
  trailingSlash: 'ignore',
  devToolbar: { enabled: false },
  build: {
    format: 'directory',
  },
  vite: {
    build: {
      // Nunca incrustar scripts en el HTML: la CSP solo permite script-src 'self'.
      assetsInlineLimit: 0,
    },
    server: {
      // En local, /api va a PocketBase (pb/dev.sh). En el servidor lo hace nginx.
      // Mismo origen en los dos casos: sin CORS y sin cambiar la CSP.
      proxy: { '/api': 'http://127.0.0.1:8090' },
    },
  },
});
