---
title: 'Portfolio Engine'
description: 'Static portfolio and blog template for GitHub Pages, with i18n, search and dark mode.'
date: 2026-12-28
category: 'Web'
status: active
stack: ['Astro', 'TypeScript', 'CSS', 'Pagefind']
repo: 'https://github.com/F3rreir4L19/portfolio-engine'
featured: true
order: 1
---

## Context

I wanted a portfolio that was fast, good-looking and easy to maintain, without depending on a server or CMS.

## Decisions

- **Astro** to generate static HTML with zero JavaScript by default.
- **Content collections** with a typed schema: frontmatter errors surface at build time.
- **Pagefind** for fully static search.
- **GitHub Actions** to publish to GitHub Pages on every push.

## Outcome

A template anyone can clone, edit a single config file and publish.
