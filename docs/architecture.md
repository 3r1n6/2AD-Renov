# Architecture and engineering conventions

## Principles

1. Each fact has one authoritative source.
2. Feature-specific code stays with its feature.
3. Pages compose sections; sections compose small UI primitives.
4. Business rules remain separate from presentation.
5. Abstractions are introduced only after a recurring pattern is understood.
6. Accessibility, security, SEO, and performance are implementation requirements.

## Selected foundation

- **Application framework:** Next.js App Router
- **Language:** TypeScript with strict checking
- **UI:** React with project-owned components
- **Styling:** CSS Modules plus global CSS design tokens
- **Content:** validated local TypeScript/MDX content, organized by locale
- **Localization:** locale-prefixed routes for Italian and English
- **Deployment:** Vercel
- **Package manager:** pnpm
- **Testing:** Vitest and Testing Library; Playwright for critical journeys

This foundation is recorded in `docs/decisions/001-technical-foundation.md`.

## Proposed source layout

The exact route directory may change with the selected framework.

```text
src/
├── app/                  # Routes, layouts, metadata, and server endpoints
├── components/
│   ├── ui/               # Generic design-system primitives
│   ├── layout/           # Header, navigation, footer
│   └── sections/         # Reusable page sections
├── features/
│   ├── contact/          # Quote form schema, UI, and delivery behavior
│   ├── portfolio/        # Galleries and project presentation
│   └── services/         # Service-specific presentation and behavior
├── content/              # Structured, version-controlled content
│   ├── it/               # Canonical Italian content
│   └── en/               # English translations
├── config/               # Company, navigation, SEO, and integration settings
├── lib/                  # External services and shared infrastructure
├── styles/               # Tokens and global styles
├── types/                # Types shared across multiple features
└── utils/                # Small pure utilities

public/
└── images/
    ├── projects/
    ├── services/
    └── brand/

docs/
└── decisions/            # Short architecture decision records
```

## Naming

- Components and their files: `PascalCase`
- Variables, functions, hooks, and folders: `camelCase` unless the framework has a routing convention
- Constants: descriptive `camelCase`; reserve uppercase for true environment-level constants
- Boolean names: start with `is`, `has`, `can`, or `should`
- Event handlers: start with `handle`; callback props start with `on`
- Avoid ambiguous names such as `data`, `item`, `box`, or `helper` when a domain name exists

## Component boundaries

- A page owns route-level data and composes sections.
- A section represents a meaningful block such as a hero or project grid.
- A UI primitive is business-agnostic and reusable.
- A feature owns its validation, state, domain types, and feature-only components.
- Do not move a component into a shared directory until it has more than one real consumer.

## Data and content

- Store company contact details in one typed configuration object.
- Store services and projects as validated structured content.
- Never repeat phone numbers, addresses, or integration identifiers in components.
- Keep secrets in environment variables validated at application startup.
- Separate public environment values from server-only secrets.
- Keep Italian and English entries aligned through common IDs and shared schemas.
- Do not silently fall back to Italian on an English URL; missing translations
  should be found during validation.

## Styling

- Start with named design tokens for color, typography, spacing, radius, shadow, and layout width.
- Prefer component variants over one-off styling overrides.
- Use a mobile-first responsive strategy.
- Respect reduced-motion preferences.
- Do not encode semantic meaning with color alone.

## Quality gates

Every proposed change should pass:

1. Formatter check
2. Linter
3. Strict type check
4. Relevant unit/component tests
5. Production build

Critical journeys should also receive browser-level tests:

- Primary navigation
- Quote form validation and successful submission
- Phone and WhatsApp actions
- Language switching, if localization is included

## Documentation

- README: setup, commands, environment variables, and deployment
- Project brief: product scope and unresolved questions
- Decision records: important choices and their consequences
- Comments: explain non-obvious reasons or constraints, not line-by-line behavior
- Environment example: names and descriptions only, never real secrets

## Version control

- Keep commits focused on one coherent change.
- Use imperative commit subjects, for example `Add project content schema`.
- Do not commit generated builds, local environment files, or secrets.
- Review dependency additions for purpose, maintenance, and bundle impact.
