import { motion } from 'framer-motion';
import { CheckCircle, AlertTriangle, XCircle } from 'lucide-react';

export default function ViabilityScore({ score }) {
  const getScoreColor = (score) => {
    if (score >= 80) return 'text-green-400';
    if (score >= 60) return 'text-amber-400';
    if (score >= 40) return 'text-yellow-400';
    return 'text-red-400';
  };

  const getScoreBg = (score) => {
    if (score >= 80) return 'from-green-900/30 to-green-800/30 border-green-600/50';
    if (score >= 60) return 'from-amber-900/30 to-amber-800/30 border-amber-600/50';
    if (score >= 40) return 'from-yellow-900/30 to-yellow-800/30 border-yellow-600/50';
    return 'from-red-900/30 to-red-800/30 border-red-600/50';
  };

  const getScoreLabel = (score) => {
    if (score >= 80) return 'STRONG - Proceed with confidence';
    if (score >= 60) return 'VIABLE - Proceed with adjusted expectations';
    if (score >= 40) return 'RISKY - Consider lower pricing or walk away';
    return 'NOT VIABLE - This client can\'t afford proper lead gen yet';
  };

  const getScoreIcon = (score) => {
    if (score >= 80) return CheckCircle;
    if (score >= 60) return AlertTriangle;
    return XCircle;
  };

  const Icon = getScoreIcon(score);
  const progress = Math.min(100, Math.max(0, score));

  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.9 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ duration: 0.5 }}
      className={`bg-gradient-to-br ${getScoreBg(score)} p-8 rounded-xl shadow-2xl border-2`}
    >
      <div className="text-center">
        <Icon className={`w-12 h-12 mx-auto mb-4 ${getScoreColor(score)}`} />
        <h3 className="text-2xl font-bold text-white mb-2">DEAL VIABILITY</h3>
        <div className={`text-6xl font-black mb-2 ${getScoreColor(score)}`}>
          {score.toFixed(0)}/100
        </div>
        <div className="w-full bg-gray-800 rounded-full h-4 mb-4 overflow-hidden">
          <motion.div
            initial={{ width: 0 }}
            animate={{ width: `${progress}%` }}
            transition={{ duration: 1, ease: 'easeOut' }}
            className={`h-full ${getScoreColor(score).replace('text-', 'bg-')} rounded-full`}
          />
        </div>
        <p className={`text-lg font-semibold ${getScoreColor(score)}`}>
          {getScoreLabel(score)}
        </p>
      </div>
    </motion.div>
  );
}

