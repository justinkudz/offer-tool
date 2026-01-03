import { motion } from 'framer-motion';
import { Check } from 'lucide-react';

export default function QualifiedLeadDefinition({ definition }) {
  if (!definition) return null;

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5 }}
      className="bg-gray-900 p-6 rounded-xl shadow-lg border border-gray-800"
    >
      <h3 className="text-2xl font-bold mb-4 text-white">QUALIFIED LEAD DEFINITION (for contract)</h3>
      
      <div className="border-t border-gray-700 pt-4">
        <p className="text-sm text-gray-400 mb-4">A lead counts toward the guarantee if:</p>
        
        <div className="space-y-3">
          {definition.criteria.map((criterion, index) => (
            <div key={index} className="flex items-start gap-3">
              <Check className="w-5 h-5 text-green-400 flex-shrink-0 mt-0.5" />
              <div>
                <p className="text-sm text-white font-semibold">{criterion.title}</p>
                {criterion.description && (
                  <p className="text-xs text-gray-400 mt-1">({criterion.description})</p>
                )}
              </div>
            </div>
          ))}
        </div>

        {definition.terms && (
          <div className="mt-6 pt-4 border-t border-gray-700">
            <p className="text-xs text-gray-400 leading-relaxed">{definition.terms}</p>
          </div>
        )}
      </div>
    </motion.div>
  );
}

