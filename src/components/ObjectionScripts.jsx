import { motion } from 'framer-motion';
import { MessageSquare } from 'lucide-react';
import { formatCurrency, formatPercentage } from '../utils/calculations';

export default function ObjectionScripts({ scripts }) {
  if (!scripts || scripts.length === 0) return null;

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5 }}
      className="bg-gray-900 p-6 rounded-xl shadow-lg border border-gray-800"
    >
      <div className="flex items-center gap-3 mb-4">
        <MessageSquare className="w-6 h-6 text-purple-400" />
        <h3 className="text-2xl font-bold text-white">Objection Scripts</h3>
      </div>
      
      <div className="space-y-6">
        {scripts.map((script, index) => (
          <div key={index} className="border-t border-gray-700 pt-4 first:border-t-0 first:pt-0">
            <div className="mb-3">
              <h4 className="text-lg font-semibold text-amber-400 mb-1">
                OBJECTION: "{script.objection}"
              </h4>
            </div>
            <div className="bg-gray-800/50 p-4 rounded-lg border border-gray-700">
              <p className="text-sm font-semibold text-purple-300 mb-2">YOUR RESPONSE:</p>
              <p className="text-sm text-gray-300 leading-relaxed whitespace-pre-line">
                {script.response}
              </p>
            </div>
          </div>
        ))}
      </div>
    </motion.div>
  );
}

