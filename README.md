# Ordel

> WhatsApp order automation dashboard (frontend MVP) — manage orders, products, customers, and basic settings from a modern Next.js admin UI.

## What this repo contains

This repository currently focuses on the **frontend MVP** (mock data / UI-first), located under `frontend/`.

The dashboard includes pages for:

- **Dashboard analytics** (revenue / orders / segments)
- **Orders** list + details + status updates
- **Customers** management + segmentation
- **Settings** (placeholders for WhatsApp providers, team, notifications, etc.)
- Auth/onboarding pages (MVP flows)

> Backend + real WhatsApp ingestion can be connected later. The MVP is designed to be “API-ready”.

## Quick start

### Prerequisites
- Node.js (20+ recommended)
- pnpm (recommended) or npm

### Run locally

```bash
cd frontend
pnpm install
pnpm dev
```

Open:
- http://localhost:3000

## Docs

- Setup notes: `SETUP.md`
- Frontend detailed docs:
  - `frontend/README.md`
  - `frontend/MVP_README.md`
  - `frontend/MVP_ENHANCEMENTS.md`
  - `frontend/VERCEL_POSTGRES_SETUP.md`

## Tech stack (frontend)

- Next.js (see exact version in `frontend/package.json`)
- React
- TypeScript
- Tailwind CSS + shadcn/ui
- Recharts (charts)
- Framer Motion (animations)

## Repository structure

```text
.
├── README.md
├── SETUP.md
└── frontend/
    ├── app/
    ├── components/
    ├── lib/
    ├── public/
    ├── package.json
    └── ...
```

## License

MIT
