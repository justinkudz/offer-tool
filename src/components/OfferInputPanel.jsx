import { motion } from 'framer-motion';

export default function OfferInputPanel({
  monthlyRetainer,
  onMonthlyRetainerChange,
  monthlyAdSpend,
  onMonthlyAdSpendChange,
  contractLength,
  onContractLengthChange,
  cplEstimate,
  onCplEstimateChange,
  addOns,
  onAddOnsChange,
  aiVoiceCallerPrice,
  onAiVoiceCallerPriceChange,
  brandingIncluded,
  onBrandingIncludedChange,
  crmSetupPrice,
  onCrmSetupPriceChange,
}) {
  const handleAddOnToggle = (addOnId) => {
    onAddOnsChange(
      addOns.includes(addOnId)
        ? addOns.filter(id => id !== addOnId)
        : [...addOns, addOnId]
    );
  };

  const totalMonthlyCost = monthlyRetainer + monthlyAdSpend;
  const totalInvestment = totalMonthlyCost * contractLength;

  return (
    <motion.div 
      initial={{ opacity: 0, x: 20 }}
      whileInView={{ opacity: 1, x: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.5 }}
      className="lg:sticky lg:top-4 bg-gradient-to-br from-gray-900 to-black text-white p-4 md:p-6 rounded-xl shadow-2xl border border-gray-800 hover:border-purple-600/50 transition-colors"
    >
      <h3 className="text-xl font-bold mb-4 text-white">Your Offer Inputs</h3>
      
      {/* Monthly Retainer */}
      <div className="mb-4">
        <label className="block text-sm font-semibold text-gray-300 mb-2">
          Monthly Retainer
        </label>
        <div className="relative">
          <span className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400">£</span>
          <input
            type="number"
            value={monthlyRetainer || ''}
            onChange={(e) => onMonthlyRetainerChange(parseFloat(e.target.value) || 0)}
            className="w-full pl-8 pr-4 py-3 bg-gray-800 border border-gray-700 rounded-lg text-white focus:outline-none focus:ring-2 focus:ring-purple-600 focus:border-transparent"
            placeholder="0"
            min="0"
          />
        </div>
      </div>

      {/* Ad Spend */}
      <div className="mb-4">
        <label className="block text-sm font-semibold text-gray-300 mb-2">
          Ad Spend (client pays)
        </label>
        <div className="relative">
          <span className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400">£</span>
          <input
            type="number"
            value={monthlyAdSpend || ''}
            onChange={(e) => onMonthlyAdSpendChange(parseFloat(e.target.value) || 0)}
            className="w-full pl-8 pr-4 py-3 bg-gray-800 border border-gray-700 rounded-lg text-white focus:outline-none focus:ring-2 focus:ring-purple-600 focus:border-transparent"
            placeholder="0"
            min="0"
          />
        </div>
      </div>

      {/* Contract Length */}
      <div className="mb-4">
        <label className="block text-sm font-semibold text-gray-300 mb-2">
          Contract Length (months)
        </label>
        <input
          type="number"
          value={contractLength || ''}
          onChange={(e) => onContractLengthChange(parseInt(e.target.value) || 0)}
          className="w-full px-4 py-3 bg-gray-800 border border-gray-700 rounded-lg text-white focus:outline-none focus:ring-2 focus:ring-purple-600 focus:border-transparent"
          placeholder="0"
          min="1"
        />
      </div>

      {/* CPL Estimate */}
      <div className="mb-6">
        <label className="block text-sm font-semibold text-gray-300 mb-2">
          Expected CPL
        </label>
        <div className="relative">
          <span className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400">£</span>
          <input
            type="number"
            value={cplEstimate || ''}
            onChange={(e) => onCplEstimateChange(parseFloat(e.target.value) || 0)}
            className="w-full pl-8 pr-4 py-3 bg-gray-800 border border-gray-700 rounded-lg text-white focus:outline-none focus:ring-2 focus:ring-purple-600 focus:border-transparent"
            placeholder="0"
            min="0"
          />
        </div>
      </div>

      {/* Add-Ons */}
      <div className="mb-6">
        <label className="block text-sm font-semibold text-gray-300 mb-3">
          Add-Ons
        </label>
        <div className="space-y-3">
          <label className="flex items-center gap-3 p-3 rounded-lg border border-gray-700 hover:border-gray-600 cursor-pointer transition-colors">
            <input
              type="checkbox"
              checked={addOns.includes('ai_voice_caller')}
              onChange={() => handleAddOnToggle('ai_voice_caller')}
              className="w-5 h-5 text-purple-600 bg-gray-800 border-gray-700 rounded focus:ring-purple-500 focus:ring-2"
            />
            <div className="flex-1">
              <span className="text-gray-300">AI Voice Caller</span>
              {addOns.includes('ai_voice_caller') && (
                <div className="mt-1">
                  <div className="relative">
                    <span className="absolute left-2 top-1/2 -translate-y-1/2 text-gray-400 text-sm">£</span>
                    <input
                      type="number"
                      value={aiVoiceCallerPrice || ''}
                      onChange={(e) => onAiVoiceCallerPriceChange(parseFloat(e.target.value) || 0)}
                      className="w-full pl-6 pr-2 py-1 bg-gray-800 border border-gray-700 rounded text-white text-sm focus:outline-none focus:ring-1 focus:ring-purple-600"
                      placeholder="199"
                      min="0"
                    />
                    <span className="absolute right-2 top-1/2 -translate-y-1/2 text-gray-400 text-xs">/month</span>
                  </div>
                </div>
              )}
            </div>
          </label>

          <label className="flex items-center gap-3 p-3 rounded-lg border border-gray-700 hover:border-gray-600 cursor-pointer transition-colors">
            <input
              type="checkbox"
              checked={brandingIncluded}
              onChange={(e) => onBrandingIncludedChange(e.target.checked)}
              className="w-5 h-5 text-purple-600 bg-gray-800 border-gray-700 rounded focus:ring-purple-500 focus:ring-2"
            />
            <span className="text-gray-300">Branding/Content Package - Included FREE (value £250)</span>
          </label>

          <label className="flex items-center gap-3 p-3 rounded-lg border border-gray-700 hover:border-gray-600 cursor-pointer transition-colors">
            <input
              type="checkbox"
              checked={addOns.includes('crm_setup')}
              onChange={() => handleAddOnToggle('crm_setup')}
              className="w-5 h-5 text-purple-600 bg-gray-800 border-gray-700 rounded focus:ring-purple-500 focus:ring-2"
            />
            <div className="flex-1">
              <span className="text-gray-300">CRM Setup</span>
              {addOns.includes('crm_setup') && (
                <div className="mt-1">
                  <div className="relative">
                    <span className="absolute left-2 top-1/2 -translate-y-1/2 text-gray-400 text-sm">£</span>
                    <input
                      type="number"
                      value={crmSetupPrice || ''}
                      onChange={(e) => onCrmSetupPriceChange(parseFloat(e.target.value) || 0)}
                      className="w-full pl-6 pr-2 py-1 bg-gray-800 border border-gray-700 rounded text-white text-sm focus:outline-none focus:ring-1 focus:ring-purple-600"
                      placeholder="0"
                      min="0"
                    />
                    <span className="absolute right-2 top-1/2 -translate-y-1/2 text-gray-400 text-xs">one-time</span>
                  </div>
                </div>
              )}
            </div>
          </label>
        </div>
      </div>

      {/* Summary */}
      <div className="border-t border-gray-700 pt-4">
        <div className="space-y-2 text-sm">
          <div className="flex justify-between text-gray-400">
            <span>Total Monthly:</span>
            <span className="text-white font-semibold">
              {new Intl.NumberFormat('en-GB', { style: 'currency', currency: 'GBP', minimumFractionDigits: 0 }).format(totalMonthlyCost)}
            </span>
          </div>
          <div className="flex justify-between text-gray-400">
            <span>Total Investment ({contractLength || 0} months):</span>
            <span className="text-purple-400 font-bold">
              {new Intl.NumberFormat('en-GB', { style: 'currency', currency: 'GBP', minimumFractionDigits: 0 }).format(totalInvestment)}
            </span>
          </div>
        </div>
      </div>
    </motion.div>
  );
}

