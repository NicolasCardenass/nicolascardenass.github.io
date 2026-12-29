import type { Locale, Localized } from "./i18n/config";
import { site } from "./site";

export type ProjectStatus = "completed" | "in-progress" | "planned";

/** File on the `main` branch of a repository that proves something the site says. */
export type Source = {
  /** The words it proves, exactly as they appear in the text. */
  claim: Localized;
  repo: string;
  path: string;
  /** Copied from the file, to be read without opening it. One or two lines, joined by `\n`. */
  excerpt: string;
};

export type Project = {
  /**
   * Repository name on GitHub, also used as a stable key and as the anchor of the project's row.
   * Its color is `--accent-<slug>` in `styles/tokens.css`; without one, it is drawn in ink.
   */
  slug: string;
  title: string;
  description: Localized;
  tags: readonly string[];
  status: ProjectStatus;
  /** Completed projects only: what is still being built has nothing to prove yet. */
  source?: Source;
};

/** The site itself. On the home page it is the busbar the other projects branch from. */
export const portfolioSlug = "nicolascardenass.github.io";

/** Tags offered as filters, in display order. The other tags are only shown. */
const filterTags: readonly string[] = ["AI", "Full-stack", "Engineering"];

/** Tags that are not written the same way in every language. */
const tagLabels: Readonly<Record<string, Localized>> = {
  AI: { en: "AI", pt: "IA" },
  "LLM Agents": { en: "LLM Agents", pt: "Agentes de LLM" },
  Engineering: { en: "Engineering", pt: "Engenharia" },
  Data: { en: "Data", pt: "Dados" },
};

