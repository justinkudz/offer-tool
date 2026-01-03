import { motion } from 'framer-motion';
import { AlertTriangle } from 'lucide-react';

const CAPACITY_OPTIONS = [
  { id: 'MAXED_OUT', label: 'Maxed Out' },
  { id: '+25%', label: '+25% Available' },
  { id: '+50%', label: '+50% Available' },
  { id: '+100%+', label: '+100%+ Available' },
];

export default function CapacitySelector({ capacity, onChange }) {
  const isMaxedOut = capacity === 'MAXED_OUT';

  return (
    <motion.div 
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.5 }}
      className="bg-gray-900 p-6 rounded-xl shadow-lg border border-gray-800 hover:border-purple-600/50 transition-colors"
    >
      <h2 className="text-2xl font-bold mb-2 text-white">
        Capacity Headroom
      </h2>
      <p className="text-sm text-gray-400 mb-4">
        Could you handle 50% more work if it came in? What about double?
      </p>
      
      <div className="grid grid-cols-2 md:grid-cols-4 gap-3 mb-4">
        {CAPACITY_OPTIONS.map((option) => {
          const isSelected = capacity === option.id;
          return (
            <motion.button
              key={option.id}
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              onClick={() => onChange(option.id)}
              className={`
                p-4 rounded-lg border-2 text-center transition-all
                ${isSelected
                  ? 'border-purple-600 bg-purple-900/30'
                  : 'border-gray-700 hover:border-gray-600 bg-gray-800/50'
                }
              `}
            >
              <div className="text-sm font-semibold text-white">{option.label}</div>
            </motion.button>
          );
        })}
      </div>

      {isMaxedOut && (
        <div className="mt-4 p-4 bg-red-900/30 border border-red-600/50 rounded-lg">
          <div className="flex items-start gap-3">
            <AlertTriangle className="w-5 h-5 text-red-400 flex-shrink-0 mt-0.5" />
            <div>
              <p className="text-sm font-semibold text-red-400 mb-1">⚠️ STOP</p>
              <p className="text-xs text-gray-300">
                If they can't take more work, leads are worthless. Discuss hiring/scaling first.
              </p>
            </div>
          </div>
        </div>
      )}
    </motion.div>
  );
}

