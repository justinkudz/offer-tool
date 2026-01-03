import { motion } from 'framer-motion';
import { formatCurrency, formatPercentage } from '../utils/calculations';

export default function CalculationBreakdown({ breakdown }) {
  if (!breakdown) return null;

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5 }}
      className="bg-gray-900 p-6 rounded-xl shadow-lg border border-gray-800"
    >
      <h3 className="text-2xl font-bold mb-4 text-white">The Math (Show Your Work)</h3>
      
      {/* Client's Current State */}
      <div className="mb-6">
        <h4 className="text-lg font-semibold text-purple-400 mb-3">CLIENT'S CURRENT STATE</h4>
        <div className="border-t border-gray-700 pt-3 space-y-2">
          <div className="flex justify-between calculation-display text-sm">
            <span className="text-gray-400">Monthly Revenue:</span>
            <span className="text-white font-semibold">{formatCurrency(breakdown.monthlyRevenue)}</span>
          </div>
          <div className="flex justify-between calculation-display text-sm">
            <span className="text-gray-400">Jobs Per Month:</span>
            <span className="text-white font-semibold">{breakdown.jobsPerMonth || 0}</span>
          </div>
          <div className="flex justify-between calculation-display text-sm">
            <span className="text-gray-400">Average Job Size:</span>
            <span className="text-white font-semibold">{formatCurrency(breakdown.averageJobSize)}</span>
          </div>
          <div className="flex justify-between calculation-display text-sm">
            <span className="text-gray-400">Net Profit Margin:</span>
            <span className="text-white font-semibold">{formatPercentage(breakdown.netMargin)}</span>
          </div>
          <div className="flex justify-between calculation-display text-sm">
            <span className="text-gray-400">Profit Per Job:</span>
            <span className="text-white font-semibold">{formatCurrency(breakdown.profitPerJob)}</span>
          </div>
          <div className="flex justify-between calculation-display text-sm">
            <span className="text-gray-400">Monthly Profit:</span>
            <span className="text-white font-semibold">{formatCurrency(breakdown.monthlyProfit)}</span>
          </div>
        </div>
      </div>

      {/* Your Offer */}
      <div className="mb-6">
        <h4 className="text-lg font-semibold text-purple-400 mb-3">YOUR OFFER</h4>
        <div className="border-t border-gray-700 pt-3 space-y-2">
          <div className="flex justify-between calculation-display text-sm">
            <span className="text-gray-400">Monthly Retainer:</span>
            <span className="text-white font-semibold">{formatCurrency(breakdown.monthlyRetainer)}</span>
          </div>
          <div className="flex justify-between calculation-display text-sm">
            <span className="text-gray-400">Monthly Ad Spend:</span>
            <span className="text-white font-semibold">{formatCurrency(breakdown.monthlyAdSpend)}</span>
          </div>
          <div className="flex justify-between calculation-display text-sm">
            <span className="text-gray-400">Total Monthly Cost:</span>
            <span className="text-white font-semibold">{formatCurrency(breakdown.totalMonthlyCost)}</span>
          </div>
          <div className="flex justify-between calculation-display text-sm">
            <span className="text-gray-400">Contract Length:</span>
            <span className="text-white font-semibold">{breakdown.contractLength || 0} months</span>
          </div>
          <div className="flex justify-between calculation-display text-sm">
            <span className="text-gray-400">Total Investment:</span>
            <span className="text-white font-semibold">{formatCurrency(breakdown.totalInvestment)}</span>
          </div>
        </div>
      </div>

      {/* Lead Generation Projections */}
      <div className="mb-6">
        <h4 className="text-lg font-semibold text-purple-400 mb-3">LEAD GENERATION PROJECTIONS</h4>
        <div className="border-t border-gray-700 pt-3 space-y-2">
          <div className="flex justify-between calculation-display text-sm">
            <span className="text-gray-400">Ad Spend (90 days):</span>
            <span className="text-white font-semibold">{formatCurrency(breakdown.totalAdSpend)}</span>
          </div>
          <div className="flex justify-between calculation-display text-sm">
            <span className="text-gray-400">Expected CPL:</span>
            <span className="text-white font-semibold">{formatCurrency(breakdown.cplEstimate)}</span>
          </div>
          <div className="flex justify-between calculation-display text-sm">
            <span className="text-gray-400">Projected Leads:</span>
            <span className="text-white font-semibold">{breakdown.projectedLeads || 0} leads</span>
          </div>
          <div className="flex justify-between calculation-display text-sm">
            <span className="text-gray-400">Their Close Rate:</span>
            <span className="text-white font-semibold">{formatPercentage(breakdown.closeRate)}</span>
          </div>
          <div className="flex justify-between calculation-display text-sm">
            <span className="text-gray-400">Expected Jobs Won:</span>
            <span className="text-white font-semibold">{breakdown.expectedJobs || 0} jobs</span>
          </div>
          <div className="flex justify-between calculation-display text-sm">
            <span className="text-gray-400">Revenue Generated:</span>
            <span className="text-white font-semibold">{formatCurrency(breakdown.revenueGenerated)}</span>
          </div>
          <div className="flex justify-between calculation-display text-sm">
            <span className="text-gray-400">Profit Generated:</span>
            <span className="text-white font-semibold">{formatCurrency(breakdown.profitGenerated)}</span>
          </div>
        </div>
      </div>

      {/* ROI Calculation */}
      <div>
        <h4 className="text-lg font-semibold text-purple-400 mb-3">ROI CALCULATION</h4>
        <div className="border-t border-gray-700 pt-3 space-y-2">
          <div className="flex justify-between calculation-display text-sm">
            <span className="text-gray-400">Profit from New Jobs:</span>
            <span className="text-white font-semibold">{formatCurrency(breakdown.profitGenerated)}</span>
          </div>
          <div className="flex justify-between calculation-display text-sm">
            <span className="text-gray-400">Less: Your Fees:</span>
            <span className="text-red-400 font-semibold">-{formatCurrency(breakdown.totalRetainer)}</span>
          </div>
          <div className="flex justify-between calculation-display text-sm">
            <span className="text-gray-400">Less: Ad Spend:</span>
            <span className="text-red-400 font-semibold">-{formatCurrency(breakdown.totalAdSpend)}</span>
          </div>
          <div className="border-t border-gray-700 pt-2 mt-2">
            <div className="flex justify-between calculation-display text-base">
              <span className="text-white font-bold">NET PROFIT TO CLIENT:</span>
              <span className={`font-bold ${breakdown.netProfitToClient >= 0 ? 'text-green-400' : 'text-red-400'}`}>
                {formatCurrency(breakdown.netProfitToClient)}
              </span>
            </div>
          </div>
          <div className="flex justify-between calculation-display text-sm mt-2">
            <span className="text-gray-400">Return on Investment:</span>
            <span className={`font-semibold ${breakdown.roi >= 0 ? 'text-green-400' : 'text-red-400'}`}>
              {formatPercentage(breakdown.roi)}
            </span>
          </div>
          <div className="flex justify-between calculation-display text-sm">
            <span className="text-gray-400">Payback Period:</span>
            <span className="text-white font-semibold">{breakdown.paybackPeriod?.toFixed(1) || 0} months</span>
          </div>
        </div>
      </div>
    </motion.div>
  );
}

