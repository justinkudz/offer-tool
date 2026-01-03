import { motion } from 'framer-motion';
import { CheckCircle, AlertTriangle, XCircle } from 'lucide-react';
import { formatCurrency, formatPercentage } from '../utils/calculations';

const RETAINER_OPTIONS = [1200, 1500, 2000];
const AD_SPEND_PER_DAY = 20;
const CONTRACT_DAYS = 90;
const TOTAL_AD_SPEND = AD_SPEND_PER_DAY * CONTRACT_DAYS; // £1800
const DEFAULT_CPL = 50; // Default CPL estimate (conservative)

export default function RetainerComparison({
  averageJobSize,
  netMargin,
  closeRate,
  capacity,
  averageMonthRevenue,
  cplEstimate,
  onCplEstimateChange,
}) {
  // Close rate is now a percentage (0-100)
  const closeRatePercent = closeRate || 0;
  const profitPerJob = averageJobSize && netMargin 
    ? averageJobSize * (netMargin / 100)
    : 0;
  
  const cpl = cplEstimate || DEFAULT_CPL;

  const calculateRetainerViability = (monthlyRetainer, averageMonthRevenue) => {
    const totalRetainer = monthlyRetainer * 3; // 3 months
    const totalInvestment = totalRetainer + TOTAL_AD_SPEND;
    
    // Calculate average monthly profit from revenue
    const averageMonthlyProfit = averageMonthRevenue && netMargin
      ? averageMonthRevenue * (netMargin / 100)
      : 0;
    
    // How many jobs needed to breakeven
    const jobsNeeded = profitPerJob > 0 ? totalInvestment / profitPerJob : 0;
    
    // How many leads needed (based on close rate)
    const leadsNeeded = closeRatePercent > 0 
      ? Math.ceil(jobsNeeded / (closeRatePercent / 100))
      : 0;
    
    // Calculate projected leads and delivery capacity
    const projectedLeads = Math.floor(TOTAL_AD_SPEND / cpl);
    const maxDeliverable = Math.floor(projectedLeads * 0.9);
    
    // Calculate delivery risk (headroom between breakeven and max deliverable)
    const headroom = maxDeliverable - leadsNeeded;
    const headroomRatio = leadsNeeded > 0 ? headroom / leadsNeeded : 0;
    
    // Calculate viability score
    let viabilityScore = 0;
    
    // Profit vs retainer (40 points)
    if (monthlyRetainer > 0 && averageMonthlyProfit > 0) {
      const profitRatio = averageMonthlyProfit / monthlyRetainer;
      if (profitRatio >= 2) viabilityScore += 40;
      else if (profitRatio >= 1.5) viabilityScore += 30;
      else if (profitRatio >= 1) viabilityScore += 20;
      else if (profitRatio >= 0.7) viabilityScore += 10;
    }
    
    // Capacity (20 points)
    if (capacity === '+100%+') viabilityScore += 20;
    else if (capacity === '+50%') viabilityScore += 15;
    else if (capacity === '+25%') viabilityScore += 10;
    
    // Close rate (20 points) - assume industry average is 30%
    const industryCloseRate = 30;
    if (closeRatePercent >= industryCloseRate * 1.2) viabilityScore += 20;
    else if (closeRatePercent >= industryCloseRate) viabilityScore += 15;
    else if (closeRatePercent >= industryCloseRate * 0.8) viabilityScore += 10;
    else viabilityScore += 5;
    
    // Job size viability (20 points) - assume minimum viable is £1000
    const minViableJobSize = 1000;
    if (averageJobSize >= minViableJobSize * 1.5) viabilityScore += 20;
    else if (averageJobSize >= minViableJobSize) viabilityScore += 15;
    else if (averageJobSize >= minViableJobSize * 0.7) viabilityScore += 10;
    else viabilityScore += 5;
    
    // Delivery Risk (20 points) - based on headroom between breakeven and max deliverable
    if (headroomRatio >= 1.0) viabilityScore += 20; // Can deliver 2x breakeven
    else if (headroomRatio >= 0.5) viabilityScore += 15; // 50% buffer
    else if (headroomRatio >= 0.25) viabilityScore += 10; // 25% buffer
    else viabilityScore += 0; // Tight margin - risky
    
    // CORRECTED: Guarantee should be BELOW breakeven with a safety buffer
    // Buffer protects YOU - if you hit guarantee, client is close to breakeven
    // If you overdeliver, client is profitable and happy
    const BUFFER_MULTIPLIER = 0.85; // 15% safety margin
    const safeGuarantee = Math.min(
      Math.floor(leadsNeeded * BUFFER_MULTIPLIER), // Breakeven - 15% buffer
      maxDeliverable // Can't exceed what we can deliver
    );
    
    // Flag if breakeven is tight (less than 25% headroom)
    const isTightMargin = headroomRatio < 0.25;
    const isAtMaxDeliverable = safeGuarantee >= maxDeliverable;
    
      return {
      monthlyRetainer,
      totalRetainer,
      totalInvestment,
      jobsNeeded,
      leadsNeeded,
      viabilityScore: Math.min(100, Math.max(0, viabilityScore)),
      safeGuarantee,
      projectedLeads,
      averageMonthlyProfit,
      isAtMaxDeliverable,
      isTightMargin,
      maxDeliverable,
      headroom,
      headroomRatio,
    };
  };

  const comparisons = RETAINER_OPTIONS.map(retainer => 
    calculateRetainerViability(retainer, averageMonthRevenue)
  );
  const bestOption = comparisons.reduce((best, current) => 
    current.viabilityScore > best.viabilityScore ? current : best
  );

  const getScoreColor = (score) => {
    if (score >= 70) return 'text-green-400';
    if (score >= 50) return 'text-amber-400';
    return 'text-red-400';
  };

  const getScoreBg = (score) => {
    if (score >= 70) return 'from-green-900/30 to-green-800/30 border-green-600/50';
    if (score >= 50) return 'from-amber-900/30 to-amber-800/30 border-amber-600/50';
    return 'from-red-900/30 to-red-800/30 border-red-600/50';
  };

  if (!averageJobSize || !netMargin || !closeRate) {
    return (
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="bg-gray-900 p-6 rounded-xl shadow-lg border border-gray-800"
      >
        <p className="text-gray-400 text-center">Enter client business info to see retainer comparison</p>
      </motion.div>
    );
  }

  return (
    <div className="space-y-6">
      {/* Fixed Ad Spend Info */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="bg-gradient-to-br from-purple-900/30 to-purple-800/30 p-6 rounded-xl shadow-lg border-2 border-purple-600/50"
      >
        <h3 className="text-xl font-bold mb-4 text-white">Ad Spend & CPL Settings</h3>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 text-sm mb-4">
          <div>
            <span className="text-gray-400">Per Day:</span>
            <span className="text-white font-bold ml-2">{formatCurrency(AD_SPEND_PER_DAY)}</span>
          </div>
          <div>
            <span className="text-gray-400">Contract:</span>
            <span className="text-white font-bold ml-2">{CONTRACT_DAYS} days</span>
          </div>
          <div>
            <span className="text-gray-400">Total Ad Spend:</span>
            <span className="text-purple-400 font-bold ml-2">{formatCurrency(TOTAL_AD_SPEND)}</span>
          </div>
          <div>
            <label className="text-gray-400 block mb-1">CPL Estimate:</label>
            <div className="relative">
              <span className="absolute left-2 top-1/2 -translate-y-1/2 text-gray-400 text-xs">£</span>
              <input
                type="number"
                value={cpl || DEFAULT_CPL}
                onChange={(e) => onCplEstimateChange && onCplEstimateChange(parseFloat(e.target.value) || DEFAULT_CPL)}
                className="w-full pl-6 pr-2 py-1 bg-gray-800 border border-gray-700 rounded text-white text-sm focus:outline-none focus:ring-1 focus:ring-purple-600"
                min="20"
                max="100"
                step="5"
              />
            </div>
          </div>
        </div>
        {cpl && (
          <div className="text-xs text-gray-400">
            Projected Leads: ~{Math.floor(TOTAL_AD_SPEND / cpl)} leads (at £{cpl} CPL) | Max Deliverable: ~{Math.floor((TOTAL_AD_SPEND / cpl) * 0.9)} leads (90% conservative)
          </div>
        )}
      </motion.div>

      {/* Retainer Options Comparison */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {comparisons.map((comparison, index) => {
          const isBest = comparison.monthlyRetainer === bestOption.monthlyRetainer;
          
          return (
            <motion.div
              key={comparison.monthlyRetainer}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.1 }}
              className={`bg-gray-900 p-6 rounded-xl shadow-lg border-2 ${
                isBest 
                  ? 'border-purple-600 bg-purple-900/20' 
                  : 'border-gray-800'
              }`}
            >
              {isBest && (
                <div className="mb-4 p-2 bg-purple-600/20 rounded-lg text-center">
                  <span className="text-purple-400 font-bold text-sm">⭐ RECOMMENDED</span>
                </div>
              )}
              
              <div className="text-center mb-4">
                <h3 className="text-3xl font-black text-purple-400 mb-2">
                  {formatCurrency(comparison.monthlyRetainer)}/mo
                </h3>
                <p className="text-sm text-gray-400">× 3 months</p>
              </div>

              <div className={`bg-gradient-to-br ${getScoreBg(comparison.viabilityScore)} p-4 rounded-lg border mb-4`}>
                <div className="text-center">
                  <div className={`text-4xl font-black mb-1 ${getScoreColor(comparison.viabilityScore)}`}>
                    {comparison.viabilityScore.toFixed(0)}/100
                  </div>
                  <p className="text-xs text-gray-300">Viability Score</p>
                </div>
              </div>

              <div className="space-y-3 text-sm">
                <div className="flex justify-between">
                  <span className="text-gray-400">Total Retainer:</span>
                  <span className="text-white font-semibold">{formatCurrency(comparison.totalRetainer)}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-400">+ Ad Spend:</span>
                  <span className="text-white font-semibold">{formatCurrency(TOTAL_AD_SPEND)}</span>
                </div>
                <div className="border-t border-gray-700 pt-2 flex justify-between">
                  <span className="text-gray-300 font-semibold">Total Investment:</span>
                  <span className="text-white font-bold">{formatCurrency(comparison.totalInvestment)}</span>
                </div>
                
                <div className="mt-4 pt-4 border-t border-gray-700">
                  <p className="text-xs text-gray-400 mb-2">To Breakeven:</p>
                  <div className="space-y-1">
                    <div className="flex justify-between">
                      <span className="text-gray-400">Jobs Needed:</span>
                      <span className="text-white">{comparison.jobsNeeded.toFixed(1)}</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-gray-400">Leads Needed:</span>
                      <span className="text-white font-semibold">{comparison.leadsNeeded}</span>
                    </div>
                  </div>
                </div>

                <div className="mt-4 pt-4 border-t border-gray-700 bg-purple-900/20 p-3 rounded-lg">
                  <p className="text-xs text-purple-300 font-semibold mb-1">SAFE GUARANTEE:</p>
                  <p className="text-2xl font-black text-purple-400 text-center">
                    {comparison.safeGuarantee} leads
                  </p>
                  <p className="text-xs text-gray-400 text-center mt-1">or full refund</p>
                  {comparison.isTightMargin && (
                    <p className="text-xs text-red-400 text-center mt-2 font-semibold">
                      ⚠️ HIGH RISK: Only {comparison.headroom} lead buffer ({Math.round(comparison.headroomRatio * 100)}%)
                    </p>
                  )}
                  {comparison.isAtMaxDeliverable && !comparison.isTightMargin && (
                    <p className="text-xs text-amber-400 text-center mt-2">
                      ⚠️ At delivery limit
                    </p>
                  )}
                </div>
              </div>
            </motion.div>
          );
        })}
      </div>

      {/* Recommendation Summary */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="bg-gradient-to-br from-purple-900/30 to-purple-800/30 p-6 rounded-xl shadow-lg border-2 border-purple-600/50"
      >
        <h3 className="text-2xl font-bold mb-4 text-white">Recommendation</h3>
        <div className="space-y-3">
          <p className="text-white">
            <span className="font-semibold">Best Option:</span> {formatCurrency(bestOption.monthlyRetainer)}/month retainer
          </p>
          <p className="text-gray-300">
            <span className="font-semibold">Your Guarantee:</span> "{bestOption.safeGuarantee} qualified leads in 90 days or full refund of {formatCurrency(bestOption.totalRetainer)} retainer"
          </p>
          <p className="text-gray-300">
            <span className="font-semibold">Client Investment:</span> {formatCurrency(bestOption.totalInvestment)} total ({formatCurrency(bestOption.monthlyRetainer)}/mo × 3 months + {formatCurrency(TOTAL_AD_SPEND)} ad spend)
          </p>
          <p className="text-gray-300">
            <span className="font-semibold">Breakeven:</span> Client needs {bestOption.leadsNeeded} leads at {formatPercentage(closeRatePercent)}% close rate = {bestOption.jobsNeeded.toFixed(1)} jobs
          </p>
          {bestOption.isTightMargin && (
            <p className="text-red-400 mt-2">
              <span className="font-semibold">⚠️ WARNING:</span> Only {bestOption.headroom} lead buffer ({Math.round(bestOption.headroomRatio * 100)}%) - high delivery risk
            </p>
          )}
        </div>
      </motion.div>
    </div>
  );
}

