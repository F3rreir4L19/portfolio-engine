---
title: 'Portfolio Engine'
description: 'Template de portfólio e blog estático para GitHub Pages, com i18n, busca e tema escuro.'
date: 2026-12-28
category: 'Web'
status: active
stack: ['Astro', 'TypeScript', 'CSS', 'Pagefind']
repo: 'https://github.com/F3rreir4L19/portfolio-engine'
featured: true
order: 1
---

## Contexto

Queria um portfólio que fosse rápido, bonito e fácil de manter, sem depender de servidor ou CMS.

## Decisões

- **Astro** para gerar HTML estático com zero JavaScript por padrão.
- **Content collections** com schema tipado: erros de frontmatter aparecem no build.
- **Pagefind** para busca totalmente estática.
- **GitHub Actions** para publicar no GitHub Pages a cada push.

## Resultado

Um template que qualquer pessoa pode clonar, editar um único arquivo de configuração e publicar.
