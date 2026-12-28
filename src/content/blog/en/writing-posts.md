---
title: 'Quick guide: writing posts in Markdown'
description: 'Everything you need to publish a post: frontmatter, code blocks, images and translations.'
pubDate: 2026-11-20
tags: ['guide', 'markdown', 'astro']
translationKey: writing-posts
---

Each post is a `.md` (or `.mdx`) file inside `src/content/blog/<locale>/`. The file name becomes the URL.

## Frontmatter

The header of the file defines the post metadata:

```yaml
---
title: 'My new post'
description: 'Summary used in listings, SEO and RSS.'
pubDate: 2026-12-01
updatedDate: 2026-12-10   # optional
tags: ['astro', 'css']
draft: false               # true = only shows up in `npm run dev`
cover: ./cover.jpg         # optional, path relative to the file
coverAlt: 'Image description'
translationKey: my-post    # links the PT and EN versions
---
```

## Syntax-highlighted code

Code blocks use [Shiki](https://shiki.style) and follow the light/dark theme:

```ts
export function slugify(text: string): string {
  return text
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-');
}
```

## Translations

To translate a post, create the matching file in `src/content/blog/pt/` with the same `translationKey`. The language switcher at the top of the page then goes straight to the translation, and `hreflang` tags are generated automatically.

| Field            | Required | Description                         |
| ---------------- | -------- | ----------------------------------- |
| `title`          | yes      | Post title                          |
| `description`    | yes      | Summary for listings, SEO and RSS   |
| `pubDate`        | yes      | Publication date                    |
| `tags`           | no       | List of tags                        |
| `translationKey` | no       | Links versions in other languages   |
