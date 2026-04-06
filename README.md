# ⭐ Pocket Money App

A family pocket money tracker where kids earn points by completing tasks and redeem them for rewards — with parent approval.

## Features

- **Kids Management** — Add and remove children from the family
- **Custom Tasks** — Create tasks with configurable point values (e.g. Reading = 10pts, Exercise = 20pts, Tidy Up = 15pts)
- **Custom Rewards** — Define rewards with point costs (e.g. Movie Ticket = 100pts, Lego Toy = 200pts, Pizza = 50pts)
- **Log Points** — Record when a kid completes a task to award them points
- **Reward Redemption** — Kids can claim rewards; the app checks they have enough points
- **Parent Approval** — All reward requests require parent approval before points are deducted
- **Dashboard** — See each kid's weekly score, all-time stats, and recent activity at a glance
- **History & Tally** — View point history filtered by:
  - This week
  - This month
  - All time
  - Per kid or all kids combined

All data is stored locally in the browser using IndexedDB (via Dexie.js) — no server or account needed. Data persists across sessions.

## Prerequisites

- [Node.js](https://nodejs.org/) (v18 or later)
- npm (comes with Node.js)

## Setup

```bash
# Clone or navigate to the project
cd pocket-money-app

# Install dependencies
npm install
```

## Running the App

```bash
# Start the development server
npm run dev
```

Open [http://localhost:5173](http://localhost:5173) in your browser.

## Production Build

```bash
# Build for production
npm run build

# Preview the production build locally
npm run preview
```

The built files will be in the `dist/` folder, ready to deploy to any static hosting.

## Getting Started (First Use)

1. Go to **👧 Kids** — add your children
2. Go to **📋 Tasks** — create tasks with point values
3. Go to **🎁 Rewards** — set up rewards with point costs
4. Go to **✅ Log Points** — select a kid, pick a completed task, and log it
5. When a kid wants a reward, use **✅ Log Points → Claim a Reward**
6. Go to **👍 Approvals** — approve or deny reward requests
7. Check **📊 History** to see weekly/monthly/all-time tallies

## Tech Stack

- **React 19** — UI framework
- **Vite** — Build tool and dev server
- **Dexie.js** — IndexedDB wrapper for persistent local storage
- **React Router** — Client-side navigation

## Data Storage

All data lives in your browser's IndexedDB. Nothing is sent to any server. Clearing browser data will erase the app's data.
