import { getCollection, type CollectionEntry } from 'astro:content';
import { defaultLocale, isLocale, type Locale } from '@/i18n/config';
import site from '@/site.config';

export type Post = CollectionEntry<'blog'>;
export type Project = CollectionEntry<'projects'>;
type Entry = Post | Project;

/** Rascunhos aparecem no `npm run dev`, mas nunca no build. */
const showDrafts = import.meta.env.DEV;

/** Idioma de uma entrada, a partir da pasta (blog/pt/…, blog/en/…). */
export function entryLocale(entry: Entry): Locale {
  const first = entry.id.split('/')[0];
  return isLocale(first) ? first : defaultLocale;
}

/** Slug usado na URL (o id sem o prefixo de idioma). */
export function entrySlug(entry: Entry): string {
  const [first, ...rest] = entry.id.split('/');
  return isLocale(first) ? rest.join('/') : entry.id;
}

/** Chave que liga traduções do mesmo conteúdo. */
export function translationKey(entry: Entry): string {
  return entry.data.translationKey ?? entrySlug(entry);
}

export async function getPosts(lang?: Locale): Promise<Post[]> {
  const posts = await getCollection(
    'blog',
    (p) => (showDrafts || !p.data.draft) && (!lang || entryLocale(p) === lang),
  );
  return posts.sort((a, b) => b.data.pubDate.valueOf() - a.data.pubDate.valueOf());
}

let blogActive: Promise<boolean> | undefined;

/**
 * O blog só aparece (menu, home, rotas, RSS) se estiver ligado no
 * site.config.ts e houver pelo menos um post visível. Assim um blog só
 * com rascunhos fica oculto no site publicado, mas visível no `npm run dev`.
 */
export function isBlogActive(): Promise<boolean> {
  if (!site.features.blog) return Promise.resolve(false);
  blogActive ??= getPosts().then((posts) => posts.length > 0);
  return blogActive;
}

export async function getProjects(lang?: Locale): Promise<Project[]> {
  const projects = await getCollection(
    'projects',
    (p) => (showDrafts || !p.data.draft) && (!lang || entryLocale(p) === lang),
  );
  return projects.sort(
    (a, b) =>
      Number(b.data.featured) - Number(a.data.featured) ||
      a.data.order - b.data.order ||
      b.data.date.valueOf() - a.data.date.valueOf(),
  );
}

/** Mapa idioma → slug das traduções de uma entrada (inclui ela mesma). */
export function findTranslations<T extends Entry>(entry: T, all: T[]): Partial<Record<Locale, string>> {
  const key = translationKey(entry);
  const result: Partial<Record<Locale, string>> = {};
  for (const other of all) {
    if (translationKey(other) === key) result[entryLocale(other)] = entrySlug(other);
  }
  return result;
}

export function slugifyTag(tag: string): string {
  return tag
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .toLowerCase()
    .trim()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '');
}

export interface TagInfo {
  name: string;
  slug: string;
  count: number;
}

export function collectTags(posts: Post[]): TagInfo[] {
  const map = new Map<string, TagInfo>();
  for (const post of posts) {
    for (const name of post.data.tags) {
      const slug = slugifyTag(name);
      const current = map.get(slug);
      if (current) current.count++;
      else map.set(slug, { name, slug, count: 1 });
    }
  }
  return [...map.values()].sort((a, b) => b.count - a.count || a.name.localeCompare(b.name));
}

/** Tempo de leitura estimado em minutos (~220 palavras/min). */
export function readingTime(body: string | undefined): number {
  const words = (body ?? '')
    .replace(/```[\s\S]*?```/g, ' ')
    .replace(/<[^>]+>/g, ' ')
    .split(/\s+/)
    .filter(Boolean).length;
  return Math.max(1, Math.round(words / 220));
}
