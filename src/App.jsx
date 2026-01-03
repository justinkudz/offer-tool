import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import Header from './components/Header';
import ClientBusinessInfo from './components/ClientBusinessInfo';
import RetainerComparison from './components/RetainerComparison';
import { INDUSTRY_DEFAULTS } from './utils/industryDefaults';

function App() {
  // Industry
  const [industry, setIndustry] = useState(null);

  // Revenue variance
  const [lowestMonthRevenue, setLowestMonthRevenue] = useState(0);
  const [averageMonthRevenue, setAverageMonthRevenue] = useState(0);
  const [highestMonthRevenue, setHighestMonthRevenue] = useState(0);
  const [potentialMonthRevenue, setPotentialMonthRevenue] = useState(0);

  // Business metrics
  const [averageJobSize, setAverageJobSize] = useState(0);
  const [netMargin, setNetMargin] = useState(0);
  const [closeRate, setCloseRate] = useState(0); // Percentage (0-100)
  const [capacity, setCapacity] = useState(null);
  const [cplEstimate, setCplEstimate] = useState(50); // Default to £50 (conservative)

  // Apply industry defaults
  useEffect(() => {
    if (industry && INDUSTRY_DEFAULTS[industry]) {
      const defaults = INDUSTRY_DEFAULTS[industry];
      if (defaults.netMargin !== null) {
        setNetMargin(defaults.netMargin);
      }
      if (defaults.averageJob !== null) {
        setAverageJobSize(defaults.averageJob);
      }
      if (defaults.closeRate !== null) {
        setCloseRate(defaults.closeRate); // Already a percentage
      }
    }
  }, [industry]);

  return (
    <div className="min-h-screen bg-[#0A0A0A]">
      <Header />
      
      <div className="max-w-7xl mx-auto px-4 py-8">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Left Column - Client Business Info */}
          <div className="lg:col-span-1">
            <ClientBusinessInfo
              industry={industry}
              onIndustryChange={setIndustry}
              lowestMonthRevenue={lowestMonthRevenue}
              onLowestMonthRevenueChange={setLowestMonthRevenue}
              averageMonthRevenue={averageMonthRevenue}
              onAverageMonthRevenueChange={setAverageMonthRevenue}
              highestMonthRevenue={highestMonthRevenue}
              onHighestMonthRevenueChange={setHighestMonthRevenue}
              potentialMonthRevenue={potentialMonthRevenue}
              onPotentialMonthRevenueChange={setPotentialMonthRevenue}
              averageJobSize={averageJobSize}
              onAverageJobSizeChange={setAverageJobSize}
              netMargin={netMargin}
              onNetMarginChange={setNetMargin}
              closeRate={closeRate}
              onCloseRateChange={setCloseRate}
              capacity={capacity}
              onCapacityChange={setCapacity}
            />
          </div>

          {/* Right Column - Retainer Comparison */}
          <div className="lg:col-span-2">
            <RetainerComparison
              averageJobSize={averageJobSize}
              netMargin={netMargin}
              closeRate={closeRate}
              capacity={capacity}
              averageMonthRevenue={averageMonthRevenue}
              cplEstimate={cplEstimate}
              onCplEstimateChange={setCplEstimate}
            />
          </div>
        </div>
      </div>
    </div>
  );
}

export default App;
