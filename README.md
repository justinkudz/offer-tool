# SMMA Sales Discovery Calculator

An interactive sales discovery tool for pitching lead generation services to local service businesses. This tool helps SMMA sales teams calculate deal viability, ROI, and recommended offers in real-time during sales calls.

## Features

- **Industry Presets**: Pre-filled defaults for Landscaping, Roofing, Cleaning, HVAC, and custom industries
- **Discovery Questions**: Guided flow through revenue, margins, marketing, and ideal customer sections
- **Real-time Calculations**: Viability scoring, ROI analysis, breakeven calculations, and scenario modeling
- **Recommended Offers**: Auto-generated offer structure with safe guarantee calculations
- **Objection Scripts**: Context-aware responses based on calculated numbers
- **Export Options**: Copy summary, export to PDF, or save for later

## Tech Stack

- React 18
- Vite
- Tailwind CSS
- Framer Motion
- Lucide React (icons)
- jsPDF (for PDF export)

## Getting Started

### Installation

```bash
npm install
```

### Development

```bash
npm run dev
```

### Build

```bash
npm run build
```

## Usage

1. **Select Industry**: Choose an industry to pre-fill default assumptions
2. **Discovery Questions**: Input prospect's revenue, margins, marketing, and ideal customer info
3. **Offer Input**: Enter your planned retainer, ad spend, and contract terms
4. **View Results**: See viability score, ROI calculations, recommended offer, and objection scripts

## Design

Matches the garden room calculator's design system:
- Dark theme (`#0A0A0A` background)
- Purple accents (`#6B5CE7`)
- Inter font family
- Smooth animations with Framer Motion
- Mobile-responsive layout

## Project Structure

```
src/
  components/
    Header.jsx
    IndustrySelector.jsx
    RevenueSection.jsx
    ProfitMarginsSection.jsx
    MarketingSection.jsx
    IdealCustomerSection.jsx
    CapacitySelector.jsx
    OfferInputPanel.jsx
    ResultsDashboard.jsx
    ViabilityScore.jsx
    CalculationBreakdown.jsx
    BreakevenAnalysis.jsx
    RecommendedOffer.jsx
    QualifiedLeadDefinition.jsx
    ScenarioComparison.jsx
    PricingAdjustmentSlider.jsx
    ObjectionScripts.jsx
    SummaryExport.jsx
  utils/
    calculations.js
    industryDefaults.js
  App.jsx
  main.jsx
  index.css
```

## Calculations

All calculation logic is in `src/utils/calculations.js`:
- Profit per job
- Projected leads
- Expected jobs won
- Breakeven analysis
- ROI calculations
- Viability scoring
- Safe guarantee calculations

## Data Persistence

Calculations are saved to localStorage and can be retrieved later. Export functionality allows copying summaries or generating PDFs.

