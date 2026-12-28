import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';

/**
 * Os arquivos ficam organizados por idioma:
 *   src/content/blog/pt/meu-post.md
 *   src/content/blog/en/my-post.md
 *
 * Versões traduzidas do mesmo conteúdo são ligadas pelo `translationKey`
 * (ou, se ele for omitido, pelo mesmo nome de arquivo).
 */

const blog = defineCollection({
  loader: glob({ base: './src/content/blog', pattern: '**/*.{md,mdx}' }),
  schema: ({ image }) =>
    z.object({
      title: z.string(),
      description: z.string(),
      pubDate: z.coerce.date(),
      updatedDate: z.coerce.date().optional(),
      tags: z.array(z.string()).default([]),
      draft: z.boolean().default(false),
      cover: image().optional(),
      coverAlt: z.string().optional(),
      translationKey: z.string().optional(),
    }),
});

const projects = defineCollection({
  loader: glob({ base: './src/content/projects', pattern: '**/*.{md,mdx}' }),
  schema: ({ image }) =>
    z.object({
      title: z.string(),
      description: z.string(),
      date: z.coerce.date(),
      stack: z.array(z.string()).default([]),
      /** Categoria livre (ex.: "Segurança"); gera os filtros da página de projetos. */
      category: z.string().optional(),
      /** Selo de estágio do projeto. */
      status: z.enum(['wip', 'active', 'done', 'archived']).optional(),
      /** Código fechado: mostra "Código privado" em vez do link do repositório. */
      private: z.boolean().default(false),
      repo: z.url().optional(),
      demo: z.url().optional(),
      cover: image().optional(),
      coverAlt: z.string().optional(),
      featured: z.boolean().default(false),
      /** Menor número aparece primeiro. */
      order: z.number().default(100),
      draft: z.boolean().default(false),
      translationKey: z.string().optional(),
    }),
});

export const collections = { blog, projects };
