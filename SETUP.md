# Setup Instructions

## Repository Structure

This repository has been restructured with:
- ✅ Demo/landing page components removed
- ✅ Dashboard is now the home page
- ✅ All code moved to `frontend/` directory
- ✅ New git repository initialized
- ✅ Remote set to `git@github.com:otelliq/Ordel.git`

## Push to GitHub

To push this repository to GitHub:

```bash
# Make sure you have SSH access to GitHub
ssh -T git@github.com

# Push to the new repository
git push -u origin main
```

## Development

To run the development server:

```bash
cd frontend
pnpm dev
```

The application will be available at [http://localhost:3000](http://localhost:3000) and will redirect directly to the dashboard.

## Project Structure

```
ordel-v1-demo/
├── .git/                 # Git repository
├── .gitignore           # Git ignore patterns
├── README.md            # Main documentation
├── SETUP.md            # This file
└── frontend/           # Next.js application
    ├── app/            # App router pages
    │   ├── mvp/       # Application routes
    │   └── page.tsx   # Home (redirects to dashboard)
    ├── components/     # React components
    ├── lib/           # Utilities
    ├── public/        # Static assets
    └── package.json   # Dependencies
```

## What Was Removed

- Landing page components (Hero, BotDemo, UseCases, etc.)
- Waitlist functionality
- Localization (i18n) system
- Language switcher
- Demo/marketing sections

## What Remains

- ✅ Complete dashboard with analytics charts
- ✅ Product management with image uploads
- ✅ Order management system
- ✅ Customer management
- ✅ CSV export functionality
- ✅ Mobile responsive design
- ✅ Dark mode support
- ✅ Toast notifications
