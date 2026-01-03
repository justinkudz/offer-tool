import { motion } from 'framer-motion';

export default function ClientBusinessInfo({
  industry,
  onIndustryChange,
  lowestMonthRevenue,
  onLowestMonthRevenueChange,
  averageMonthRevenue,
  onAverageMonthRevenueChange,
  highestMonthRevenue,
  onHighestMonthRevenueChange,
  potentialMonthRevenue,
  onPotentialMonthRevenueChange,
  averageJobSize,
  onAverageJobSizeChange,
  netMargin,
  onNetMarginChange,
  closeRate,
  onCloseRateChange,
  capacity,
  onCapacityChange,
}) {
  const impliedJobsFromAverage = averageMonthRevenue && averageJobSize 
    ? Math.round(averageMonthRevenue / averageJobSize)
    : 0;

  return (
    <div className="space-y-6">
      {/* Industry Selection */}
      <motion.div 
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="bg-gray-900 p-6 rounded-xl shadow-lg border border-gray-800"
      >
        <h2 className="text-2xl font-bold mb-4 text-white">Industry</h2>
        <select
          value={industry || ''}
          onChange={(e) => onIndustryChange(e.target.value)}
          className="w-full px-4 py-3 bg-gray-800 border border-gray-700 rounded-lg text-white focus:outline-none focus:ring-2 focus:ring-purple-600"
        >
          <option value="">Select Industry</option>
          <option value="LANDSCAPING">Landscaping</option>
          <option value="ROOFING">Roofing</option>
          <option value="CLEANING">Cleaning</option>
          <option value="HVAC">HVAC</option>
          <option value="OTHER">Other</option>
        </select>
      </motion.div>

      {/* Revenue Variance */}
      <motion.div 
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="bg-gray-900 p-6 rounded-xl shadow-lg border border-gray-800"
      >
        <h2 className="text-2xl font-bold mb-2 text-white">Revenue Variance</h2>
        <p className="text-sm text-gray-400 mb-4">What's their revenue range?</p>
        
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div>
            <label className="block text-sm font-semibold text-gray-300 mb-2">
              Lowest Month Revenue
            </label>
            <div className="relative">
              <span className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400">£</span>
              <input
                type="number"
                value={lowestMonthRevenue || ''}
                onChange={(e) => onLowestMonthRevenueChange(parseFloat(e.target.value) || 0)}
                className="w-full pl-8 pr-4 py-3 bg-gray-800 border border-gray-700 rounded-lg text-white focus:outline-none focus:ring-2 focus:ring-purple-600"
                placeholder="0"
                min="0"
              />
            </div>
          </div>

          <div>
            <label className="block text-sm font-semibold text-gray-300 mb-2">
              Average Month Revenue
            </label>
            <div className="relative">
              <span className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400">£</span>
              <input
                type="number"
                value={averageMonthRevenue || ''}
                onChange={(e) => onAverageMonthRevenueChange(parseFloat(e.target.value) || 0)}
                className="w-full pl-8 pr-4 py-3 bg-gray-800 border border-gray-700 rounded-lg text-white focus:outline-none focus:ring-2 focus:ring-purple-600"
                placeholder="0"
                min="0"
              />
            </div>
          </div>

          <div>
            <label className="block text-sm font-semibold text-gray-300 mb-2">
              Highest Month Revenue
            </label>
            <div className="relative">
              <span className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400">£</span>
              <input
                type="number"
                value={highestMonthRevenue || ''}
                onChange={(e) => onHighestMonthRevenueChange(parseFloat(e.target.value) || 0)}
                className="w-full pl-8 pr-4 py-3 bg-gray-800 border border-gray-700 rounded-lg text-white focus:outline-none focus:ring-2 focus:ring-purple-600"
                placeholder="0"
                min="0"
              />
            </div>
          </div>

          <div>
            <label className="block text-sm font-semibold text-gray-300 mb-2">
              Potential Month Revenue (if scaled)
            </label>
            <div className="relative">
              <span className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400">£</span>
              <input
                type="number"
                value={potentialMonthRevenue || ''}
                onChange={(e) => onPotentialMonthRevenueChange(parseFloat(e.target.value) || 0)}
                className="w-full pl-8 pr-4 py-3 bg-gray-800 border border-gray-700 rounded-lg text-white focus:outline-none focus:ring-2 focus:ring-purple-600"
                placeholder="0"
                min="0"
              />
            </div>
          </div>
        </div>
      </motion.div>

      {/* Average Job Size */}
      <motion.div 
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="bg-gray-900 p-6 rounded-xl shadow-lg border border-gray-800"
      >
        <h2 className="text-2xl font-bold mb-2 text-white">Average Job Size</h2>
        <div className="relative">
          <span className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400">£</span>
          <input
            type="number"
            value={averageJobSize || ''}
            onChange={(e) => onAverageJobSizeChange(parseFloat(e.target.value) || 0)}
            className="w-full pl-8 pr-4 py-3 bg-gray-800 border border-gray-700 rounded-lg text-white focus:outline-none focus:ring-2 focus:ring-purple-600"
            placeholder="0"
            min="0"
          />
        </div>
        {averageMonthRevenue && averageJobSize && (
          <p className="text-sm text-gray-400 mt-2">
            Implied jobs per month: ~{impliedJobsFromAverage} jobs
          </p>
        )}
      </motion.div>

      {/* Net Margin */}
      <motion.div 
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="bg-gray-900 p-6 rounded-xl shadow-lg border border-gray-800"
      >
        <h2 className="text-2xl font-bold mb-2 text-white">Net Profit Margin</h2>
        <div className="flex justify-between items-center mb-2">
          <label className="block text-sm font-semibold text-gray-300">
            After all costs, what % do they keep?
          </label>
          <span className="text-lg font-bold text-purple-400">
            {netMargin || 0}%
          </span>
        </div>
        <input
          type="range"
          min="0"
          max="100"
          step="1"
          value={netMargin || 0}
          onChange={(e) => onNetMarginChange(parseFloat(e.target.value))}
          className="slider"
        />
        <div className="flex justify-between text-xs text-gray-500 mt-1">
          <span>0%</span>
          <span>100%</span>
        </div>
        {averageJobSize && netMargin && (
          <div className="mt-4 p-4 bg-gradient-to-r from-green-900/30 to-green-800/30 rounded-lg border border-green-600/30">
            <p className="text-center">
              <span className="text-sm text-gray-400">PROFIT PER JOB: </span>
              <span className="text-2xl font-bold text-green-400">
                {new Intl.NumberFormat('en-GB', { style: 'currency', currency: 'GBP', minimumFractionDigits: 0 }).format(averageJobSize * (netMargin / 100))}
              </span>
            </p>
          </div>
        )}
      </motion.div>

      {/* Close Rate */}
      <motion.div 
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="bg-gray-900 p-6 rounded-xl shadow-lg border border-gray-800"
      >
        <h2 className="text-2xl font-bold mb-2 text-white">Close Rate</h2>
        <div className="flex justify-between items-center mb-2">
          <label className="block text-sm font-semibold text-gray-300">
            What % of quotes do they win?
          </label>
          <span className="text-lg font-bold text-purple-400">
            {closeRate || 0}%
          </span>
        </div>
        <input
          type="range"
          min="0"
          max="100"
          step="1"
          value={closeRate || 0}
          onChange={(e) => onCloseRateChange(parseFloat(e.target.value))}
          className="slider"
        />
        <div className="flex justify-between text-xs text-gray-500 mt-1">
          <span>0%</span>
          <span>100%</span>
        </div>
        {closeRate > 0 && (
          <p className="text-sm text-gray-400 mt-2">
            Out of 10 quotes, they win: <span className="text-purple-400 font-bold">{(closeRate / 10).toFixed(1)}</span>
          </p>
        )}
      </motion.div>

      {/* Capacity */}
      <motion.div 
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="bg-gray-900 p-6 rounded-xl shadow-lg border border-gray-800"
      >
        <h2 className="text-2xl font-bold mb-2 text-white">Capacity</h2>
        <p className="text-sm text-gray-400 mb-4">Can they handle more work?</p>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
          {['MAXED_OUT', '+25%', '+50%', '+100%+'].map((option) => (
            <button
              key={option}
              onClick={() => onCapacityChange(option)}
              className={`p-4 rounded-lg border-2 text-center transition-all ${
                capacity === option
                  ? 'border-purple-600 bg-purple-900/30'
                  : 'border-gray-700 hover:border-gray-600 bg-gray-800/50'
              }`}
            >
              <div className="text-sm font-semibold text-white">
                {option === 'MAXED_OUT' ? 'Maxed Out' : option}
              </div>
            </button>
          ))}
        </div>
      </motion.div>
    </div>
  );
}

