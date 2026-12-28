---
title: 'Effortless performance: zero JavaScript by default'
description: 'How a static site with islands of interactivity scores 100 on Lighthouse without heroic optimizations.'
pubDate: 2026-12-15
tags: ['performance', 'astro', 'web']
translationKey: effortless-performance
---

The easiest way to have a fast site is to **not ship what is not needed**. This template follows a few simple rules.

## 1. HTML first

Every page is ready-made HTML, generated at build time. The browser does not need to download a framework to show the content.

## 2. JavaScript only where there is interaction

The only scripts are the theme switcher (a few lines) and search, which only loads when it scrolls into view:

```js
const observer = new IntersectionObserver((entries) => {
  if (entries.some((e) => e.isIntersecting)) {
    observer.disconnect();
    init(container);
  }
});
```

## 3. Automatically optimized images

Covers set in the frontmatter go through `astro:assets`, which generates WebP versions at the right sizes with a responsive `srcset`.

## 4. No external fonts

The font stack uses system fonts. No extra requests, no flash of invisible text.
