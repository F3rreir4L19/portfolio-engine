// @ts-check
import { defineConfig } from 'astro/config';
import mdx from '@astrojs/mdx';
import sitemap from '@astrojs/sitemap';

/**
 * URL e base path do site.
 *
 * No GitHub Actions eles vêm de `actions/configure-pages` (veja
 * .github/workflows/deploy.yml), então o mesmo código funciona tanto para
 * `usuario.github.io` (base "/") quanto para `usuario.github.io/repo`
 * (base "/repo") ou um domínio próprio, sem editar nada aqui.
 *
 * Localmente, caem nos valores padrão abaixo.
 */
const site = process.env.SITE_URL || 'http://localhost:4321';
const base = process.env.BASE_PATH || '/';

export default defineConfig({
  site,
  base,
  trailingSlash: 'ignore',
  integrations: [
    mdx(),
    sitemap({
      i18n: {
        defaultLocale: 'pt',
        locales: { pt: 'pt-BR', en: 'en-US' },
      },
    }),
  ],
  markdown: {
    shikiConfig: {
      themes: { light: 'github-light', dark: 'github-dark' },
      wrap: true,
    },
  },
  prefetch: {
    prefetchAll: false,
    defaultStrategy: 'hover',
  },
});
