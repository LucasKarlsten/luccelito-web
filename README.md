# luccelito-web

The source repository for **[luccelito.com](https://luccelito.com)**, my personal developer hub.

## About

A small home for my projects, experiments, and things I'm building.

| Project | Access | Status |
| --- | --- | --- |
| [Dev Hub](https://luccelito.com) | Public | Live |
| [Glyph Studio](https://glyph.luccelito.com) | Public | Live |
| [KarlstensKassen](https://kassen.luccelito.com) | Internal, family access only | Live |

Each application is developed and deployed independently. This repository is dedicated to the **Dev Hub**, not a monorepo for all projects.

## Setup

- **Hosting:** Cloudflare Workers with static assets.
- **Deployment:** Wrangler via GitHub Actions.
- **Infrastructure:** OpenTofu in [luccelito-infra](https://github.com/LucasKarlsten/luccelito-infra).
- **Domain:** [luccelito.com](https://luccelito.com).

The site uses plain HTML and CSS. Pull requests run the homepage checks and a deployment dry run; changes to main trigger production deployment.

## Repository responsibilities

| This repository | `luccelito-infra` |
| --- | --- |
| Developer hub source code | Shared Cloudflare infrastructure |
| Frontend build and tests | OpenTofu configuration and state |
| Wrangler configuration and deployment | Infrastructure CI/CD |

Application deployments and infrastructure changes are managed separately to avoid two tools owning the same resource.

## Local development

With Node.js installed, run:

```sh
npm ci
npm test
npm exec -- wrangler dev
```

The home screen icons are rendered from `public/favicon.svg`. Run `npm run icons` after changing it, and commit the PNG files.

See [DEPLOYMENT.md](DEPLOYMENT.md) for deployment details.
