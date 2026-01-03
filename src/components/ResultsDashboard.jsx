import ViabilityScore from './ViabilityScore';
import CalculationBreakdown from './CalculationBreakdown';
import BreakevenAnalysis from './BreakevenAnalysis';
import RecommendedOffer from './RecommendedOffer';
import QualifiedLeadDefinition from './QualifiedLeadDefinition';
import ScenarioComparison from './ScenarioComparison';
import PricingAdjustmentSlider from './PricingAdjustmentSlider';
import ObjectionScripts from './ObjectionScripts';
import SummaryExport from './SummaryExport';

export default function ResultsDashboard({
  viabilityScore,
  calculationBreakdown,
  breakevenAnalysis,
  recommendedOffer,
  qualifiedLeadDefinition,
  scenarios,
  pricingAdjustment,
  objectionScripts,
  summary,
  onSave,
  onRetainerChange,
  onAdSpendChange,
  contractLength,
}) {
  return (
    <div className="space-y-6">
      {/* Viability Score - Prominent */}
      <ViabilityScore score={viabilityScore} />

      {/* Main Results Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <CalculationBreakdown breakdown={calculationBreakdown} />
        <BreakevenAnalysis analysis={breakevenAnalysis} />
      </div>

      {/* Recommended Offer - Full Width */}
      <RecommendedOffer offer={recommendedOffer} />

      {/* Qualified Lead Definition */}
      <QualifiedLeadDefinition definition={qualifiedLeadDefinition} />

      {/* Scenario Comparison */}
      <ScenarioComparison scenarios={scenarios} />

      {/* Pricing Adjustment & Objection Scripts Side by Side */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <PricingAdjustmentSlider
          monthlyRetainer={pricingAdjustment?.monthlyRetainer}
          onMonthlyRetainerChange={onRetainerChange}
          monthlyAdSpend={pricingAdjustment?.monthlyAdSpend}
          onMonthlyAdSpendChange={onAdSpendChange}
          contractLength={contractLength}
          adjustedResults={pricingAdjustment?.results}
        />
        <ObjectionScripts scripts={objectionScripts} />
      </div>

      {/* Export Section */}
      <SummaryExport summary={summary} onSave={onSave} />
    </div>
  );
}

