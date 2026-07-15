# Business Website Generator Platform — Original Spec

> This document preserves the original product/architecture brief as given, for reference.
> See the root [README.md](../README.md) for the actual, current documentation of what was built.

# Business Website Generator Platform

You are a Principal Software Engineer and Solutions Architect.

Your task is **NOT** to build a business website.

Your task is to build a **Business Website Generator** capable of creating production-ready Next.js applications for any small business.

The generated applications should be completely standalone projects.

The objective is that onboarding a new customer should take only a few minutes.

---

# Goal

Build a repository that acts as a **website generator**.

The repository should generate independent projects for businesses such as:

* Restaurants
* Cafés
* Hotels
* Dentists
* Lawyers
* Plumbers
* Electricians
* Hair salons
* Consultants
* Local shops
* Fitness studios
* Automotive businesses
* Real estate agencies
* Medical practices
* Freelancers

Each generated project should:

* Be a complete Next.js application
* Have its own Docker image
* Be independently deployable
* Have its own Git repository
* Have its own Kubernetes Deployment
* Have its own Kubernetes Service
* Have its own Ingress
* Be exposed via Cloudflare Tunnel
* Be reachable through its own subdomain

The generated project must never depend on the generator repository.

---

# Technology Stack

Generator:

* Node.js
* TypeScript
* pnpm
* Plop.js (or Hygen, or a custom generator—choose the best option and justify it)
* EJS, Handlebars, or another templating engine

Generated project:

* Next.js 16
* React
* TypeScript
* Tailwind CSS
* next-themes
* Lucide Icons
* ESLint
* Prettier
* Docker

---

# Generator Responsibilities

The generator should create an entire project from a small configuration.

Example:

```bash
pnpm create-business
```

The CLI should ask:

Business name

Slug

Business category

Primary color

Accent color

Font

Business description

Phone

Email

Address

Website

Facebook

Instagram

Opening hours

Features to include

Examples:

Gallery

Testimonials

Services

Products

Pricing

Booking section

FAQ

Contact form

Map

Blog

Portfolio

Team

Newsletter

---

# Generated Project

The output should be

```text
customers/

    mario-pizzeria/

        app/

        components/

        content/

        public/

        styles/

        Dockerfile

        docker-compose.yml

        package.json

        next.config.ts

        README.md

        deployment/

            deployment.yaml

            service.yaml

            ingress.yaml

```

The generated project should be a normal Next.js application.

No dependency on the generator.

---

# Repository Structure

The generator repository should look like

```text
generator/

    cli/

    templates/

        next-app/

            app/

            components/

            public/

            ...

    features/

        hero/

        gallery/

        faq/

        products/

        services/

        booking/

        testimonials/

        blog/

        portfolio/

        contact/

    themes/

    scripts/

    kubernetes/

    github/

```

---

# Template System

The website should be assembled from reusable feature modules.

Example:

Hero

Gallery

Testimonials

Contact

FAQ

Pricing

Services

Products

Map

Opening Hours

Portfolio

Blog

Footer

Navbar

The generator should include only the selected modules.

---

# Theme System

Generate themes using design tokens.

Each project should support

Light

Dark

CSS variables

Easy customization

No Tailwind modifications after generation.

---

# Docker

Generate a production-ready Dockerfile.

Requirements:

Multi-stage build

Small image

Node 22

Production optimizations

Health check

---

# Kubernetes

Generate manifests including

Deployment

Service

Ingress

ConfigMap (if useful)

The application will run behind

Cloudflare Tunnel

NGINX Ingress Controller

The application must correctly respect

Host

X-Forwarded-Host

X-Forwarded-Proto

---

# Cloudflare

Generate configuration so the application can be exposed as

```
customer.bligny44.site
```

Do not hardcode domains.

Use placeholders.

Assume wildcard DNS already exists.

---

# CI/CD

Generate GitHub Actions workflows.

Pipeline:

Install

Lint

Type check

Build

Build Docker image

Push image

Deploy to Kubernetes

The deployment should be configurable through environment variables.

---

# Developer Experience

The CLI should create a complete project with

one command.

Example:

```bash
pnpm create-business
```

The output should be

```
✔ Creating project...

✔ Copying template...

✔ Installing dependencies...

✔ Generating Kubernetes manifests...

✔ Generating Dockerfile...

✔ Creating README...

✔ Finished.
```

---

# Code Quality

Use

Strict TypeScript

SOLID principles where appropriate

Clean Architecture where beneficial

Small reusable components

Minimal duplication

Clear folder structure

Readable code

---

# Future Extensions

Architect the generator so it can later support

AI-generated content

AI-generated images

CMS integration

Multi-language

Online booking

Payments

Analytics

CRM integrations

Forms

Blogs

Customer dashboards

without major refactoring.

---

# Deliverables

Generate:

1. Complete repository structure
2. CLI implementation
3. Project generator
4. Feature module system
5. Theme system
6. Docker templates
7. Kubernetes templates
8. GitHub Actions templates
9. Sample generated project
10. Comprehensive documentation

The generated projects should be production-ready, independently deployable, and easy to customize for each customer.

When making architectural decisions, prioritize simplicity, maintainability, scalability, and a smooth developer experience. Explain why key design choices were made, especially around the generator architecture, templating approach, and deployment workflow.
