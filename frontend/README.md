# Empowered Technologies — frontend

React and TypeScript corporate website for Empowered Technologies Limited.

## Requirements

Node.js 20.19+ or 22.12+ and npm (Vite 8 requirement).

## Install and run

```bash
npm install
npm run dev
```

The root URL (`/`) opens the actual Empowered Technologies homepage. The application also supports readable paths: `/about`, `/services`, `/residential`, `/commercial`, `/hvac`, `/refrigeration`, `/maintenance`, `/projects`, `/process`, `/contact`, `/privacy` and `/enquiries`.

## Build and preview

```bash
npm run build
npm run preview
```

## Technology

- React 18 — UI components and rendering.
- TypeScript 5 — typed application and shared contracts.
- Vite 8 — local development and production bundling.
- Tailwind CSS 4 — responsive styling and design tokens.
- Framer Motion — transitions and motion.
- Lucide React — icons.

## Directory layout

```text
src/
├── App.tsx                 # Application routes and navigation
├── main.tsx                # React entry point
├── pages/                  # Named page-level components
├── shared/
│   ├── components/         # Header, footer, layout and reusable UI
│   ├── site.ts             # Company details, navigation and image references
│   ├── projects.ts         # Illustrative portfolio content
│   └── enquiry.ts          # Enquiry validation and API boundary
└── styles/
    └── index.css           # Tailwind entry, theme tokens and global styles
```

## Important boundaries

The application is frontend-only. There is no configured production backend, database, authentication, email delivery, analytics or file storage. The enquiry endpoint remains unset. The staff enquiries route is informational and must not be treated as an authenticated admin panel. The privacy policy requires review against actual company data practices and applicable law. Portfolio sample cards are illustrative, not claims of completed client projects.

The website colour palette is provisional. The supplied logo artwork must be retained unchanged.
