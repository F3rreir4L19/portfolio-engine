---
title: 'Performance sem esforço: zero JavaScript por padrão'
description: 'Como um site estático com ilhas de interatividade chega a 100 no Lighthouse sem otimizações heroicas.'
pubDate: 2026-12-15
tags: ['performance', 'astro', 'web']
translationKey: effortless-performance
---

A forma mais fácil de ter um site rápido é **não enviar o que não é necessário**. Este template segue algumas regras simples.

## 1. HTML primeiro

Toda página é HTML pronto, gerado no build. O navegador não precisa baixar um framework para mostrar o conteúdo.

## 2. JavaScript só onde há interação

Os únicos scripts são o seletor de tema (algumas linhas) e a busca, que só é carregada quando aparece na tela:

```js
const observer = new IntersectionObserver((entries) => {
  if (entries.some((e) => e.isIntersecting)) {
    observer.disconnect();
    init(container);
  }
});
```

## 3. Imagens otimizadas automaticamente

Capas definidas no frontmatter passam pelo `astro:assets`, que gera versões em WebP com os tamanhos certos e `srcset` responsivo.

## 4. Sem fontes externas

A pilha de fontes usa as fontes do sistema. Nenhuma requisição extra, nenhum "flash" de texto invisível.
