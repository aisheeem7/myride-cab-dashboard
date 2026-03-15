# MyRide Analytics Dashboard 

A high-performance, real-time cab analytics dashboard built with **Next.js 15**, **Tailwind CSS**, and **Leaflet**. **MyRide** provides deep insights into fleet operations, demand heatmaps, and revenue metrics, mirroring the transparency of open-data transit portals.

## Features

- **Real-time KPI Tracking**: Live counters for Total Rides, Acceptance Rates, and Revenue.
- **Interactive Demand Heatmap**: Visual identification of high-demand zones (Howrah Station, Sector V, etc.) with wait-time analytics.
- **Geospatial Visualization**: Live vehicle tracking and density mapping using `react-leaflet`.
- **Time-Series Analytics**: Ride frequency breakdown by hour and vehicle type (Bike, Auto, Cab).
- **Responsive Design**: Fully optimized for Desktop, Tablet, and Mobile views.

## Tech Stack

- **Framework**: [Next.js 15 (App Router)](https://nextjs.org/)
- **Styling**: [Tailwind CSS](https://tailwindcss.com/)
- **UI Components**: [shadcn/ui](https://ui.shadcn.com/)
- **Charts**: [Recharts](https://recharts.org/)
- **Maps**: [Leaflet.js](https://leafletjs.com/)
- **Icons**: [Lucide React](https://lucide.dev/)

## Project Structure

```text
my-ride/
├── app/                # Next.js App Router (Pages & Layout)
├── components/
│   ├── dashboard/      # MyRide specific features (Maps, Charts, KPIs)
│   └── ui/             # Reusable shadcn base components
├── hooks/              # Custom hooks for live data polling
├── lib/
│   ├── utils.ts        # Tailwind CSS merging utility
│   └── mock-data/      # Preprocessed datasets (CSV/JSON)
└── public/             # Static assets (logos, map markers)
