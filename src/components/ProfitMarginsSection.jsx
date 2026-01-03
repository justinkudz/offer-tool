import { motion } from 'framer-motion';

export default function ProfitMarginsSection({
  materialsCostPercent,
  onMaterialsCostPercentChange,
  netMargin,
  onNetMarginChange,
  averageJobSize,
}) {
  const grossMargin = 100 - (materialsCostPercent || 0);
  const grossProfit = averageJobSize && materialsCostPercent
    ? averageJobSize * (grossMargin / 100)
    : 0;
  const profitPerJob = averageJobSize && netMargin
    ? averageJobSize * (netMargin / 100)
    : 0;

  return (
    <motion.div 
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.5 }}
      className="bg-gray-900 p-6 rounded-xl shadow-lg border border-gray-800 hover:border-purple-600/50 transition-colors"
    >
      <h2 className="text-2xl font-bold mb-2 text-white">
        Section B: Profit Margins
      </h2>
      
      {/* Question 5: Materials Cost */}
      <div className="mb-6">
        <div className="flex justify-between items-center mb-2">
          <label className="block text-sm font-semibold text-gray-300">
            On a typical {averageJobSize ? new Intl.NumberFormat('en-GB', { style: 'currency', currency: 'GBP', minimumFractionDigits: 0 }).format(averageJobSize) : '£0'} job, roughly how much goes to materials vs your labour?
          </label>
          <span className="text-lg font-bold text-purple-400">
            {materialsCostPercent || 0}%
          </span>
        </div>
        <input
          type="range"
          min="0"
          max="100"
          step="1"
          value={materialsCostPercent || 0}
          onChange={(e) => onMaterialsCostPercentChange(parseFloat(e.target.value))}
          className="slider"
        />
        <div className="flex justify-between text-xs text-gray-500 mt-1">
          <span>0%</span>
          <span>100%</span>
        </div>
        <div className="mt-4 p-4 bg-gradient-to-r from-purple-900/30 to-purple-800/30 rounded-lg border border-purple-600/30">
          <p className="text-sm text-gray-400 mb-1">Gross margin: <span className="text-purple-400 font-bold">{grossMargin.toFixed(1)}%</span></p>
          {averageJobSize > 0 && (
            <p className="text-sm text-gray-400">
              On a {new Intl.NumberFormat('en-GB', { style: 'currency', currency: 'GBP', minimumFractionDigits: 0 }).format(averageJobSize)} job, gross profit = {new Intl.NumberFormat('en-GB', { style: 'currency', currency: 'GBP', minimumFractionDigits: 0 }).format(grossProfit)}
            </p>
          )}
        </div>
      </div>

      {/* Question 6: Net Profit Margin */}
      <div className="mb-4">
        <div className="flex justify-between items-center mb-2">
          <label className="block text-sm font-semibold text-gray-300">
            After paying for materials, helpers, van, insurance - what do you actually keep from that job?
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
        {profitPerJob > 0 && (
          <div className="mt-4 p-4 bg-gradient-to-r from-green-900/30 to-green-800/30 rounded-lg border border-green-600/30">
            <p className="text-center">
              <span className="text-sm text-gray-400">PROFIT PER JOB: </span>
              <span className="text-2xl font-bold text-green-400">
                {new Intl.NumberFormat('en-GB', { style: 'currency', currency: 'GBP', minimumFractionDigits: 0 }).format(profitPerJob)}
              </span>
            </p>
          </div>
        )}
      </div>
    </motion.div>
  );
}

