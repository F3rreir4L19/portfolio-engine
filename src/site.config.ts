/**
 * ============================================================
 *  PORTFOLIO ENGINE — CONFIGURAÇÃO DO SITE
 * ============================================================
 *  Este é o principal arquivo que você precisa editar para
 *  personalizar o template. Textos traduzíveis ficam em
 *  objetos `{ pt, en }`. Seções marcadas como opcionais
 *  somem do site quando omitidas.
 * ============================================================
 */
import type { Locale } from './i18n/config';
import type { IconName } from './components/icons';

export type Localized<T = string> = Record<Locale, T>;

export interface SocialLink {
  icon: IconName;
  label: string;
  href: string;
}

export interface Action {
  label: Localized;
  /** Caminho interno ("/projects/") ou URL externa. Caminhos internos ganham idioma e base path. */
  href: string;
  primary?: boolean;
}

export interface SiteConfig {
  /** Seu nome: usado como autor, no SEO e nos títulos das páginas. */
  name: string;
  /** Título do <title> da home. */
  title: string;
  description: Localized;
  /** Cargo/ocupação (aparece na home se não houver `hero.headline`, e no SEO). */
  role: Localized;
  /** Parágrafo de apresentação na home. */
  bio: Localized;
  /** Marca exibida no cabeçalho. Por padrão: iniciais + `name`. */
  brand?: {
    /** Texto curto dentro do selo (iniciais, emoji…). */
    mark?: string;
    /** Nome exibido ao lado do selo. */
    name?: string;
    /** Sufixo destacado na cor de destaque (ex.: ".dev"). */
    suffix?: string;
  };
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
    /** Cor de destaque principal, em qualquer formato CSS. */
    accent: string;
    /** Segunda cor, usada nos gradientes. */
    accent2?: string;
    /** Tema inicial quando o visitante ainda não escolheu. */
    defaultMode: 'system' | 'light' | 'dark';
  };
  features: {
    /** O blog também fica oculto enquanto não houver nenhum post publicado. */
    blog: boolean;
    projects: boolean;
    search: boolean;
    rss: boolean;
  };
  /** Topo da home (opcional). */
  hero?: {
    /** Texto pequeno acima do título. */
    eyebrow?: Localized;
    /** Título principal. Trechos entre *asteriscos* ganham o gradiente de destaque. */
    headline?: Localized;
    /** Botões. Se omitido, mostra "Entrar em contato" (e-mail) e "Currículo". */
    actions?: Action[];
    /** Painel lateral: números de destaque. */
    stats?: { value: string; label: Localized }[];
    /** Painel lateral: cartão de terminal com comandos e saídas. */
    terminal?: {
      prompt: string;
      lines: { command: string; output: Localized }[];
    };
  };
  /** Seção "Sobre" na home (opcional). */
  about?: {
    title?: Localized;
    subtitle?: Localized;
    profileTitle?: Localized;
    text: Localized;
    skills?: Localized<string[]>;
    focusTitle?: Localized;
    focus?: { title: Localized; text: Localized }[];
  };
  /** Seção de contato no fim da home, com botões das redes (opcional). */
  contact?: {
    eyebrow?: Localized;
    title: Localized;
    text: Localized;
  };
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
    accent2: '#ff6ad5',
    defaultMode: 'system',
  },
  features: {
    blog: true,
    projects: true,
    search: true,
    rss: true,
  },
  about: {
    text: {
      pt: 'Gosto de entender como as coisas funcionam por baixo do capô e de projetos que me obrigam a aprender algo novo. Escreva aqui um resumo da sua trajetória e do tipo de problema que você gosta de resolver.',
      en: 'I like understanding how things work under the hood and projects that force me to learn something new. Write a summary of your journey and the kind of problems you enjoy solving here.',
    },
    skills: {
      pt: ['TypeScript', 'Astro', 'CSS', 'Acessibilidade', 'Performance'],
      en: ['TypeScript', 'Astro', 'CSS', 'Accessibility', 'Performance'],
    },
    focus: [
      {
        title: { pt: 'Produtos web', en: 'Web products' },
        text: { pt: 'Interfaces rápidas, acessíveis e fáceis de manter.', en: 'Fast, accessible and maintainable interfaces.' },
      },
      {
        title: { pt: 'Ferramentas', en: 'Tooling' },
        text: { pt: 'Automação que tira trabalho repetitivo do caminho.', en: 'Automation that removes repetitive work.' },
      },
    ],
  },
  contact: {
    title: { pt: 'Vamos conversar?', en: "Let's talk?" },
    text: {
      pt: 'Aberto a projetos, colaborações e boas conversas sobre tecnologia.',
      en: 'Open to projects, collaborations and good conversations about technology.',
    },
  },
  home: {
    featuredProjects: 4,
    latestPosts: 3,
  },
};

export default config;
