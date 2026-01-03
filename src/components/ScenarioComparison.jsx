import { motion } from 'framer-motion';
import { formatCurrency, formatPercentage } from '../utils/calculations';

export default function ScenarioComparison({ scenarios }) {
  if (!scenarios) return null;

  const getColorClass = (value, isROI = false) => {
    if (isROI) {
      if (value >= 20) return 'text-green-400';
      if (value >= 0) return 'text-amber-400';
      return 'text-red-400';
    }
    if (value >= 0) return 'text-white';
    return 'text-red-400';
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5 }}
      className="bg-gray-900 p-6 rounded-xl shadow-lg border border-gray-800 overflow-x-auto"
    >
      <h3 className="text-2xl font-bold mb-4 text-white">Scenario Comparison</h3>
      
      <div className="overflow-x-auto">
        <table className="w-full calculation-display text-sm">
          <thead>
            <tr className="border-b border-gray-700">
              <th className="text-left py-2 pr-4 text-gray-400"></th>
              <th className="text-center py-2 px-4 text-amber-400 font-semibold">PESSIMISTIC</th>
              <th className="text-center py-2 px-4 text-purple-400 font-semibold">EXPECTED</th>
              <th className="text-center py-2 px-4 text-green-400 font-semibold">OPTIMISTIC</th>
            </tr>
          </thead>
          <tbody>
            <tr className="border-b border-gray-800">
              <td className="py-2 pr-4 text-gray-400">Leads Delivered</td>
              <td className="text-center py-2 px-4 text-white">{scenarios.pessimistic.leads}</td>
              <td className="text-center py-2 px-4 text-white">{scenarios.expected.leads}</td>
              <td className="text-center py-2 px-4 text-white">{scenarios.optimistic.leads}</td>
            </tr>
            <tr className="border-b border-gray-800">
              <td className="py-2 pr-4 text-gray-400">Close Rate</td>
              <td className="text-center py-2 px-4 text-white">{formatPercentage(scenarios.pessimistic.closeRate)}</td>
              <td className="text-center py-2 px-4 text-white">{formatPercentage(scenarios.expected.closeRate)}</td>
              <td className="text-center py-2 px-4 text-white">{formatPercentage(scenarios.optimistic.closeRate)}</td>
            </tr>
            <tr className="border-b border-gray-800">
              <td className="py-2 pr-4 text-gray-400">Jobs Won</td>
              <td className="text-center py-2 px-4 text-white">{scenarios.pessimistic.jobsWon}</td>
              <td className="text-center py-2 px-4 text-white">{scenarios.expected.jobsWon}</td>
              <td className="text-center py-2 px-4 text-white">{scenarios.optimistic.jobsWon}</td>
            </tr>
            <tr className="border-b border-gray-800">
              <td className="py-2 pr-4 text-gray-400">Revenue</td>
              <td className={`text-center py-2 px-4 ${getColorClass(scenarios.pessimistic.revenue)}`}>
                {formatCurrency(scenarios.pessimistic.revenue)}
              </td>
              <td className={`text-center py-2 px-4 ${getColorClass(scenarios.expected.revenue)}`}>
                {formatCurrency(scenarios.expected.revenue)}
              </td>
              <td className={`text-center py-2 px-4 ${getColorClass(scenarios.optimistic.revenue)}`}>
                {formatCurrency(scenarios.optimistic.revenue)}
              </td>
            </tr>
            <tr className="border-b border-gray-800">
              <td className="py-2 pr-4 text-gray-400">Their Profit</td>
              <td className={`text-center py-2 px-4 ${getColorClass(scenarios.pessimistic.profit)}`}>
                {formatCurrency(scenarios.pessimistic.profit)}
              </td>
              <td className={`text-center py-2 px-4 ${getColorClass(scenarios.expected.profit)}`}>
                {formatCurrency(scenarios.expected.profit)}
              </td>
              <td className={`text-center py-2 px-4 ${getColorClass(scenarios.optimistic.profit)}`}>
                {formatCurrency(scenarios.optimistic.profit)}
              </td>
            </tr>
            <tr className="border-b border-gray-800">
              <td className="py-2 pr-4 text-gray-400">Less Investment</td>
              <td className="text-center py-2 px-4 text-red-400">
                -{formatCurrency(scenarios.pessimistic.investment)}
              </td>
              <td className="text-center py-2 px-4 text-red-400">
                -{formatCurrency(scenarios.expected.investment)}
              </td>
              <td className="text-center py-2 px-4 text-red-400">
                -{formatCurrency(scenarios.optimistic.investment)}
              </td>
            </tr>
            <tr className="border-t-2 border-gray-700">
              <td className="py-2 pr-4 text-white font-bold">NET TO CLIENT</td>
              <td className={`text-center py-2 px-4 font-bold ${getColorClass(scenarios.pessimistic.netProfit)}`}>
                {formatCurrency(scenarios.pessimistic.netProfit)}
              </td>
              <td className={`text-center py-2 px-4 font-bold ${getColorClass(scenarios.expected.netProfit)}`}>
                {formatCurrency(scenarios.expected.netProfit)}
              </td>
              <td className={`text-center py-2 px-4 font-bold ${getColorClass(scenarios.optimistic.netProfit)}`}>
                {formatCurrency(scenarios.optimistic.netProfit)}
              </td>
            </tr>
            <tr>
              <td className="py-2 pr-4 text-white font-bold">ROI</td>
              <td className={`text-center py-2 px-4 font-bold ${getColorClass(scenarios.pessimistic.roi, true)}`}>
                {formatPercentage(scenarios.pessimistic.roi)}
              </td>
              <td className={`text-center py-2 px-4 font-bold ${getColorClass(scenarios.expected.roi, true)}`}>
                {formatPercentage(scenarios.expected.roi)}
              </td>
              <td className={`text-center py-2 px-4 font-bold ${getColorClass(scenarios.optimistic.roi, true)}`}>
                {formatPercentage(scenarios.optimistic.roi)}
              </td>
            </tr>
          </tbody>
        </table>
      </div>
    </motion.div>
  );
}

