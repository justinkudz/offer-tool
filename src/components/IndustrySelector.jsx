import { motion } from 'framer-motion';
import { Sprout, Hammer, Sparkles, Wind, MoreHorizontal } from 'lucide-react';

const INDUSTRIES = [
  {
    id: 'LANDSCAPING',
    icon: Sprout,
    title: 'Landscaping',
    description: 'Garden design, maintenance, and installation',
    color: 'purple'
  },
  {
    id: 'ROOFING',
    icon: Hammer,
    title: 'Roofing',
    description: 'Roof repairs, replacements, and installations',
    color: 'purple'
  },
  {
    id: 'CLEANING',
    icon: Sparkles,
    title: 'Cleaning',
    description: 'Residential and commercial cleaning services',
    color: 'purple'
  },
  {
    id: 'HVAC',
    icon: Wind,
    title: 'HVAC',
    description: 'Heating, ventilation, and air conditioning',
    color: 'purple'
  },
  {
    id: 'OTHER',
    icon: MoreHorizontal,
    title: 'Other',
    description: 'Custom industry settings',
    color: 'purple'
  }
];

export default function IndustrySelector({ selected, onChange }) {
  return (
    <motion.div 
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5 }}
      className="bg-gray-900 p-6 rounded-xl shadow-lg border border-gray-800"
    >
      <h2 className="text-2xl font-bold mb-2 text-white">
        Select Industry
      </h2>
      <p className="text-sm text-gray-400 mb-6">
        Choose an industry to pre-fill default assumptions
      </p>
      
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        {INDUSTRIES.map((industry, index) => {
          const Icon = industry.icon;
          const isSelected = selected === industry.id;
          
          return (
            <motion.button
              key={industry.id}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.4, delay: index * 0.1 }}
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              onClick={() => onChange(industry.id)}
              className={`
                p-6 rounded-lg border-2 text-left transition-all
                ${isSelected
                  ? 'border-purple-600 bg-purple-900/30 shadow-lg shadow-purple-600/20'
                  : 'border-gray-700 hover:border-gray-600 bg-gray-800/50'
                }
                focus:outline-none focus:ring-2 focus:ring-purple-500 focus:ring-offset-2 focus:ring-offset-gray-900
              `}
            >
              <Icon className={`w-8 h-8 mb-3 ${isSelected ? 'text-purple-400' : 'text-gray-400'}`} />
              <h3 className={`font-semibold text-lg mb-1 ${isSelected ? 'text-white' : 'text-gray-300'}`}>
                {industry.title}
              </h3>
              <p className="text-sm text-gray-400">{industry.description}</p>
            </motion.button>
          );
        })}
      </div>
    </motion.div>
  );
}

