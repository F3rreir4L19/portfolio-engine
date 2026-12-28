export const locales = ['pt', 'en'] as const;
export type Locale = (typeof locales)[number];

/** O idioma padrão é servido na raiz (/); os demais em /<locale>/. */
export const defaultLocale: Locale = 'pt';

export const localeMeta: Record<Locale, { label: string; htmlLang: string; ogLocale: string }> = {
  pt: { label: 'Português', htmlLang: 'pt-BR', ogLocale: 'pt_BR' },
  en: { label: 'English', htmlLang: 'en', ogLocale: 'en_US' },
};

export function isLocale(value: unknown): value is Locale {
  return typeof value === 'string' && (locales as readonly string[]).includes(value);
}
