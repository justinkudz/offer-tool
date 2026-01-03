import { motion } from 'framer-motion';
import { formatCurrency } from '../utils/calculations';

export default function RecommendedOffer({ offer }) {
  if (!offer) return null;

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5 }}
      className="bg-gradient-to-br from-purple-900/30 to-purple-800/30 p-6 rounded-xl shadow-2xl border-2 border-purple-600/50"
    >
      <h3 className="text-2xl font-bold mb-4 text-white">RECOMMENDED OFFER</h3>
      
      <div className="space-y-4">
        <div className="flex justify-between items-center">
          <span className="text-gray-300">Monthly Retainer:</span>
          <span className="text-white font-bold text-lg">{formatCurrency(offer.monthlyRetainer)}</span>
        </div>
        <div className="flex justify-between items-center">
          <span className="text-gray-300">Ad Spend:</span>
          <span className="text-white font-bold text-lg">{formatCurrency(offer.monthlyAdSpend)}/month (paid to Meta)</span>
        </div>
        <div className="flex justify-between items-center">
          <span className="text-gray-300">Contract:</span>
          <span className="text-white font-bold text-lg">{offer.contractLength} days</span>
        </div>
        
        <div className="border-t border-purple-600/30 pt-4 mt-4">
          <div className="bg-purple-900/50 p-4 rounded-lg border border-purple-600/30">
            <p className="text-sm font-semibold text-purple-300 mb-2">GUARANTEE:</p>
            <p className="text-xl font-bold text-white mb-1">{offer.guaranteedLeads} qualified leads</p>
            <p className="text-sm text-gray-300">or full retainer refund</p>
          </div>
        </div>

        {offer.includedFree && offer.includedFree.length > 0 && (
          <div className="border-t border-purple-600/30 pt-4">
            <p className="text-sm font-semibold text-purple-300 mb-2">Included FREE:</p>
            <ul className="space-y-1">
              {offer.includedFree.map((item, index) => (
                <li key={index} className="text-sm text-gray-300 flex items-center gap-2">
                  <span className="text-green-400">✓</span>
                  {item}
                </li>
              ))}
            </ul>
          </div>
        )}

        {offer.optionalAddOns && offer.optionalAddOns.length > 0 && (
          <div className="border-t border-purple-600/30 pt-4">
            <p className="text-sm font-semibold text-purple-300 mb-2">Optional Add-On:</p>
            <ul className="space-y-1">
              {offer.optionalAddOns.map((item, index) => (
                <li key={index} className="text-sm text-gray-300">
                  {item}
                </li>
              ))}
            </ul>
          </div>
        )}

        <div className="border-t border-purple-600/30 pt-4 mt-4 space-y-2">
          <div className="flex justify-between">
            <span className="text-gray-300">Total Monthly:</span>
            <span className="text-white font-bold">{formatCurrency(offer.totalMonthly)}</span>
          </div>
          <div className="flex justify-between">
            <span className="text-gray-300">Total {offer.contractLength}-Day:</span>
            <span className="text-purple-400 font-bold text-lg">{formatCurrency(offer.totalInvestment)}</span>
          </div>
        </div>

        {offer.guaranteeLogic && (
          <div className="mt-4 p-3 bg-gray-900/50 rounded-lg border border-gray-700">
            <p className="text-xs text-gray-400 leading-relaxed">
              {offer.guaranteeLogic}
            </p>
          </div>
        )}
      </div>
    </motion.div>
  );
}

