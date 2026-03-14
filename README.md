# PetFeed Smart Dashboard — Rocky

Smart IoT Pet Feeding Dashboard Prototype with 4 interactive dashboards: Real-Time Monitoring, Analytics & Visualization, Schedule & Control, and Intelligent Decision Support.

---

## Prerequisites

Install **Node.js** (version 18 or higher) before running this project.

### Download Node.js

1. Go to [https://nodejs.org](https://nodejs.org)
2. Download the **LTS** version (recommended)
3. Run the installer — keep all default settings, click **Next** through everything
4. Restart your computer after installation

### Verify Installation

Open **Command Prompt** or **Terminal** and run:

```bash
node --version
npm --version
```

You should see version numbers (e.g., `v20.x.x` and `10.x.x`). If you get an error, restart your computer and try again.

---

## Setup & Run

### Option 1: One-Click Launch (Windows)

1. Double-click **`Start-Dashboard.bat`**
2. Wait for dependencies to install (first time only, takes 1-2 minutes)
3. The browser will open automatically at `http://localhost:3000/smart-pet-feeder/`

### Option 2: Manual Setup (Windows / Mac / Linux)

**Step 1** — Open a terminal in the project folder:

- **Windows**: Open the project folder in File Explorer, click the address bar, type `cmd`, press Enter
- **Mac/Linux**: Open Terminal, then `cd` to the project folder

**Step 2** — Install dependencies (first time only):

```bash
npm install
```

**Step 3** — Start the development server:

```bash
npm run dev
```

**Step 4** — Open your browser and go to:

```
http://localhost:3000/smart-pet-feeder/
```

---

## Navigating the Dashboard

The sidebar has 4 sections:

| Dashboard | URL Path | What It Shows |
|-----------|----------|---------------|
| **Real-Time Monitor** | `/smart-pet-feeder/monitoring` | Live sensor gauges, pet presence, device status — updates every 3 seconds |
| **Analytics** | `/smart-pet-feeder/analytics` | Consumption trends, heatmaps, weekly comparisons — use filters to explore |
| **Schedule & Control** | `/smart-pet-feeder/schedule` | Feed Now button, schedule timeline, portion settings, mode toggle |
| **Decision Support** | `/smart-pet-feeder/decisions` | ML classification, confidence meter, recommendations — click "Apply" to auto-navigate |

---

## Stopping the Server

- Press `Ctrl + C` in the terminal window
- Or close the terminal window

---

## Troubleshooting

| Problem | Solution |
|---------|----------|
| `node` is not recognized | Install Node.js from [nodejs.org](https://nodejs.org) and restart your computer |
| `npm install` fails | Delete the `node_modules` folder and `package-lock.json` file, then run `npm install` again |
| Port 3000 is already in use | Close other applications using port 3000, or change the port in `vite.config.js` |
| Blank page in browser | Make sure the URL is `http://localhost:3000/smart-pet-feeder/` (with the trailing slash) |
| Charts not rendering | Hard refresh the browser with `Ctrl + Shift + R` |

---

## Tech Stack

- **React 18** — UI components
- **Vite** — Build tool and dev server
- **Tailwind CSS** — Styling
- **Recharts** — Charts and visualizations
- **React Router v6** — Page navigation
- **Lucide React** — Icons

---

## Project Structure

```
Prototype/
├── Start-Dashboard.bat        # One-click launcher (Windows)
├── package.json               # Dependencies
├── vite.config.js             # Vite configuration
├── tailwind.config.js         # Tailwind CSS configuration
├── index.html                 # Entry HTML
├── Sources/                   # Design specification documents
│   ├── Component_1_...md      # Real-Time Monitoring spec
│   ├── Component_2_...md      # Analytics spec
│   ├── Component_3_...md      # Schedule & Control spec
│   └── Component_4_...md      # Decision Support spec
└── src/
    ├── main.jsx               # App entry point
    ├── index.css              # Global styles
    ├── App.jsx                # Root component with routing
    ├── data/
    │   └── simulatedData.js   # Simulated sensor & feeding data
    ├── components/
    │   └── Layout.jsx         # Sidebar navigation & app shell
    └── pages/
        ├── MonitoringDashboard.jsx   # Dashboard 1
        ├── AnalyticsDashboard.jsx    # Dashboard 2
        ├── ScheduleDashboard.jsx     # Dashboard 3
        └── DecisionDashboard.jsx     # Dashboard 4
```
