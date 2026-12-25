# nicolascardenass.github.io

[![CI](https://github.com/NicolasCardenass/nicolascardenass.github.io/actions/workflows/ci.yml/badge.svg)](https://github.com/NicolasCardenass/nicolascardenass.github.io/actions/workflows/ci.yml)
[![Deploy](https://github.com/NicolasCardenass/nicolascardenass.github.io/actions/workflows/deploy.yml/badge.svg)](https://github.com/NicolasCardenass/nicolascardenass.github.io/actions/workflows/deploy.yml)
[![License: MIT](https://img.shields.io/badge/license-MIT-blue.svg)](./LICENSE)

> 🇧🇷 Resumo em português no [final deste arquivo](#resumo-em-português).

Personal portfolio of **Nicolas Cardenas**, built with Next.js, TypeScript and Tailwind CSS and
published as a static site on GitHub Pages, in English and Brazilian Portuguese.

**Live site:** <https://nicolascardenass.github.io> · [Versão em português](https://nicolascardenass.github.io/pt/)

<picture>
  <source media="(prefers-color-scheme: dark)" srcset="./docs/screenshot-dark.png" />
  <img src="./docs/screenshot-light.png" alt="Home page: the name on a busbar, with one feeder per project showing its status" />
</picture>

## Features

- **Fully static** — exported to plain HTML/CSS/JS at build time and served by GitHub Pages, with no
  server to maintain.
- **Light and dark themes** — follows the system preference by default, remembers the visitor's
  choice and applies it before the first paint (no flash of the wrong theme).
- **Two languages** — English at `/` and Portuguese at `/pt/`, each a separate static page with the
  correct `lang`, canonical URL and `hreflang` alternates.
- **Projects as a single-line diagram** — the name sits on a busbar and each project is a feeder with
  its own color and a breaker that shows its status: closed when completed, half when in progress,
  open when planned. The status is always written next to it.
- **Claims with a source** — each completed project points to the file in its repository that proves
  one thing said about it, with a line copied from that file.
- **Filterable projects** — the full list can be narrowed to AI, full-stack or engineering.
- **Accessible** — semantic HTML, skip link, keyboard-friendly mobile menu, visible focus styles,
  `prefers-reduced-motion` support. CI runs axe-core on both language pages and the 404 page, in
  both themes, and fails on any violation.
- **SEO-ready** — metadata, Open Graph/Twitter cards with a preview image drawn from the project
  data, sitemap and robots.txt.
- **Tested and automated** — unit and component tests, plus CI on every push and automatic
  deployment from `main`.

![Project list with its four filters and the source file cited by each project](./docs/screenshot-projects.png)

![Portuguese version on a phone: home page, project list and dark theme](./docs/screenshot-mobile.png)

## Tech stack

| Area      | Tools                                                                  |
| --------- | ---------------------------------------------------------------------- |
| Framework | [Next.js](https://nextjs.org/) 16 (App Router, `output: "export"`)     |
| Language  | TypeScript (strict mode)                                               |
| Styling   | Tailwind CSS v4, CSS custom properties as design tokens                |
| Fonts     | Archivo and Red Hat Mono, self-hosted through Fontsource               |
| Testing   | Vitest, React Testing Library, user-event, jsdom, Playwright, axe-core |
| Quality   | ESLint (Next.js config), Prettier, `tsc --noEmit`                      |
| CI/CD     | GitHub Actions, GitHub Pages                                           |

## Architecture

```mermaid
flowchart LR
    subgraph Data["src/lib (data & logic)"]
        site[site.ts<br/>profile & links]
        i18n[i18n/<br/>en.ts · pt.ts]
        projects[projects.ts<br/>projects & filters]
        skills[skills.ts]
        tokens[tokens.ts<br/>colors from tokens.css]
    end

    subgraph Routes["src/app (routes)"]
        en["(en)/ → /"]
        pt["(pt)/pt/ → /pt/"]
        meta[sitemap · robots<br/>icon · og.png · 404]
    end

    subgraph UI["src/components"]
        root[RootDocument<br/>html, header, footer]
        home[HomePage<br/>sections, Busbar]
        client[Client components<br/>ThemeToggle · MobileNav · ProjectGrid]
    end

    Data --> UI
    en --> root
    pt --> root
    root --> home
    home --> client
    Routes -- next build --> out[(out/<br/>static files)]
    out -- deploy workflow --> pages[GitHub Pages]
```

Each language is its own route group with a root layout, and both render the same `RootDocument`
and `HomePage` components with a different dictionary. Almost everything is rendered at build time;
only the theme toggle, the mobile menu and the project filter ship JavaScript to the browser.

### Project structure

```text
src/
├── app/
│   ├── (en)/            # English root layout and page → /
│   ├── (pt)/pt/         # Portuguese root layout and page → /pt/
│   ├── og.png/          # Social preview image rendered at build time, and its fonts
│   ├── global-not-found.tsx  # 404 page, in both languages
│   ├── icon.svg         # Favicon
│   ├── robots.ts
│   └── sitemap.ts
├── components/          # Layout, sections and interactive components (+ tests)
├── lib/
│   ├── i18n/            # Locales, typed dictionaries and format helper
│   ├── metadata.ts      # Per-locale SEO metadata
│   ├── projects.ts      # Project data and pure filter helpers
│   ├── skills.ts
│   ├── site.ts          # Name, links and URLs
│   ├── theme.ts         # Theme storage key and pre-paint script
│   └── tokens.ts        # Reads colors from tokens.css at build time
├── styles/
│   ├── tokens.css       # Design tokens: colors, type, space, strokes
│   ├── busbar.css       # The single-line diagram
│   ├── font-fallback.css  # Arial with Archivo's measurements, until the font loads
│   └── globals.css      # Tailwind theme and shared styles
└── test/setup.ts

e2e/a11y.test.ts         # axe-core check of the exported site
```

## Technical decisions

- **Static export over a server.** The site has no per-request data, so building it once and serving
  files from GitHub Pages is free, fast and has nothing to operate. The trade-off is no server
  features (API routes, image optimization), which this site does not need.
- **Theme applied before hydration.** A tiny inline script in `<head>` reads `localStorage` (or the
  system preference) and sets `data-theme` on `<html>` before the page is painted. Colors are CSS
  variables, so components never hard-code one.
- **Each color written once.** `tokens.css` uses `light-dark(light, dark)`. That function needs a
  browser from 2024 on, but the build compiles it to plain custom properties, so older browsers get
  the same colors and no hand-written fallback is needed. The default Tailwind palette is cleared:
  a class for a color outside the tokens does not compile to anything.
- **The busbar is data.** Adding a project to `projects.ts`, or changing its status, updates the
  diagram, the list and the social preview image. A new project is drawn in ink until it gets an
  `--accent-<repository>` color in `tokens.css`. The diagram is a list of links with text, so
  screen readers get the same information.
- **Sources next to the claim.** A project's `source` in `projects.ts` holds the words it proves, the
  repository, the path on `main` and a line copied from the file. Tests check that every completed
  project has one, that the words exist in both languages and that the path is well formed. They do
  not open GitHub, so renaming a cited file means updating its path here.
- **Text that does not move when the font loads.** Until Archivo arrives, the page uses Arial scaled
  to Archivo's measurements, with one ratio per text width, so lines break in the same places.
- **One static page per language.** Instead of detecting the language in the browser, each locale is
  generated at its own URL with its own root layout. This avoids a flash of the wrong language and
  lets search engines index both versions correctly.
- **Serializable dictionaries.** Text templates use `{placeholder}` strings instead of functions, so
  dictionaries can be passed from Server Components to Client Components.
- **Pure logic, tested separately.** Filtering and choosing the filters are pure functions with
  their own unit tests; components are tested through accessible roles and names, the way users
  interact with them.
- **Real `.png` for the social image.** The Open Graph image is served from an `og.png` route so
  static hosts send the correct content type.

## Getting started

Requirements: Node.js 22.22.2+ (in newer major versions, 24.15+ or 26+).

```bash
npm install
npm run dev        # http://localhost:3000
```

## Scripts

| Script                  | Description                                    |
| ----------------------- | ---------------------------------------------- |
| `npm run dev`           | Start the development server                   |
| `npm run build`         | Build the static site into `out/`              |
| `npm run start`         | Serve the exported site locally                |
| `npm run lint`          | Run ESLint                                     |
| `npm run typecheck`     | Type-check the project with `tsc`              |
| `npm test`              | Run unit tests with Vitest                     |
| `npm run test:coverage` | Run tests with a coverage report               |
| `npm run test:a11y`     | Check the built site with axe-core in Chromium |
| `npm run format`        | Format all files with Prettier                 |
| `npm run format:check`  | Check formatting without writing changes       |

## Testing

```bash
npm test                 # run once
npm run test:watch       # watch mode
npm run test:coverage    # with coverage report in coverage/
```

Tests cover the project helpers and data integrity, dictionary parity between languages, the project
filter (including the Portuguese version), the busbar, the theme toggle and the mobile menu.

### Accessibility check

```bash
npx playwright install chromium   # first time only
npm run build
npm run test:a11y
```

This opens the exported site in Chromium and runs the default axe-core rules, color contrast
included, on `/`, `/pt/` and the 404 page in the light and dark themes, at desktop and mobile
widths, and on the open mobile menu. To use a Chromium that is already installed, set
`CHROMIUM_PATH` to its executable.

## Deployment

Every push to `main` triggers two workflows:

- [CI](./.github/workflows/ci.yml): lint, formatting check, type-check, tests with coverage, a
  production build and the accessibility check. Also runs on pull requests.
- [Deploy](./.github/workflows/deploy.yml): runs the tests, builds the static site into `out/` and
  publishes it to GitHub Pages.

In the repository settings, **Pages → Source** must be set to **GitHub Actions**.

## Roadmap

Development history is tracked in [ROADMAP.md](./ROADMAP.md).

## License

[MIT](./LICENSE) © Nicolas Cardenas

---

## Resumo em português

Portfólio pessoal de **Nicolas Cardenas**, feito com Next.js, TypeScript e Tailwind CSS e publicado
como site estático no GitHub Pages, em inglês (`/`) e português (`/pt/`).

**Principais recursos:** tema claro/escuro sem "piscar", duas versões de idioma geradas no build,
projetos desenhados como um diagrama unifilar (um ramal por projeto, com a situação de cada um), um
arquivo do repositório como fonte de cada projeto concluído, filtro de projetos por área,
acessibilidade verificada com axe-core no CI, SEO com imagem de prévia para redes sociais, testes
automatizados com Vitest e Testing Library, CI e deploy automático com GitHub Actions.

**Para rodar localmente:** com Node.js 22.22.2 ou mais (nas séries novas, 24.15+ ou 26+), execute
`npm install` e `npm run dev` e acesse <http://localhost:3000>. Os testes rodam com `npm test` e a
verificação de acessibilidade, com `npx playwright install chromium` (só na primeira vez),
`npm run build` e `npm run test:a11y`.
