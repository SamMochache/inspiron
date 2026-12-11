# Empowered Technologies website

A multi-page corporate website for **Empowered Technologies Limited**, presenting its residential and commercial HVAC, refrigeration and technical-maintenance services.

The site is designed around a quiet, architectural visual language: generous spacing, editorial typography, restrained limestone and graphite surfaces, fine rules and considered technical imagery. The supplied company logo is intended to remain unchanged; the website's visual palette is separate from the logo artwork.

## Run locally

Requirements: Node.js 20.19+ or 22.12+ (Vite 8 requirement) and npm.

```bash
cd frontend
npm install
npm run dev
```

Vite prints the local development URL. The main entry is a small page directory; individual experiences are available through the multi-page routes below.

## Production build

```bash
npm run build
npm run preview
```

The build output is written to `frontend/dist/`.

## Pages

| Route | Purpose |
| --- | --- |
| `/` | Main page directory / project entry |
| `/pages/home/` | Corporate homepage |
| `/pages/about/` | Company overview and working principles |
| `/pages/services/` | HVAC, refrigeration and maintenance overview |
| `/pages/residential/` | Homeowner service pathway |
| `/pages/commercial/` | Business and facilities service pathway |
| `/pages/projects/` | Portfolio format with clearly labelled illustrative examples |
| `/pages/our-process/` | Consultation-to-handover process |
| `/pages/contact-quote/` | Customer enquiry and quotation form |
| `/pages/privacy-policy/` | Privacy policy publication draft |
| `/pages/enquiries-admin/` | Staff workspace readiness notice; no live records or login |

Additional service-detail and prototype routes are retained for the design workflow.

## Technology

- **React 18** — component-based user interface.
- **TypeScript 5** — typed page props, shared navigation and enquiry data contracts.
- **Vite 8** — development server and multi-page production bundling.
- **Tailwind CSS 4** with the official Vite integration — utility-first styling and design tokens.
- **Framer Motion** — restrained page and component transitions, with reduced-motion support in shared primitives.
- **Lucide React** — interface icons.
- **Radix UI React Icons** — supplementary icon dependency.
- **React Router DOM** — included in the dependency set for future route orchestration; the current production build uses Vite's explicit multi-page HTML entries.
- **date-fns** and **tailwind-merge** — supporting utility dependencies.

There is currently **no application backend, database, authentication provider, email delivery integration, analytics service or file-storage service configured**. The enquiry contract includes client-side validation, but its endpoint is deliberately `null`; form submission cannot be represented as successfully delivered until a real API is implemented and tested.

## Project structure

```text
inspiron/
├── README.md                  # Repository overview and contributor workflow
├── docs/
│   └── PROJECT-STRUCTURE.md   # Architecture and implementation notes
└── frontend/
    ├── index.html             # Local route directory
    ├── package.json
    ├── vite.config.ts         # Explicit multi-page build inputs
    ├── pages/                 # HTML entry points for each public route
    └── src/
        ├── pages/             # Reusable page implementations
        ├── shared/
        │   ├── components/    # Header, footer, layout and UI primitives
        │   ├── site.ts        # Verified company details, navigation and image map
        │   ├── enquiry.ts     # Enquiry types, validation and API contract
        │   └── projects.ts    # Clearly marked portfolio demonstration data
        └── *.frame/           # Magic Patterns canvas adapters retained for design editing
```

## Company content and publication checklist

Some information is intentionally not invented. Before launch, the company should:

1. Supply the original logo file and set `COMPANY.logoSrc` without altering the artwork.
2. Confirm telephone, WhatsApp, email, postal/physical address and service coverage in `src/shared/site.ts`.
3. Replace temporary concept photography with approved company images.
4. Replace illustrative project examples with verified projects and obtain permission to publish client/site details.
5. Review and approve the privacy policy against actual data flows, processors, retention periods and Kenyan legal requirements.
6. Implement and test the enquiry API, file handling, spam controls, notification delivery and secure staff authentication before relying on customer submissions.
7. Run `npm run build` and verify every route on the production host.

## Design and content principles

- Preserve the supplied logo as provided; do not recolour or redraw it.
- Treat the website palette as a separate, provisional design system.
- Keep residential and commercial customer journeys distinct.
- Prefer clear technical explanations and useful next steps over unsupported superlatives.
- Do not publish fabricated testimonials, certifications, client names, statistics or completed-project claims.
- Keep demonstration imagery and portfolio content visibly identified until replaced with approved material.
