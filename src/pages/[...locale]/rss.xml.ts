import rss from '@astrojs/rss';
import type { APIContext } from 'astro';
import site from '@/site.config';
import { localeMeta, type Locale } from '@/i18n/config';
import { localeStaticPaths, localizePath, useTranslations } from '@/i18n/utils';
import { entrySlug, getPosts } from '@/lib/content';

export function getStaticPaths() {
  return site.features.blog && site.features.rss ? localeStaticPaths() : [];
}

export async function GET(context: APIContext) {
  const { lang } = context.props as { lang: Locale };
  const t = useTranslations(lang);
  const posts = await getPosts(lang);

  return rss({
    title: `${site.name} — ${t('blog.title')}`,
    description: site.description[lang],
    // URL da home deste idioma (com base path); os links dos itens já vêm com o base.
    site: new URL(localizePath('/', lang), context.site ?? context.url.origin).href,
    items: posts.map((post) => ({
      title: post.data.title,
      description: post.data.description,
      pubDate: post.data.pubDate,
      categories: post.data.tags,
      link: localizePath(`/blog/${entrySlug(post)}/`, lang),
    })),
    customData: `<language>${localeMeta[lang].htmlLang}</language>`,
  });
}
