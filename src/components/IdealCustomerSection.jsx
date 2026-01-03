import { motion } from 'framer-motion';

export default function IdealCustomerSection({
  favoriteJobType,
  onFavoriteJobTypeChange,
  mostProfitableJobs,
  onMostProfitableJobsChange,
  minimumJobSize,
  onMinimumJobSizeChange,
}) {
  return (
    <motion.div 
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.5 }}
      className="bg-gray-900 p-6 rounded-xl shadow-lg border border-gray-800 hover:border-purple-600/50 transition-colors"
    >
      <h2 className="text-2xl font-bold mb-2 text-white">
        Section D: Ideal Customer
      </h2>
      
      {/* Question 10: Favorite Job Type */}
      <div className="mb-6">
        <label className="block text-sm font-semibold text-gray-300 mb-2">
          What's your favourite type of job to do?
        </label>
        <textarea
          value={favoriteJobType || ''}
          onChange={(e) => onFavoriteJobTypeChange(e.target.value)}
          placeholder="Enter your notes here..."
          rows="3"
          className="w-full px-4 py-3 bg-gray-800 border border-gray-700 rounded-lg text-white focus:outline-none focus:ring-2 focus:ring-purple-600 focus:border-transparent resize-none"
        />
      </div>

      {/* Question 11: Most Profitable Jobs */}
      <div className="mb-6">
        <label className="block text-sm font-semibold text-gray-300 mb-2">
          What jobs make you the most money?
        </label>
        <textarea
          value={mostProfitableJobs || ''}
          onChange={(e) => onMostProfitableJobsChange(e.target.value)}
          placeholder="Enter your notes here..."
          rows="3"
          className="w-full px-4 py-3 bg-gray-800 border border-gray-700 rounded-lg text-white focus:outline-none focus:ring-2 focus:ring-purple-600 focus:border-transparent resize-none"
        />
      </div>

      {/* Question 12: Minimum Job Size */}
      <div>
        <label className="block text-sm font-semibold text-gray-300 mb-2">
          What's the SMALLEST job you'd want me to send you?
        </label>
        <div className="relative">
          <span className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400">£</span>
          <input
            type="number"
            value={minimumJobSize || ''}
            onChange={(e) => onMinimumJobSizeChange(parseFloat(e.target.value) || 0)}
            className="w-full pl-8 pr-4 py-3 bg-gray-800 border border-gray-700 rounded-lg text-white focus:outline-none focus:ring-2 focus:ring-purple-600 focus:border-transparent"
            placeholder="0"
            min="0"
          />
        </div>
        <p className="text-xs text-gray-500 mt-2">
          This becomes part of your "qualified lead" definition.
        </p>
      </div>
    </motion.div>
  );
}

