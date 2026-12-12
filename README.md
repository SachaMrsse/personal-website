# Sacha Mairesse · Portfolio

[![CI](https://github.com/SachaMrsse/portfolio/actions/workflows/ci.yml/badge.svg)](https://github.com/SachaMrsse/portfolio/actions/workflows/ci.yml)

Personal portfolio and online CV, in English and French. Built with Next.js, TypeScript and Tailwind CSS.

## Run locally

Requires Node.js and [pnpm](https://pnpm.io).

```bash
pnpm install
pnpm dev        # http://localhost:3000
```

Other commands:

```bash
pnpm build      # production build
pnpm start      # serve the production build
pnpm lint       # ESLint
pnpm typecheck  # TypeScript
```

## Structure

```
content/          site text: profile, experience, education, projects, likes
public/           images (moodboard frames, organisation logos)
src/app/          one folder per page
src/components/   page sections and shared UI
src/lib/          small helpers
next.config.ts    security headers and redirects
.github/          CI: lint, type-check and build on every push
```

To change what the site says, edit the files in `content/`: the pages read from there.

## Rights

The code is public so you can read how the site is built. The texts, photos and design are mine: please do not reuse them without asking.

© Sacha Mairesse
