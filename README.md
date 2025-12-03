# Ordel

WhatsApp Order Automation System

## Project Structure

```
.
├── frontend/          # Next.js frontend application
│   ├── app/          # App router pages
│   ├── components/   # React components
│   ├── lib/          # Utility functions
│   └── public/       # Static assets
└── README.md
```

## Frontend

The frontend is built with Next.js 16, React 19, and TypeScript.

### Getting Started

```bash
cd frontend
pnpm install
pnpm dev
```

Open [http://localhost:3000](http://localhost:3000) to view the dashboard.

### Features

- 📊 **Dashboard**: Real-time analytics with charts for revenue, orders, and customer segments
- 📦 **Product Management**: Product catalog with detailed views and stock tracking
- 🛒 **Order Management**: Order processing from WhatsApp messages
- 👥 **Customer Management**: Customer database with segmentation
- 📱 **Mobile Responsive**: Fully responsive design for all screen sizes
- 📤 **Export**: CSV export functionality for orders and products
- 🎨 **Dark Mode**: Built-in theme support

### Tech Stack

- **Framework**: Next.js 16 (App Router)
- **UI**: React 19, Tailwind CSS, shadcn/ui
- **Charts**: Recharts
- **Animation**: Framer Motion
- **TypeScript**: Full type safety

## License

MIT