export const projects: readonly Project[] = [
  {
    slug: "nicolascardenass.github.io",
    title: "Portfolio",
    description: {
      en: "This website: a statically exported Next.js site with light/dark themes, deployed to GitHub Pages through CI.",
      pt: "Este site: um portfólio em Next.js exportado como site estático, com temas claro/escuro e publicado no GitHub Pages via CI.",
    },
    tags: ["Next.js", "TypeScript", "Tailwind CSS", "Web"],
    status: "completed",
    source: {
      claim: { en: "deployed to GitHub Pages through CI", pt: "publicado no GitHub Pages via CI" },
      repo: "nicolascardenass.github.io",
      path: ".github/workflows/deploy.yml",
      excerpt: "name: Deploy to GitHub Pages",
    },
  },
  {
    slug: "docs-rag",
    title: "Docs RAG",
    description: {
      en: "Chat with your documents: upload PDFs and ask questions answered by an LLM, grounded with retrieval and source citations.",
      pt: "Converse com seus documentos: envie PDFs e faça perguntas respondidas por um LLM, com busca semântica (RAG) e citação das fontes.",
    },
    tags: ["AI", "Python", "FastAPI", "Next.js"],
    status: "completed",
    source: {
      claim: { en: "source citations", pt: "citação das fontes" },
      repo: "docs-rag",
      path: "backend/src/docs_rag/chat.py",
      excerpt: "Cite every statement with the number of its passage",
    },
  },
  {
    slug: "finflow",
    title: "FinFlow",
    description: {
      en: "Personal finance manager with accounts, budgets, reports and bank statement import: NestJS API, Next.js dashboard and an Expo mobile app sharing one set of validation rules.",
      pt: "Gerenciador de finanças pessoais com contas, orçamentos, relatórios e importação de extratos: API em NestJS, painel em Next.js e app mobile em Expo com as mesmas regras de validação.",
    },
    tags: ["Full-stack", "NestJS", "Next.js", "PostgreSQL", "Mobile"],
    status: "completed",
    source: {
      claim: { en: "bank statement import", pt: "importação de extratos" },
      repo: "finflow",
      path: "apps/api/src/imports/csv-statement.ts",
      excerpt: "Parser for bank statement CSV exports.",
    },
  },
  {
    slug: "ai-agent-api",
    title: "AI Agent API",
    description: {
      en: "LLM agent API that picks and calls tools (weather, currency, notes, calculator) with OpenAI or Anthropic, streams every step over SSE and measures tool-selection accuracy.",
      pt: "API de agente de LLM que escolhe e usa ferramentas (clima, câmbio, notas, calculadora) com OpenAI ou Anthropic, transmite cada passo via SSE e mede a precisão na escolha de ferramentas.",
    },
    tags: ["AI", "LLM Agents", "Python", "FastAPI"],
    status: "completed",
    source: {
      claim: {
        en: "measures tool-selection accuracy",
        pt: "mede a precisão na escolha de ferramentas",
      },
      repo: "ai-agent-api",
      path: "src/agent_api/evaluation.py",
      excerpt: "tool_selection_accuracy: float",
    },
  },
  {
    slug: "realtime-chat",
    title: "Realtime Chat",
    description: {
      en: "Real-time chat with rooms, presence, typing indicators, read receipts and an offline outbox, running as two server replicas behind nginx and coordinated through Redis.",
      pt: "Chat em tempo real com salas, presença, indicador de digitação, confirmação de leitura e fila offline, rodando em duas réplicas do servidor atrás do nginx, coordenadas pelo Redis.",
    },
    tags: ["Full-stack", "WebSockets", "Redis", "Docker"],
    status: "completed",
    source: {
      claim: {
        en: "two server replicas behind nginx",
        pt: "duas réplicas do servidor atrás do nginx",
      },
      repo: "realtime-chat",
      path: "deploy/nginx.conf",
      excerpt: "server server-1:4000\nserver server-2:4000",
    },
  },
  {
    slug: "atp-pl4-toolkit",
    title: "ATP PL4 Toolkit",
    description: {
      en: "Python package and CLI to read ATP/ATPDraw simulation results, compute transient metrics and plot waveforms.",
      pt: "Pacote Python e CLI para ler resultados de simulações do ATP/ATPDraw, calcular métricas de transitórios e plotar formas de onda.",
    },
    tags: ["Python", "CLI", "Engineering", "Data"],
    status: "in-progress",
  },
  {
    slug: "transient-ai",
    title: "Transient AI",
    description: {
      en: "API that turns electromagnetic transient simulation results into technical reports written by an LLM.",
      pt: "API que transforma resultados de simulações de transitórios eletromagnéticos em laudos técnicos escritos por um LLM.",
    },
    tags: ["AI", "Python", "FastAPI", "Engineering"],
    status: "planned",
  },
  {
    slug: "maint-tracker",
    title: "Maint Tracker",
    description: {
      en: "Maintenance work-order system with preventive plans, MTBF/MTTR indicators and QR-code asset lookup on mobile.",
      pt: "Sistema de ordens de manutenção com planos preventivos, indicadores MTBF/MTTR e consulta de ativos por QR code no celular.",
    },
    tags: ["Full-stack", "Django", "React", "Mobile"],
    status: "in-progress",
  },
];

/** Sources for the "About me" text. Few on purpose: it has to stay easy to read. */
export const aboutSources: readonly Source[] = [
  {
    claim: { en: "automated tests", pt: "testes automatizados" },
    repo: "finflow",
    path: ".github/workflows/ci.yml",
    excerpt: "run: pnpm test",
  },
];

export function repoUrl(project: Pick<Project, "slug">): string {
  return `${site.githubUrl}/${project.slug}`;
}

export function sourceUrl({ repo, path }: Pick<Source, "repo" | "path">): string {
  return `${repoUrl({ slug: repo })}/blob/main/${path}`;
}

/** Projects drawn as feeders of the busbar: all of them but the portfolio, which is the bar. */
export function feederProjects(items: readonly Project[]): readonly Project[] {
  return items.filter((project) => project.slug !== portfolioSlug);
}

/** Filters that match at least one project, so none of them leads to an empty list. */
export function collectFilters(items: readonly Project[]): string[] {
  return filterTags.filter((tag) => items.some((project) => project.tags.includes(tag)));
}

export function tagLabel(tag: string, locale: Locale): string {
  return tagLabels[tag]?.[locale] ?? tag;
}

/** Projects that include the given tag; `null` means no filter. */
export function filterByTag(items: readonly Project[], tag: string | null): readonly Project[] {
  return tag === null ? items : items.filter((project) => project.tags.includes(tag));
}
