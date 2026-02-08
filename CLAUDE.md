# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Commands

```bash
npm run dev          # Dev server with Turbopack (http://localhost:3000)
npm run build        # Production build (also validates all static generation)
npm run start        # Serve production build
```

No test runner or linter is configured.

## Architecture

This is a **Next.js 15 App Router** blog with static generation from Markdown files. No database, no API routes, no external CMS — all content lives in `_posts/` as Markdown with YAML frontmatter.

### Internationalization

Posts are organized by locale in `_posts/en/` and `_posts/id/` (English and Indonesian). The `Locale` type (`"en" | "id"`) is defined in `src/lib/api.ts`. Routes follow the pattern `/posts/[locale]/[slug]`. Translation availability is checked with `hasTranslation()` and surfaced via a language switcher in the table of contents sidebar.

### Content Pipeline

1. `src/lib/api.ts` reads markdown files from `_posts/[locale]/` using `gray-matter` for frontmatter parsing
2. `src/lib/markdownToHtml.ts` converts markdown to HTML via `remark`/`remark-html`, injects heading IDs, and extracts a table of contents (h2-h4)
3. `src/lib/readingTime.ts` estimates reading time at 200 WPM after stripping markdown syntax
4. All posts are statically generated at build time via `generateStaticParams()`

### Key Frontmatter Fields

```yaml
title, excerpt, coverImage, date, author (name + picture), ogImage (url)
```

### Routing

- `/` — Homepage with hero post + recent stories carousel (max 4)
- `/posts` — Grid listing with search and pagination (9 per page)
- `/posts/[locale]/[slug]` — Individual post with TOC sidebar

### Styling

Tailwind CSS v3 with `class`-based dark mode. Neobrutalism aesthetic (bold borders, box shadows, high contrast). Markdown content is styled via CSS Modules in `markdown-styles.module.css`.

### Theme Switching

`theme-switcher.tsx` persists preference to localStorage (`nextjs-blog-starter-theme`). A `NoFOUCScript` is injected into `<head>` in `layout.tsx` to prevent flash of wrong theme on load.

### Path Alias

`@/*` maps to `./src/*` (configured in tsconfig.json).
