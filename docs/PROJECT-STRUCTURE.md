# Project structure and implementation notes

## Why the repository is organised this way

The initial export placed page components inside generated, opaque Magic Patterns frame directories. That kept the canvas export self-contained, but made it difficult to discover page implementations, review ownership or add new routes consistently.

The current structure introduces a conventional `src/pages/` area for authored page implementations while retaining the generated frame directories as thin integration points. This avoids breaking the existing design-canvas workflow and the current Vite multi-page HTML entries.

## Runtime flow

1. Each route has an HTML document in `frontend/pages/<route>/index.html`.
2. Vite includes every document explicitly in `vite.config.ts` for production output.
3. Existing generated frame entry modules mount the corresponding page module into the route's `#root` element.
4. Authored pages compose shared components from `src/shared/components/`.
5. Company facts, navigation, image references and enquiry contracts are centralised in `src/shared/`.

The main root `index.html` is a route directory for local development and should not be confused with the public homepage route at `/pages/home/`.

## Source responsibilities

### `src/pages/`
Page-level React compositions. Keep route-specific content here; move repeated visual patterns into shared components only when there is a genuine reuse case.

### `src/shared/components/`
Reusable site shell, header, footer, content primitives, FAQs, process timeline and section patterns. Shared components should receive navigation and content through typed props rather than hardcoding route behaviour.

### `src/shared/site.ts`
Single source of truth for verified company identity, contact details, navigation and image references. Unknown company information stays `null` until confirmed.

### `src/shared/enquiry.ts`
Typed enquiry payload, browser validation, file constraints and the API boundary. The endpoint is intentionally unset. A production implementation must revalidate on the server and provide spam protection, secure storage and notification handling.

### `src/shared/projects.ts`
Illustrative portfolio examples. These demonstrate content layout only and must not be presented as completed company work.

### `src/*.frame/`
Generated Magic Patterns integration adapters. Retain these until the canvas workflow is no longer needed; authored product pages should not be placed in these generated folders going forward.

## Technology choices

- Vite provides a fast local development server and explicit multi-page bundling.
- React provides composable page and interface components.
- TypeScript defines the navigation and enquiry contracts.
- Tailwind CSS supplies the design tokens and responsive utility styling.
- Framer Motion adds restrained transitions while shared primitives respect reduced-motion preferences.
- Lucide React provides interface iconography.

The repository does not currently contain a backend service, database schema, authentication implementation, email integration or object storage configuration. Those should be introduced as separately designed and tested capabilities, not simulated in the browser.

## Adding a page

1. Add the route HTML document under `pages/<route>/index.html`.
2. Add the HTML file as a named input in `vite.config.ts`.
3. Implement the React page in `src/pages/`.
4. Add the route to `PageKey`, `NAV` or service navigation where appropriate.
5. Use `SiteShell` and shared primitives for consistent navigation and visual rhythm.
6. Test direct navigation and refresh on the production host; configure host rewrites only if the deployment platform requires them.

## Production readiness boundaries

- Confirm company identity, logo, contacts, operating areas and service claims.
- Replace concept imagery and approve image rights.
- Publish only verified project case studies.
- Obtain legal review of the privacy notice and confirm the real data lifecycle.
- Implement a server-side enquiry endpoint and test validation, attachment handling, rate limiting, spam rejection, notification delivery and retention.
- Protect staff-only tools with server-side authentication and authorisation.
- Add automated build checks and route smoke tests to CI.
