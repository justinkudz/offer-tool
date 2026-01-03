import { motion } from 'framer-motion';
import { formatCurrency, formatPercentage } from '../utils/calculations';

export default function PricingAdjustmentSlider({
  monthlyRetainer,
  onMonthlyRetainerChange,
  monthlyAdSpend,
  onMonthlyAdSpendChange,
  contractLength,
  adjustedResults,
}) {
  const minRetainer = 500;
  const maxRetainer = 2500;
  const minAdSpend = 300;
  const maxAdSpend = 1000;

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5 }}
      className="bg-gray-900 p-6 rounded-xl shadow-lg border border-gray-800"
    >
      <h3 className="text-2xl font-bold mb-4 text-white">Adjust Your Offer</h3>
      <p className="text-sm text-gray-400 mb-6">Drag the sliders to see how pricing affects the deal</p>
      
      {/* Retainer Slider */}
      <div className="mb-6">
        <div className="flex justify-between items-center mb-2">
          <label className="block text-sm font-semibold text-gray-300">
            Retainer
          </label>
          <span className="text-lg font-bold text-purple-400">
            {formatCurrency(monthlyRetainer)}
          </span>
        </div>
        <input
          type="range"
          min={minRetainer}
          max={maxRetainer}
          step={50}
          value={monthlyRetainer || minRetainer}
          onChange={(e) => onMonthlyRetainerChange(parseFloat(e.target.value))}
          className="slider"
        />
        <div className="flex justify-between text-xs text-gray-500 mt-1">
          <span>{formatCurrency(minRetainer)}</span>
          <span>{formatCurrency(maxRetainer)}</span>
        </div>
      </div>

      {/* Ad Spend Slider */}
      <div className="mb-6">
        <div className="flex justify-between items-center mb-2">
          <label className="block text-sm font-semibold text-gray-300">
            Ad Spend
          </label>
          <span className="text-lg font-bold text-purple-400">
            {formatCurrency(monthlyAdSpend)}
          </span>
        </div>
        <input
          type="range"
          min={minAdSpend}
          max={maxAdSpend}
          step={50}
          value={monthlyAdSpend || minAdSpend}
          onChange={(e) => onMonthlyAdSpendChange(parseFloat(e.target.value))}
          className="slider"
        />
        <div className="flex justify-between text-xs text-gray-500 mt-1">
          <span>{formatCurrency(minAdSpend)}</span>
          <span>{formatCurrency(maxAdSpend)}</span>
        </div>
      </div>

      {/* Results Update */}
      {adjustedResults && (
        <div className="mt-6 p-4 bg-gradient-to-r from-purple-900/30 to-purple-800/30 rounded-lg border border-purple-600/30">
          <p className="text-sm text-gray-400 mb-3">At {formatCurrency(monthlyRetainer)} retainer + {formatCurrency(monthlyAdSpend)} ads:</p>
          <div className="space-y-2 text-sm">
            <div className="flex justify-between">
              <span className="text-gray-400">Client ROI (expected):</span>
              <span className={`font-semibold ${adjustedResults.roi >= 0 ? 'text-green-400' : 'text-red-400'}`}>
                {formatPercentage(adjustedResults.roi)}
              </span>
            </div>
            <div className="flex justify-between">
              <span className="text-gray-400">Your Revenue ({contractLength} days):</span>
              <span className="text-white font-semibold">{formatCurrency(adjustedResults.yourRevenue)}</span>
            </div>
            <div className="flex justify-between">
              <span className="text-gray-400">Guarantee you can offer:</span>
              <span className="text-purple-400 font-semibold">{adjustedResults.guarantee} leads</span>
            </div>
          </div>
        </div>
      )}
    </motion.div>
  );
}

