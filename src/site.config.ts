/**
 * ============================================================
 *  PORTFOLIO ENGINE — CONFIGURAÇÃO DO SITE
 * ============================================================
 *  Este é o principal arquivo que você precisa editar para
 *  personalizar o template. Textos traduzíveis ficam em
 *  objetos `{ pt, en }`.
 * ============================================================
 */
import type { Locale } from './i18n/config';

type Localized<T = string> = Record<Locale, T>;

export interface SocialLink {
  /** Nome do ícone em src/components/Icon.astro */
  icon: 'github' | 'linkedin' | 'x' | 'mail' | 'rss' | 'mastodon' | 'bluesky' | 'youtube';
  label: string;
  href: string;
}

export interface SiteConfig {
  /** Nome exibido no cabeçalho e usado como autor. */
  name: string;
  /** Título curto usado no <title> das páginas. */
  title: string;
  description: Localized;
  /** Cargo / chamada exibida no topo da home. */
  role: Localized;
  /** Parágrafo de apresentação na home. */
  bio: Localized;
  /** Caminho em /public para a foto/avatar (opcional). */
  avatar?: string;
  /** Imagem padrão de compartilhamento (Open Graph), em /public. 1200x630. */
  ogImage?: string;
  /** Mostra o selo "disponível para trabalho" na home. */
  availableForWork: boolean;
  /** Link do currículo (PDF em /public ou URL externa). */
  resumeUrl?: string;
  email?: string;
  socials: SocialLink[];
  theme: {
    /** Cor de destaque, em qualquer formato CSS. */
    accent: string;
    /** Tema inicial quando o visitante ainda não escolheu. */
    defaultMode: 'system' | 'light' | 'dark';
  };
  features: {
    blog: boolean;
    projects: boolean;
    search: boolean;
    rss: boolean;
  };
  /** Quantos itens aparecem na home. */
  home: {
    featuredProjects: number;
    latestPosts: number;
  };
}

const config: SiteConfig = {
  name: 'Seu Nome',
  title: 'Seu Nome — Portfólio',
  description: {
    pt: 'Portfólio e blog de desenvolvimento, projetos e ideias.',
    en: 'Portfolio and blog about development, projects and ideas.',
  },
  role: {
    pt: 'Desenvolvedor(a) de software',
    en: 'Software developer',
  },
  bio: {
    pt: 'Construo produtos web rápidos, acessíveis e bem pensados. Aqui compartilho projetos, experimentos e o que venho aprendendo.',
    en: 'I build fast, accessible and thoughtful web products. Here I share projects, experiments and what I have been learning.',
  },
  avatar: undefined,
  ogImage: undefined,
  availableForWork: true,
  resumeUrl: undefined,
  email: 'voce@exemplo.com',
  socials: [
    { icon: 'github', label: 'GitHub', href: 'https://github.com/seu-usuario' },
    { icon: 'linkedin', label: 'LinkedIn', href: 'https://www.linkedin.com/in/seu-usuario' },
    { icon: 'mail', label: 'E-mail', href: 'mailto:voce@exemplo.com' },
  ],
  theme: {
    accent: '#6d5dfc',
    defaultMode: 'system',
  },
  features: {
    blog: true,
    projects: true,
    search: true,
    rss: true,
  },
  home: {
    featuredProjects: 4,
    latestPosts: 3,
  },
};

export default config;
