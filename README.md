# Binsight

Binsight is a responsive waste operations dashboard for monitoring connected bins across a campus. It provides live fill-level visibility, collection priorities, sensor status, and bin-level search and filtering.

**Live app:** [https://binsight-mr18qhheu-webss.vercel.app/](https://binsight-mr18qhheu-webss.vercel.app/)

## Features

- Campus-wide bin status and average fill-level metrics
- Critical, attention, and healthy bin classifications
- Priority alerts with acknowledgment actions
- Search and filter controls for the bin network
- Fill activity chart with selectable time ranges
- Sensor, battery, update, and collection status views
- Responsive desktop and mobile navigation

## Tech Stack

- Next.js 16
- React 19
- TypeScript
- Tailwind CSS 4
- Lucide React
- Vercel Analytics

## Getting Started

### Prerequisites

- Node.js 20 or later
- pnpm

### Installation

```bash
pnpm install
```

### Development

```bash
pnpm dev
```

Open [http://localhost:3000](http://localhost:3000) in a browser.

### Production Build

```bash
pnpm build
pnpm start
```

## Project Structure

```text
app/
  layout.tsx       Application metadata and root layout
  page.tsx         Operations dashboard
  globals.css      Global and responsive styles
components/
  ui/              Reusable interface components
lib/
  utils.ts         Shared utilities
public/            Icons and static assets
```

## Deployment

The application is deployed on Vercel at [https://binsight-mr18qhheu-webss.vercel.app/](https://binsight-mr18qhheu-webss.vercel.app/).
