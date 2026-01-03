import { motion } from 'framer-motion';
import { Copy, FileText, Save } from 'lucide-react';
import { useState } from 'react';

export default function SummaryExport({ summary, onSave }) {
  const [copied, setCopied] = useState(false);

  const handleCopy = async () => {
    if (!summary) return;
    
    const text = formatSummaryText(summary);
    try {
      await navigator.clipboard.writeText(text);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch (err) {
      console.error('Failed to copy:', err);
    }
  };

  const handleExportPDF = () => {
    // This would use jsPDF similar to garden room calculator
    // For now, just alert - can be implemented later
    alert('PDF export functionality will be implemented with jsPDF');
  };

  const formatSummaryText = (summary) => {
    return `PITCH SUMMARY: ${summary.clientName || 'Prospect'} - ${new Date().toLocaleDateString()}
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

CLIENT PROFILE
- Industry: ${summary.industry}
- Monthly Revenue: ${summary.monthlyRevenue}
- Average Job: ${summary.averageJob}
- Net Margin: ${summary.netMargin}
- Close Rate: ${summary.closeRate}
- Capacity: ${summary.capacity}

OFFER
- Retainer: ${summary.retainer}/month
- Ad Spend: ${summary.adSpend}/month
- Total: ${summary.totalMonthly} (${summary.totalInvestment} over ${summary.contractLength} days)
- Guarantee: ${summary.guarantee} qualified leads or full retainer refund
${summary.included ? `- Included: ${summary.included}` : ''}

PROJECTED OUTCOME
- Expected leads: ${summary.expectedLeads}
- Expected jobs won: ${summary.expectedJobs}
- Expected revenue: ${summary.expectedRevenue}
- Expected client profit: ${summary.expectedProfit} (after all costs)
- Expected ROI: ${summary.expectedROI}

QUALIFIED LEAD DEFINITION
${summary.leadDefinition}`;
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5 }}
      className="bg-gray-900 p-6 rounded-xl shadow-lg border border-gray-800"
    >
      <h3 className="text-2xl font-bold mb-4 text-white">Export Summary</h3>
      
      <div className="flex flex-col sm:flex-row gap-3">
        <motion.button
          whileHover={{ scale: 1.02 }}
          whileTap={{ scale: 0.98 }}
          onClick={handleCopy}
          className="flex items-center justify-center gap-2 animated-gradient-button text-white font-semibold py-3 px-6 rounded-lg transition-all"
        >
          <Copy className="w-4 h-4" />
          {copied ? 'Copied!' : 'Copy Pitch Summary'}
        </motion.button>
        
        <motion.button
          whileHover={{ scale: 1.02 }}
          whileTap={{ scale: 0.98 }}
          onClick={handleExportPDF}
          className="flex items-center justify-center gap-2 bg-gray-800 hover:bg-gray-700 border border-gray-700 text-white font-semibold py-3 px-6 rounded-lg transition-colors"
        >
          <FileText className="w-4 h-4" />
          Export to PDF
        </motion.button>
        
        <motion.button
          whileHover={{ scale: 1.02 }}
          whileTap={{ scale: 0.98 }}
          onClick={onSave}
          className="flex items-center justify-center gap-2 bg-gray-800 hover:bg-gray-700 border border-gray-700 text-white font-semibold py-3 px-6 rounded-lg transition-colors"
        >
          <Save className="w-4 h-4" />
          Save for Later
        </motion.button>
      </div>
    </motion.div>
  );
}

