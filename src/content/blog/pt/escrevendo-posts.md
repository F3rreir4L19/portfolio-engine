---
title: 'Guia rápido: escrevendo posts em Markdown'
description: 'Tudo o que você precisa para publicar um post: frontmatter, blocos de código, imagens e traduções.'
pubDate: 2026-11-20
tags: ['guia', 'markdown', 'astro']
translationKey: writing-posts
---

Cada post é um arquivo `.md` (ou `.mdx`) dentro de `src/content/blog/<idioma>/`. O nome do arquivo vira a URL.

## Frontmatter

O cabeçalho do arquivo define os metadados do post:

```yaml
---
title: 'Meu novo post'
description: 'Resumo usado na listagem, no SEO e no RSS.'
pubDate: 2026-12-01
updatedDate: 2026-12-10   # opcional
tags: ['astro', 'css']
draft: false               # true = só aparece no `npm run dev`
cover: ./capa.jpg          # opcional, caminho relativo ao arquivo
coverAlt: 'Descrição da imagem'
translationKey: meu-post   # liga as versões PT e EN
---
```

## Código com destaque de sintaxe

Os blocos de código usam [Shiki](https://shiki.style) e acompanham o tema claro/escuro:

```ts
export function slugify(text: string): string {
  return text
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-');
}
```

## Traduções

Para traduzir um post, crie o arquivo equivalente em `src/content/blog/en/` com o mesmo `translationKey`. O seletor de idioma no topo da página passa a levar direto para a tradução, e as tags `hreflang` são geradas automaticamente.

| Campo            | Obrigatório | Descrição                         |
| ---------------- | ----------- | --------------------------------- |
| `title`          | sim         | Título do post                    |
| `description`    | sim         | Resumo para listagem, SEO e RSS   |
| `pubDate`        | sim         | Data de publicação                |
| `tags`           | não         | Lista de tags                     |
| `translationKey` | não         | Liga as versões em outros idiomas |
