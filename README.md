# Sacha Mairesse · Personal website

[![CI](https://github.com/SachaMrsse/personal-website/actions/workflows/ci.yml/badge.svg)](https://github.com/SachaMrsse/personal-website/actions/workflows/ci.yml)

**Live: [personal-website-woad-nine-vq2ega04es.vercel.app](https://personal-website-woad-nine-vq2ega04es.vercel.app)**

My portfolio and online CV. I'm a business school student (NEOMA, Technology Management) working at the meeting point of startups, tech and venture capital. This site tells that story: where I studied, where I worked, what I built and what I like.

I built it myself with Next.js, to learn front-end development by shipping something real.

## What's on the site

| Page | What you'll find |
| --- | --- |
| Home | A short story in six chapters and my career timeline, 2022 to 2027 |
| Experience | Roles, a hackathon and events, most recent first |
| Education | NEOMA, Epitech, TalTech (Estonia) and Shanghai University |
| Projects | Case studies: Antoo (my startup), a hackathon, a funding pipeline, KPI dashboards and this website |
| What I like | Finance and venture capital, chess, poker, travel, learning |
| About | My path in four parts, one strength, one weakness, what I'm reading |

The whole site is available in **English, French and Chinese** (globe button, top right).

## How it's built

- **Next.js** (App Router) and **TypeScript**, styled with **Tailwind CSS**.
- **Motion** and **GSAP** for the animations, **lucide-react** for the icons.
- **Content is separate from code**: every sentence on the site lives in `content/`, in the three languages. TypeScript refuses to build if a translation is missing.
- **Fully static**: no database, no login, no form. Pages are pre-built and served as plain files.
- **Security headers** on every page (Content Security Policy, HSTS, no framing), set in `next.config.ts`.
- **CI**: on every push, GitHub checks lint, types and the production build. Dependabot proposes security updates every week.
- **Hosting**: Vercel. Every push to `main` is deployed automatically.

## Project structure

```
content/          site text: profile, story, experience, education, projects, likes
public/           images (moodboard frames, organisation logos)
src/app/          one folder per page
src/components/   page sections and shared UI, one component per file
src/lib/          small helpers (sections, dates, moodboard frames)
next.config.ts    security headers and redirects
.github/          CI workflow and Dependabot
```

To change what the site says, edit the files in `content/`: the pages read from there.

## Run it locally

Requires Node.js 22+ and pnpm.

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

## Rights

The code is public so you can read how the site is built. The texts, photos and design are mine: please do not reuse them without asking.

© Sacha Mairesse
