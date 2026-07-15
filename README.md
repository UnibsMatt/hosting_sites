# Business Website Generator

A generator platform that scaffolds standalone, production-ready Next.js websites for small businesses (restaurants, cafés, hotels, dentists, lawyers, plumbers, salons, and more). Answer a short set of prompts and get a complete, independently deployable project in `customers/<slug>` — its own Next.js app, Dockerfile, Kubernetes manifests, and CI/CD workflow, with zero runtime dependency on this repository.

> See [docs/SPEC.md](docs/SPEC.md) for the original product/architecture brief this was built from.

## Requirements

- Node.js >= 22
- pnpm 11.13.0 (see `packageManager` in [package.json](package.json))

## Quick start

```bash
pnpm install
pnpm create-business
```

The CLI walks you through:

- Business name, slug, category
- Primary/accent colors and font
- Description, phone, email, address, website, social links
- Opening hours (defaults to Mon–Fri 09:00–18:00, weekends closed, editable)
- Feature sections to include on the homepage (all selected by default)

It then generates the project into `customers/<slug>`, initializes a fresh git repo, and runs `pnpm install` inside it. Progress is reported step by step (creating project, copying template, generating Dockerfile, generating Kubernetes manifests, generating GitHub Actions workflow, creating README).

### Non-interactive generation

Skip the prompts by supplying a JSON config matching the schema in [generator/cli/src/schema.ts](generator/cli/src/schema.ts):

```bash
pnpm --filter @generator/cli run start -- --config path/to/business.json
```

Useful flags:

- `--config <path>` — generate from a JSON file instead of interactive prompts
- `--skip-install` — don't run `pnpm install` in the generated project
- `--skip-git` — don't run `git init` in the generated project

## Root scripts

| Script | Description |
| --- | --- |
| `pnpm create-business` | Run the interactive CLI to scaffold a new customer project |
| `pnpm build` | Build the generator CLI |
| `pnpm lint` | Lint the generator CLI |
| `pnpm typecheck` | Type-check the generator CLI |

## Repository structure

```text
generator/
  cli/                  Interactive CLI (Node + TypeScript + zod + clack/prompts)
    src/schema.ts        Single source of truth for a BusinessConfig
    src/prompts.ts        Interactive prompt flow
    src/generate/         Project generation steps (template copy, content,
                           theme, package.json, Docker, Kubernetes, CI, README)
  templates/
    next-app/            Base Next.js 16 app template copied into every project
  features/              One folder per optional homepage section
    hero/ navbar/ footer/ services/ gallery/ products/ pricing/ portfolio/
    testimonials/ team/ booking/ faq/ opening-hours/ blog/ map/
    contact/ newsletter/
  kubernetes/            EJS templates: Deployment, Service, Ingress, ConfigMap
  github/                EJS template: GitHub Actions CI/CD workflow
customers/
  <slug>/                Generated, standalone Next.js project (git-ignored,
                          not part of the pnpm workspace)
docs/
  SPEC.md                Original product/architecture brief
```

`pnpm-workspace.yaml` deliberately includes only `generator/cli` — generated `customers/*` projects are excluded so they never resolve dependencies from, or couple to, the generator's workspace.

## How generation works

1. **Config** — collected via interactive prompts (`runPrompts`) or loaded from a `--config` JSON file, validated against `businessConfigSchema` (zod).
2. **Scaffold** — the static `templates/next-app` template is copied into `customers/<slug>`, then only the selected feature components are copied in from `generator/features/*`.
3. **Content & theme** — `content/site.config.ts`, `app/page.tsx`, `app/layout.tsx`, and `app/globals.css` are rendered from the config (business content, homepage section order, font, and primary/accent colors as CSS variables).
4. **Packaging** — a standalone `package.json` is generated for the new project (no dependency on the generator or its workspace).
5. **Docker** — a multi-stage Dockerfile and `docker-compose.yml` are rendered from EJS templates, targeting Node 22 with a health check.
6. **Kubernetes** — Deployment, Service, and Ingress manifests (and a ConfigMap where useful) are rendered per project, designed to sit behind an NGINX Ingress Controller and Cloudflare Tunnel, respecting `Host`, `X-Forwarded-Host`, and `X-Forwarded-Proto`.
7. **CI/CD** — a GitHub Actions workflow is generated (install → lint → typecheck → build → build & push Docker image → deploy to Kubernetes).
8. **README** — a customer-specific README is generated inside the new project.
9. **Finish** — `git init` and `pnpm install` run inside the generated project (unless skipped).

## Generated project

Each project in `customers/<slug>` is a fully standalone Next.js 16 + React + TypeScript app styled with Tailwind CSS, `next-themes` (light/dark via CSS variables), and Lucide icons — with its own Dockerfile, `docker-compose.yml`, `package.json`, Kubernetes manifests (`deployment/`), and README. It has no dependency on this generator repository and is meant to be pushed to its own git repository and deployed independently, exposed on its own subdomain (e.g. `<slug>.bligny44.site`) via Cloudflare Tunnel.

## Feature modules

Homepage sections are opt-in and composed in a fixed order (see `FEATURE_DEFINITIONS` in [schema.ts](generator/cli/src/schema.ts)): Services, Gallery, Products, Pricing, Portfolio, Testimonials, Team, Booking, FAQ, Opening hours, Blog, Map, Contact form, Newsletter. Hero, Navbar, and Footer are always included.
