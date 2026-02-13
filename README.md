<div align="center">

# ITC Cooling Plant Digital Twin

### AI-Powered Energy Optimization Platform

[![React](https://img.shields.io/badge/React-18.2-61DAFB?style=for-the-badge&logo=react&logoColor=white)](https://react.dev)
[![Vite](https://img.shields.io/badge/Vite-5.0-646CFF?style=for-the-badge&logo=vite&logoColor=white)](https://vitejs.dev)
[![Tailwind CSS](https://img.shields.io/badge/Tailwind-3.4-06B6D4?style=for-the-badge&logo=tailwindcss&logoColor=white)](https://tailwindcss.com)
[![Framer Motion](https://img.shields.io/badge/Framer_Motion-10.16-FF0055?style=for-the-badge&logo=framer&logoColor=white)](https://www.framer.com/motion/)

<br />

> **A real-time, non-intrusive AI optimization system that delivers 10%+ guaranteed energy savings for industrial cooling plants — powered by Model Predictive Control (MPC) with neural network-based digital twin technology.**

<br />

[Features](#-features) · [Tech Stack](#-tech-stack) · [Getting Started](#-getting-started) · [Architecture](#-architecture) · [Screenshots](#-dashboard-sections)

</div>

---

## The Problem

Industrial cooling plants account for **30–50%** of a facility's total energy consumption. Traditional rule-based controls leave significant energy on the table due to:

- Static setpoints that don't adapt to changing conditions
- Sub-optimal chiller staging and load distribution
- Oversized pump and tower operations during partial loads
- No predictive capability for weather or occupancy shifts

## The Solution

This Digital Twin dashboard visualizes an **AI-powered supervisory layer** that sits on top of existing BMS infrastructure — requiring **zero physical modifications** — and continuously optimizes every controllable parameter in real time.

| Metric | Value |
|--------|-------|
| **Annual Energy Monitored** | 2,410,612 kWh |
| **Guaranteed Savings (Phase I)** | 10%+ |
| **Projected Annual Savings** | ₹23.7 Lakh (~$28,500) |
| **CO₂ Reduction** | 193+ tons/year |
| **Phase II Potential** | 15–25% total savings |
| **Payback Period** | 12–18 months |

---

## ✦ Features

### Real-Time Monitoring
Live-updating KPI cards tracking **total power, cooling output, system efficiency, chilled water temperature, savings rate, annual savings, CO₂ reduction,** and **AI optimization potential** — all refreshing every 2 seconds with animated transitions.

### Interactive Plant Schematic
A fully animated SVG process flow diagram showing:
- **3× York YMC2 Chillers** with individual power, load bars, and status
- **Primary & Condenser Water Pumps** with rotating animations and flow rates
- **9× Cooling Towers** with spinning fans and water drop particles
- **Animated flow particles** through chilled and condenser water loops
- **Live temperature labels** across supply and return lines

### Energy Analytics
Tabbed chart interface powered by Recharts:
- **24-Hour Power Trend** — Baseline vs AI-optimized consumption
- **Efficiency Tracking** — Real-time kW/TR with optimal reference line
- **Energy Breakdown** — Component-level donut chart with annual cost analysis

### AI Optimization Engine
Transparent view into the MPC algorithm pipeline:
1. **Data Collection** — Real-time sensor integration from BMS/IoT
2. **Digital Twin Prediction** — ANN model forecasts system behavior
3. **Global Optimization** — Minimizes kW/TR across all controllable variables
4. **Setpoint Command** — Automatic implementation via BMS

Active optimization parameters include **CHWST, CWST, Chilled Water ΔT,** and **Chiller Staging** — each with live current vs. optimal comparison and individual savings contribution.

### Financial Projections & ROI
- **Interactive savings calculator** with adjustable savings rate slider (10–25%)
- **12-month forecast** with seasonal adjustment factors
- **5-year cumulative projection** with GWh energy saved overlay
- **ROI summary** — Payback period, 10-year NPV (₹1.5+ Crore), Phase II upside

### Implementation Timeline
Detailed project roadmap across two phases:
- **Phase I** — Non-Intrusive AI (6 months): Setup → Digital Twin Development → Shadow Run → Autonomous Deployment → Performance Monitoring
- **Phase II** — Physical Tuning: VPF Optimization, Waterside Economizer Study, Targeted Retrofits

---

## ⚡ Tech Stack

| Layer | Technology | Purpose |
|-------|-----------|---------|
| **UI Framework** | React 18.2 | Component-based architecture with hooks |
| **Build Tool** | Vite 5.0 | Lightning-fast HMR & optimized production builds |
| **Styling** | Tailwind CSS 3.4 | Utility-first CSS with custom design tokens |
| **Charts** | Recharts 2.10 | Responsive, composable data visualizations |
| **Animations** | Framer Motion 10.16 | Physics-based animations & layout transitions |
| **Icons** | Lucide React 0.303 | Consistent, tree-shakeable SVG icons |
| **CSS Processing** | PostCSS + Autoprefixer | Cross-browser compatibility |

---

## 🚀 Getting Started

### Prerequisites

- **Node.js** ≥ 16.0
- **npm** ≥ 7.0

### Installation

```bash
# Clone the repository
git clone https://github.com/shibinsp/ITC_digital_twin.git

# Navigate to the project
cd ITC_digital_twin

# Install dependencies
npm install

# Start the development server
npm run dev
```

The app will open automatically at **http://localhost:3000**

### Build for Production

```bash
# Create an optimized production build
npm run build

# Preview the production build locally
npm run preview
```

---

## 🏗 Architecture

```
src/
├── components/
│   ├── Header.jsx              # Navigation bar with live system status
│   ├── KPICards.jsx             # 8 animated performance metric cards
│   ├── PlantSchematic.jsx       # Interactive SVG cooling plant diagram
│   ├── EnergyCharts.jsx         # Tabbed chart interface (3 views)
│   ├── EquipmentStatus.jsx      # Equipment monitoring & health cards
│   ├── AIOptimization.jsx       # MPC algorithm & parameter controls
│   ├── SavingsProjection.jsx    # Financial ROI & savings calculator
│   └── ProjectTimeline.jsx      # Implementation roadmap & phases
├── hooks/
│   └── useSimulatedData.js      # Centralized real-time data engine
├── App.jsx                      # Tab navigation & page layout
├── main.jsx                     # Application entry point
└── index.css                    # Glass morphism & glow effects
```

### Data Flow

```
useSimulatedData (Custom Hook)
  ├── Real-Time Data ──────── updates every 2s ──→ KPICards, Header, PlantSchematic
  ├── Trend Data ──────────── updates every 60s ─→ EnergyCharts
  ├── Monthly Projections ─── seasonal adjusted ─→ SavingsProjection
  └── Base Configuration ──── static reference ──→ All Components
```

The `useSimulatedData` hook generates realistic, time-varying operational data with:
- **Load factor modeling** — Higher loads during business hours (85–95%), reduced off-peak (60–75%)
- **Gaussian noise injection** — ±3–10% variation across all sensor readings
- **Seasonal adjustment** — Monthly factors from 0.8 (winter) to 1.0 (summer)
- **Equipment modeling** — Individual chiller, pump, and tower characteristics

---

## 🎨 Design System

The UI uses a **dark glass morphism** aesthetic built on custom Tailwind tokens:

| Token | Color | Usage |
|-------|-------|-------|
| `itc-primary` | `#0f172a` | Base backgrounds |
| `itc-accent` | `#3b82f6` | Primary actions & power metrics |
| `itc-success` | `#10b981` | Savings & positive indicators |
| `itc-cool` | `#06b6d4` | Cooling & efficiency metrics |
| `itc-energy` | `#8b5cf6` | Energy & AI indicators |
| `itc-warning` | `#f59e0b` | Warnings & attention items |
| `itc-danger` | `#ef4444` | Critical alerts |

Visual effects include multi-layer glass cards with backdrop blur, animated gradient text, glowing borders, pulsing status indicators, and spring-physics transitions.

---

## 📊 Dashboard Sections

| Section | Description |
|---------|-------------|
| **Overview** | KPIs + Plant Schematic + Energy Charts — the operational command center |
| **Equipment** | Detailed status of all chillers, pumps, cooling towers, and system health |
| **AI Optimization** | MPC algorithm visualization, active optimizations, and predicted savings |
| **Savings & ROI** | Interactive financial projections with 5-year cumulative analysis |
| **Project Timeline** | Phase I & II implementation roadmap with milestone tracking |

---

## 📐 Equipment Specifications

| Equipment | Model / Spec | Quantity | Capacity |
|-----------|-------------|----------|----------|
| Chillers | York YMC2-S1389AA | 3 | 400 kW each |
| Primary CHW Pumps | VFD Equipped | 3 (2+1) | ~26 kW total |
| Condenser Water Pumps | VFD Equipped | 3 (2+1) | ~32 kW total |
| Cooling Towers | Induced Draft | 9 (6+3) | ~9 kW total |

---

## 🤝 Contributing

Contributions are welcome! Please feel free to submit a Pull Request.

1. Fork the repository
2. Create your feature branch (`git checkout -b feature/amazing-feature`)
3. Commit your changes (`git commit -m 'Add amazing feature'`)
4. Push to the branch (`git push origin feature/amazing-feature`)
5. Open a Pull Request

---

## 📄 License

This project is proprietary software developed for ITC Limited's cooling plant optimization initiative.

---

<div align="center">

**Built with precision for industrial energy optimization**

*Delivering guaranteed savings through AI-powered digital twin technology*

</div>
