import { defaultLocale, isLocale, locales, localeMeta, type Locale } from './config';
import { ui, type UIKey } from './ui';

/** Retorna uma função `t` para o idioma, com interpolação simples: t('x', { n: 3 }). */
export function useTranslations(lang: Locale) {
  return function t(key: UIKey, vars?: Record<string, string | number>): string {
    let text: string = ui[lang][key] ?? ui[defaultLocale][key] ?? key;
    if (vars) {
      for (const [name, value] of Object.entries(vars)) {
        text = text.replaceAll(`{${name}}`, String(value));
      }
    }
    return text;
  };
}

/** Base path do site sem barra final ("" quando a base é "/"). */
const BASE = import.meta.env.BASE_URL.replace(/\/+$/, '');

/** Prefixa um caminho interno com o base path do site (necessário no GitHub Pages de projeto). */
export function withBase(path: string): string {
  if (/^(https?:|mailto:|tel:|#)/.test(path)) return path;
  const clean = path.startsWith('/') ? path : `/${path}`;
  return `${BASE}${clean}` || '/';
}

/** Monta o caminho de uma rota para um idioma, já com o base path. Ex.: ('/blog/', 'en') → '/en/blog/'. */
export function localizePath(path: string, lang: Locale): string {
  const clean = path.startsWith('/') ? path : `/${path}`;
  const prefixed = lang === defaultLocale ? clean : `/${lang}${clean === '/' ? '/' : clean}`;
  return withBase(prefixed);
}

/** Link vindo da configuração: caminhos internos ("/projects/") ganham idioma e base; URLs externas passam direto. */
export function resolveHref(href: string, lang: Locale): string {
  return href.startsWith('/') && !href.startsWith('//') ? localizePath(href, lang) : href;
}

export function isExternal(href: string): boolean {
  return /^https?:\/\//.test(href);
}

/** Remove base path e prefixo de idioma de um pathname, devolvendo a rota "neutra". */
export function stripLocale(pathname: string): string {
  let path = pathname;
  if (BASE && path.startsWith(BASE)) path = path.slice(BASE.length) || '/';
  const [, first, ...rest] = path.split('/');
  if (isLocale(first) && first !== defaultLocale) {
    return `/${rest.join('/')}`;
  }
  return path;
}

/** Valor do parâmetro `[...locale]` para cada idioma (o padrão vive na raiz). */
export function localeParam(lang: Locale): string | undefined {
  return lang === defaultLocale ? undefined : lang;
}

/** Converte o parâmetro `[...locale]` de volta para um Locale. */
export function localeFromParam(param: string | undefined): Locale {
  return isLocale(param) ? param : defaultLocale;
}

/** getStaticPaths padrão para páginas que existem em todos os idiomas. */
export function localeStaticPaths() {
  return locales.map((lang) => ({ params: { locale: localeParam(lang) }, props: { lang } }));
}

export function formatDate(date: Date, lang: Locale, style: 'long' | 'short' = 'long'): string {
  return new Intl.DateTimeFormat(localeMeta[lang].htmlLang, {
    year: 'numeric',
    month: style === 'long' ? 'long' : 'short',
    day: 'numeric',
    timeZone: 'UTC',
  }).format(date);
}
