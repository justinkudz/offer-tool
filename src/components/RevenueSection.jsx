import { motion } from 'framer-motion';
import { AlertCircle, CheckCircle } from 'lucide-react';

export default function RevenueSection({
  monthlyRevenue,
  onMonthlyRevenueChange,
  jobsPerMonth,
  onJobsPerMonthChange,
  averageJobSize,
  onAverageJobSizeChange,
  largestJob,
  onLargestJobChange,
  industryAverageJob,
}) {
  const annualRevenue = monthlyRevenue ? monthlyRevenue * 12 : 0;
  const impliedAvgJob = monthlyRevenue && jobsPerMonth ? monthlyRevenue / jobsPerMonth : 0;
  const jobSizeComparison = industryAverageJob && averageJobSize
    ? averageJobSize >= industryAverageJob
    : null;

  return (
    <motion.div 
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.5 }}
      className="bg-gray-900 p-6 rounded-xl shadow-lg border border-gray-800 hover:border-purple-600/50 transition-colors"
    >
      <h2 className="text-2xl font-bold mb-2 text-white">
        Section A: Revenue & Scale
      </h2>
      
      {/* Question 1: Monthly Revenue */}
      <div className="mb-6">
        <label className="block text-sm font-semibold text-gray-300 mb-2">
          What's your average monthly revenue over the last 6 months?
        </label>
        <div className="relative">
          <span className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400">£</span>
          <input
            type="number"
            value={monthlyRevenue || ''}
            onChange={(e) => onMonthlyRevenueChange(parseFloat(e.target.value) || 0)}
            className="w-full pl-8 pr-4 py-3 bg-gray-800 border border-gray-700 rounded-lg text-white focus:outline-none focus:ring-2 focus:ring-purple-600 focus:border-transparent"
            placeholder="0"
            min="0"
          />
        </div>
        {monthlyRevenue > 0 && (
          <p className="text-sm text-gray-400 mt-2">
            That's {new Intl.NumberFormat('en-GB', { style: 'currency', currency: 'GBP', minimumFractionDigits: 0 }).format(annualRevenue)} per year
          </p>
        )}
      </div>

      {/* Question 2: Jobs Per Month */}
      <div className="mb-6">
        <label className="block text-sm font-semibold text-gray-300 mb-2">
          How many jobs do you typically complete per month?
        </label>
        <input
          type="number"
          value={jobsPerMonth || ''}
          onChange={(e) => onJobsPerMonthChange(parseInt(e.target.value) || 0)}
          className="w-full px-4 py-3 bg-gray-800 border border-gray-700 rounded-lg text-white focus:outline-none focus:ring-2 focus:ring-purple-600 focus:border-transparent"
          placeholder="0"
          min="0"
        />
        {impliedAvgJob > 0 && (
          <div className="mt-2">
            <p className="text-sm text-gray-400">
              Implied average job size: {new Intl.NumberFormat('en-GB', { style: 'currency', currency: 'GBP', minimumFractionDigits: 0 }).format(impliedAvgJob)}
            </p>
            {industryAverageJob && (
              <div className="flex items-center gap-2 mt-1">
                {jobSizeComparison !== null && (
                  <>
                    {jobSizeComparison ? (
                      <CheckCircle className="w-4 h-4 text-green-400" />
                    ) : (
                      <AlertCircle className="w-4 h-4 text-amber-400" />
                    )}
                    <span className={`text-xs ${jobSizeComparison ? 'text-green-400' : 'text-amber-400'}`}>
                      {jobSizeComparison ? '✓ Above average' : '⚠️ Lower than typical'}
                    </span>
                  </>
                )}
              </div>
            )}
          </div>
        )}
      </div>

      {/* Question 3: Average Job Size */}
      <div className="mb-6">
        <label className="block text-sm font-semibold text-gray-300 mb-2">
          What's your average job size in pounds?
        </label>
        <div className="relative">
          <span className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400">£</span>
          <input
            type="number"
            value={averageJobSize || ''}
            onChange={(e) => onAverageJobSizeChange(parseFloat(e.target.value) || 0)}
            className="w-full pl-8 pr-4 py-3 bg-gray-800 border border-gray-700 rounded-lg text-white focus:outline-none focus:ring-2 focus:ring-purple-600 focus:border-transparent"
            placeholder="0"
            min="0"
          />
        </div>
      </div>

      {/* Question 3b: Largest Job (Optional) */}
      <div>
        <label className="block text-sm font-semibold text-gray-300 mb-2">
          What's your biggest job been? <span className="text-gray-500 text-xs">(optional)</span>
        </label>
        <div className="relative">
          <span className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400">£</span>
          <input
            type="number"
            value={largestJob || ''}
            onChange={(e) => onLargestJobChange(parseFloat(e.target.value) || 0)}
            className="w-full pl-8 pr-4 py-3 bg-gray-800 border border-gray-700 rounded-lg text-white focus:outline-none focus:ring-2 focus:ring-purple-600 focus:border-transparent"
            placeholder="0"
            min="0"
          />
        </div>
      </div>
    </motion.div>
  );
}

