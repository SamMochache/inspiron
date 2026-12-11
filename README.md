# Inspiron — Empowered Technologies website

Inspiron is the source repository for the corporate website of **Empowered Technologies Limited**, a technical services business focused on heating, ventilation, air-conditioning (HVAC), refrigeration and maintenance for residential and commercial environments.

The project is intended to communicate the company's services clearly, help homeowners and business customers find the right service pathway, and provide a considered route to request an assessment or quotation.

## Product direction

The website uses an architectural-luxury visual direction: calm editorial layouts, generous whitespace, restrained limestone and graphite tones, precise typography and technical imagery. The company's supplied logo remains a separate brand asset and should be used unchanged. The website palette is a distinct design decision and remains provisional until approved.

The information architecture is organised around the customer journey:

- **Understand the company:** Home and About.
- **Choose the service context:** Residential or Commercial.
- **Explore technical capabilities:** HVAC, Refrigeration and Maintenance.
- **Build confidence:** Process and Projects.
- **Take action:** Contact & Quote.
- **Support transparency:** Privacy Policy.

## Getting started

See [frontend/README.md](frontend/README.md) for the complete setup, scripts, routes, technology inventory and publication checklist.

```bash
cd frontend
npm install
npm run dev
```

## Technology at a glance

React 18, TypeScript 5, Vite 8, Tailwind CSS 4, Framer Motion and Lucide React. The current implementation is a frontend-only, multi-page Vite application. No production enquiry backend, database, authentication or notification service is configured yet.

## Repository map

- `frontend/pages/` — HTML entry documents for the multi-page site.
- `frontend/src/pages/` — reusable React page implementations.
- `frontend/src/shared/components/` — shared navigation, footer, layout, content primitives and process timeline.
- `frontend/src/shared/` — company configuration, navigation, enquiry contract and demonstration portfolio data.
- `frontend/src/*.frame/` — generated Magic Patterns adapters retained to keep the visual design workflow available.
- `docs/PROJECT-STRUCTURE.md` — architecture decisions and future implementation boundaries.

## Development principles

1. Keep page content and reusable UI separate.
2. Keep company facts in one verified configuration source.
3. Never invent company contact details, certifications, clients, testimonials or project outcomes.
4. Clearly label demonstration content and temporary concept imagery.
5. Do not imply an enquiry was sent or stored until a working backend confirms it.
6. Build staff tools only with server-side authentication and authorisation; hiding a route is not access control.
7. Keep changes on feature branches and submit them through pull requests.

## Status

The site has a working visual foundation and distinct customer-facing page prototypes. The About, Projects, Process, Privacy and Enquiries Admin screens have been completed as frontend experiences, with explicit boundaries where company verification, legal review or backend implementation is still required.
