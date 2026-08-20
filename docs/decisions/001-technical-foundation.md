# 001 — Technical foundation

**Status:** Accepted  
**Date:** 2026-08-18

## Context

2AD Renov needs a fast, image-heavy marketing and portfolio website for Rome.
Italian is the primary language and every public content page should also be
available in English. The owner will update the website. Phone and WhatsApp are
the main conversions, with email and a secure quotation form as alternatives.

The initial version should remain understandable to one maintainer and avoid the
operational cost of a database or content management system.

## Decision

Use:

- Next.js App Router and React
- TypeScript with strict checking
- `pnpm` for dependency management
- locale-prefixed routes, using `/it/...` and `/en/...`
- validated local TypeScript or MDX files for services and project case studies
- CSS Modules and global CSS custom properties for design tokens
- Vitest, Testing Library, and Playwright
- Vercel for hosting, previews, image delivery, and the form endpoint

Italian is the canonical authoring language. English entries use the same stable
content IDs and are checked at build time so untranslated or mismatched content
cannot be published accidentally.

## Why

- Next.js supports localized route segments and pre-rendered locale routes.
- Its image component is well suited to a photographic renovation portfolio.
- Local content stays versioned beside the code and requires no extra service or
  database for the owner to manage.
- Vercel offers the least complicated deployment path for this framework and can
  host both the pages and server-side form handling.
- CSS Modules keep styling explicit and locally scoped without requiring a large
  utility-class dependency or framework-specific styling knowledge.

## Consequences

- Content updates initially happen through repository files rather than a visual
  administration screen.
- Every content change receives version history and build validation.
- A CMS can be added later if non-technical editing or frequent project publishing
  becomes more important than keeping the system small.
- The contact form needs an email provider and spam protection before launch;
  those services will be selected separately.
- Deployments depend on Vercel initially, though the application remains portable
  to another compatible Next.js host.

## Alternatives considered

- **Headless CMS:** easier visual editing, but adds accounts, schemas, API
  integration, cost, and another failure point before the content volume warrants it.
- **Static HTML/CSS:** very simple hosting, but bilingual content validation,
  reusable project pages, optimized images, and secure form handling require more
  custom work.
- **Tailwind CSS:** productive for teams already using its conventions, but CSS
  Modules and tokens are easier to read here for a single owner maintaining a
  relatively small bespoke site.
