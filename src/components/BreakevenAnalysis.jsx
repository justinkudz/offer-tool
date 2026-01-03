import { motion } from 'framer-motion';
import { CheckCircle, AlertTriangle } from 'lucide-react';
import { formatCurrency } from '../utils/calculations';

export default function BreakevenAnalysis({ analysis }) {
  if (!analysis) return null;

  const buffer = analysis.projectedLeads - analysis.breakevenLeads;
  const safetyMargin = analysis.breakevenLeads > 0
    ? ((analysis.projectedLeads - analysis.breakevenLeads) / analysis.breakevenLeads) * 100
    : 0;
  const isSafe = buffer > 0 && safetyMargin > 20;

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5 }}
      className="bg-gray-900 p-6 rounded-xl shadow-lg border border-gray-800"
    >
      <h3 className="text-2xl font-bold mb-4 text-white">Breakeven Analysis</h3>
      
      <div className="space-y-4">
        <div>
          <h4 className="text-lg font-semibold text-purple-400 mb-3">BREAKEVEN POINT</h4>
          <div className="border-t border-gray-700 pt-3 space-y-2">
            <div className="flex justify-between calculation-display text-sm">
              <span className="text-gray-400">Total Investment:</span>
              <span className="text-white font-semibold">{formatCurrency(analysis.totalInvestment)}</span>
            </div>
            <div className="flex justify-between calculation-display text-sm">
              <span className="text-gray-400">Profit Per Job:</span>
              <span className="text-white font-semibold">{formatCurrency(analysis.profitPerJob)}</span>
            </div>
            <div className="flex justify-between calculation-display text-sm">
              <span className="text-gray-400">Jobs Needed to Breakeven:</span>
              <span className="text-white font-semibold">{analysis.jobsNeeded?.toFixed(1) || 0} jobs</span>
            </div>
            <div className="flex justify-between calculation-display text-sm">
              <span className="text-gray-400">At {analysis.closeRate?.toFixed(0) || 0}% Close Rate:</span>
              <span className="text-white font-semibold">{analysis.breakevenLeads?.toFixed(1) || 0} leads needed</span>
            </div>
          </div>
        </div>

        <div>
          <h4 className="text-lg font-semibold text-purple-400 mb-3">PROJECTION VS BREAKEVEN</h4>
          <div className="border-t border-gray-700 pt-3 space-y-2">
            <div className="flex justify-between calculation-display text-sm">
              <span className="text-gray-400">With {formatCurrency(analysis.totalAdSpend)} ad spend at {formatCurrency(analysis.cplEstimate)} CPL:</span>
            </div>
            <div className="flex justify-between calculation-display text-sm">
              <span className="text-gray-400">Expected Leads:</span>
              <span className="text-white font-semibold">{analysis.projectedLeads || 0}</span>
            </div>
            <div className="flex justify-between calculation-display text-sm">
              <span className="text-gray-400">Buffer vs Breakeven:</span>
              <span className={`font-semibold ${buffer >= 0 ? 'text-green-400' : 'text-red-400'}`}>
                {buffer >= 0 ? '+' : ''}{buffer.toFixed(1)} leads ({safetyMargin.toFixed(0)}% safety margin)
              </span>
            </div>
          </div>
        </div>

        <div className={`mt-4 p-4 rounded-lg border ${
          isSafe
            ? 'bg-green-900/30 border-green-600/50'
            : 'bg-red-900/30 border-red-600/50'
        }`}>
          <div className="flex items-start gap-3">
            {isSafe ? (
              <CheckCircle className="w-5 h-5 text-green-400 flex-shrink-0 mt-0.5" />
            ) : (
              <AlertTriangle className="w-5 h-5 text-red-400 flex-shrink-0 mt-0.5" />
            )}
            <div>
              <p className={`text-sm font-semibold mb-1 ${isSafe ? 'text-green-400' : 'text-red-400'}`}>
                {isSafe ? '✅ Strong buffer - guarantee is safe' : '⚠️ Low buffer - adjust guarantee or pricing'}
              </p>
              <p className="text-xs text-gray-300">
                {isSafe
                  ? `Projected ${analysis.projectedLeads} leads provides ${buffer.toFixed(0)} lead buffer above breakeven.`
                  : `Only ${buffer.toFixed(0)} lead buffer. Consider reducing guarantee or increasing ad spend.`
                }
              </p>
            </div>
          </div>
        </div>
      </div>
    </motion.div>
  );
}

