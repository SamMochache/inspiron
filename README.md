# Empowered Technologies website

Corporate website for **Empowered Technologies Limited**, presenting residential and commercial HVAC, refrigeration and technical maintenance services.

## Run locally

```bash
cd frontend
npm install
npm run dev
```

Open the local URL printed by Vite. The root route (`/`) is the actual homepage.

## Technology

- React 18 and TypeScript 5
- Vite 8
- Tailwind CSS 4 (Vite plugin)
- Framer Motion
- Lucide React
- React Router DOM is available in the dependency set; the current app uses a small history-aware route controller.

## Project structure

```text
inspiron/
├── README.md
├── docs/
│   └── PROJECT-STRUCTURE.md
└── frontend/
    ├── index.html
    ├── package.json
    ├── vite.config.ts
    └── src/
        ├── App.tsx
        ├── main.tsx
        ├── pages/
        │   ├── HomePage.tsx
        │   ├── AboutPage.tsx       # ContentPages.tsx exports AboutPage
        │   ├── ServicesPage.tsx
        │   ├── ResidentialPage.tsx
        │   ├── CommercialPage.tsx
        │   ├── ServiceDetailPage.tsx
        │   ├── ContactPage.tsx
        │   └── ContentPages.tsx    # Projects, Process, Privacy and Enquiries
        ├── shared/
        │   ├── components/
        │   ├── site.ts
        │   ├── projects.ts
        │   └── enquiry.ts
        └── styles/
            └── index.css
```

## How the site was assembled

The visual direction and page concepts were first explored as generated design frames. The production implementation has since been moved into a conventional React application: page components live in `src/pages`, reusable interface elements live in `src/shared/components`, shared content/configuration lives in `src/shared`, and global design tokens/styles live in `src/styles`. The generated frame/prototype runtime is not part of the application entry point or production source structure.

The application starts at `src/main.tsx`, renders `App.tsx`, and defaults to the homepage at `/`. Page navigation uses readable paths such as `/about`, `/services`, `/residential`, `/commercial`, `/projects` and `/contact`.

## Content and production readiness

- Keep the supplied company logo unchanged; the website palette is separate and remains provisional until approved.
- Replace concept imagery with approved company photography.
- Replace illustrative portfolio examples with verified work and approved client permissions.
- Confirm the company's contact details and service coverage.
- The privacy page is a publication draft and requires company/legal review.
- The enquiry form has no configured production API. Do not treat a browser-side interaction as a delivered or stored enquiry.
- The staff enquiries screen is a readiness notice, not a functioning authenticated admin system.

## Build

```bash
npm run build
npm run preview
```
