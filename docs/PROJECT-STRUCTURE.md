# Project structure

## Application flow

- `src/main.tsx` imports the global stylesheet and mounts React into `#root`.
- `src/App.tsx` owns the route map, browser-history handling and page selection. The default route is `/` and renders the homepage.
- `src/pages/` contains named page components. Keep route-specific composition here.
- `src/shared/components/` contains reusable site layout, navigation, footer, primitives and content sections.
- `src/shared/` contains company configuration, navigation types, enquiry contracts and project display data.
- `src/styles/index.css` contains Tailwind, design tokens and global styles.

## Design workflow versus application architecture

The first design exploration used generated frame/prototype folders. Those generated folders were not a suitable long-term application architecture. Production page components have been moved into named files under `src/pages/`, and the generated frame/prototype runtime is no longer used by the application entry point. New product code should use conventional names and should not be added to generated folders.

## Adding a page

1. Create a named component in `src/pages/`.
2. Add a readable path to the route map in `src/App.tsx`.
3. Add the corresponding `PageKey` and navigation item in `src/shared/site.ts` if it belongs in the public navigation.
4. Compose existing shared components rather than duplicating headers, footers or layout primitives.
5. Test direct route access, refresh, browser back/forward and mobile layouts.

## Technology

React 18, TypeScript 5, Vite 8, Tailwind CSS 4, Framer Motion and Lucide React.

## Production boundaries

No server-side enquiry API, database, staff authentication, mail provider or file storage is configured. Add these as separately designed server capabilities. A staff-only interface must enforce authorisation on the server, not merely hide a route. Verify all company facts, contact details, image rights, portfolio claims and privacy language before launch.
