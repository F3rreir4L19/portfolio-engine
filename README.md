# Portfolio Engine

Template de portfólio e blog estático pensado para **GitHub Pages**, com foco em performance, visual moderno e personalização fácil.

Feito com [Astro](https://astro.build): o HTML é gerado no build e só carrega JavaScript onde há interação.

## Recursos

- ⚡ **Rápido por padrão**: zero JS de framework, fontes do sistema e imagens otimizadas (`astro:assets`)
- 🌗 **Tema claro/escuro**: segue o sistema, salva a escolha e não pisca na troca de página
- 🌎 **Bilíngue PT/EN**: português na raiz (`/`), inglês em `/en/`, com posts traduzidos ligados entre si
- 🔎 **Busca estática** com [Pagefind](https://pagefind.app), separada por idioma e com filtro por tag
- 🏷️ **Tags** com páginas próprias
- 📰 **RSS** por idioma, **sitemap** com `hreflang`, Open Graph, Twitter Cards e JSON-LD
- 🎨 **Personalizável** a partir de um único arquivo: nome, textos, redes sociais, cor de destaque e recursos
- 🚀 **Deploy automático** no GitHub Pages via GitHub Actions, sem configurar o base path na mão

## Começando

Requer **Node.js 22.23.4+**.

```bash
npm install
npm run dev        # http://localhost:4321
```

| Comando           | O que faz                                              |
| ----------------- | ------------------------------------------------------ |
| `npm run dev`     | Servidor de desenvolvimento (mostra rascunhos)         |
| `npm run build`   | Gera o site em `dist/` e o índice de busca             |
| `npm run preview` | Serve o build localmente (use para testar a busca)     |
| `npm run check`   | Checagem de tipos do TypeScript e dos componentes      |

> A busca só existe depois do build. Para testá-la localmente: `npm run build && npm run preview`.

## Personalização

### 1. Seus dados: `src/site.config.ts`

Nome, cargo, bio, redes sociais, e-mail, currículo, cores de destaque, tema padrão e quais seções ficam ativas (`blog`, `projects`, `search`, `rss`). Textos traduzíveis usam objetos `{ pt, en }`.

Seções opcionais da home (somem quando omitidas):

| Chave           | O que mostra                                                                  |
| --------------- | ----------------------------------------------------------------------------- |
| `brand`         | Selo, nome e sufixo do cabeçalho (ex.: `⚙ meunome.dev`)                       |
| `hero.eyebrow`  | Texto pequeno acima do título                                                 |
| `hero.headline` | Título principal; trechos entre `*asteriscos*` ganham gradiente               |
| `hero.actions`  | Botões do topo (caminhos internos como `/projects/` ganham idioma e base)     |
| `hero.stats`    | Números de destaque num painel lateral                                        |
| `hero.terminal` | Cartão de terminal com comandos e saídas                                      |
| `about`         | "Sobre mim": perfil, habilidades e o que você gosta de construir             |
| `contact`       | Chamada de contato no fim da home, com um botão por rede social              |

O blog só aparece no site publicado quando existe pelo menos um post que não é rascunho. Com só rascunhos, menu, rotas e RSS ficam ocultos, mas tudo continua visível no `npm run dev`.

### 2. Projetos: `src/content/projects/<idioma>/*.md`

```yaml
---
title: 'Meu Projeto'
description: 'Uma linha sobre o projeto.'
date: 2026-12-01
stack: ['Astro', 'TypeScript']
repo: 'https://github.com/voce/projeto'   # opcional
demo: 'https://projeto.exemplo.com'       # opcional
cover: ./capa.png                         # opcional; sem capa, é gerado um gradiente
category: 'Web'                          # opcional; gera os filtros da página de projetos
status: wip                               # opcional: wip | active | done | archived
private: false                            # true = mostra "Código privado" em vez do link
featured: true                            # aparece primeiro e na home
order: 1                                  # menor = primeiro
---
Texto do estudo de caso em Markdown.
```

### 3. Posts: `src/content/blog/<idioma>/*.md`

```yaml
---
title: 'Título'
description: 'Resumo para listagem, SEO e RSS.'
pubDate: 2026-12-01
tags: ['astro', 'css']
draft: false
translationKey: meu-post   # mesmo valor nas versões PT e EN
---
```

O nome do arquivo vira a URL. Versões traduzidas são ligadas pelo `translationKey` (ou, se ele for omitido, pelo mesmo nome de arquivo). Também dá para escrever em `.mdx`.

### 4. Visual: `src/styles/custom.css`

Carregado depois do `global.css`: sobrescreva ali os tokens de design (cores dos temas, raios, fontes, larguras), cujos valores padrão estão no topo de `src/styles/global.css`. Mantendo seus ajustes em `custom.css`, atualizar o template não gera conflito.

### 5. Textos da interface: `src/i18n/ui.ts`

Rótulos de menus, botões e mensagens nos dois idiomas.

## Deploy no GitHub Pages

1. No repositório, abra **Settings → Pages** e em **Source** escolha **GitHub Actions**.
2. Faça push na branch `main`. O workflow [`.github/workflows/deploy.yml`](.github/workflows/deploy.yml) faz o build e publica.

A URL e o base path vêm do próprio GitHub Pages, então o mesmo código funciona para `usuario.github.io`, `usuario.github.io/repositorio` e domínio próprio.

## Atualizando a partir do template

Se o seu site foi criado a partir deste repositório, dá para trazer melhorias do template depois:

```bash
git remote add upstream https://github.com/F3rreir4L19/portfolio-engine.git   # uma vez
git pull upstream main
```

Seu conteúdo (`src/content/`), sua configuração (`src/site.config.ts`) e seus estilos (`src/styles/custom.css`) são os arquivos que você altera; o resto vem do template.

## Estrutura

```text
src/
├── site.config.ts        # ← comece por aqui
├── content.config.ts     # schemas dos posts e projetos
├── content/
│   ├── blog/{pt,en}/
│   └── projects/{pt,en}/
├── components/           # Header, Footer, seções da home, cards, busca, SEO, ícones…
├── layouts/BaseLayout.astro
├── i18n/                 # idiomas, textos da UI e helpers de rota
├── lib/content.ts        # consultas e utilitários de conteúdo
├── pages/
│   ├── [...locale]/      # todas as rotas, geradas para cada idioma
│   └── 404.astro
└── styles/
    ├── global.css        # padrões do template
    └── custom.css        # ← seus ajustes visuais
```
