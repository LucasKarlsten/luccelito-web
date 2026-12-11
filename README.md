# luccelito-web

The source repository for **[luccelito.com](https://luccelito.com)**, my personal developer hub.

## About

A small home for my projects, experiments, and things I'm building. The hub will serve as a landing page and a starting point for exploring projects such as:

- **Glyph Studio** — a tool for working with text and terminal-style graphics.
- **Karlstenskassen (Kassen)** — a family meal-planning project.

Each application is developed and deployed independently. This repository is dedicated to the **Dev Hub**, not a monorepo for all projects.

## Planned setup

- **Hosting:** Cloudflare Workers with static assets.
- **Deployment:** Wrangler via GitHub Actions.
- **Infrastructure:** OpenTofu in [luccelito-infra](https://github.com/LucasKarlsten/luccelito-infra).
- **Domain:** [luccelito.com](https://luccelito.com).

The first version uses plain HTML and CSS. The deployment workflow is not configured yet, and the site is not deployed.

## Repository responsibilities

| This repository | `luccelito-infra` |
| --- | --- |
| Developer hub source code | Shared Cloudflare infrastructure |
| Frontend build and tests | OpenTofu configuration and state |
| Wrangler configuration and deployment | Infrastructure CI/CD |

Application deployments and infrastructure changes are managed separately to avoid two tools owning the same resource.

## Status

🚧 **Bootstrap phase** — static landing page and Wrangler configuration are in place; deployment pipeline is next.

## Next steps

1. Validate the minimal developer hub locally.
2. Pin Wrangler and commit the dependency lockfile.
3. Add a GitHub Actions deployment workflow with a scoped Cloudflare token.
4. Publish the first version at `luccelito.com`.
5. Link Glyph Studio and Kassen as they become available.

## Local development

With Node.js installed, run `npx wrangler dev` from the repository root to preview the site. Wrangler is not pinned yet; pinning it and adding a lockfile are required before CI deployment.
