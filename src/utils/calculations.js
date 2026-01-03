// Core calculation functions

export function calculateProfitPerJob(avgJobSize, netMargin) {
  if (!avgJobSize || !netMargin) return 0;
  return avgJobSize * (netMargin / 100);
}

export function calculateProjectedLeads(adSpend, cpl) {
  if (!adSpend || !cpl || cpl === 0) return 0;
  return Math.floor(adSpend / cpl);
}

export function calculateExpectedJobs(leads, closeRate) {
  if (!leads || !closeRate) return 0;
  return leads * (closeRate / 100);
}

export function calculateBreakevenLeads(totalInvestment, profitPerJob, closeRate) {
  if (!totalInvestment || !profitPerJob || profitPerJob === 0 || !closeRate) return 0;
  const jobsNeeded = totalInvestment / profitPerJob;
  return Math.ceil(jobsNeeded / (closeRate / 100));
}

export function calculateROI(profitGenerated, totalInvestment) {
  if (!totalInvestment || totalInvestment === 0) return 0;
  return ((profitGenerated - totalInvestment) / totalInvestment) * 100;
}

export function calculateSafeGuarantee(projectedLeads, breakevenLeads) {
  if (!projectedLeads || !breakevenLeads) return 0;
  const safeBuffer = Math.floor(projectedLeads * 0.7);
  const minimum = breakevenLeads + 2;
  return Math.max(minimum, Math.min(safeBuffer, projectedLeads - 5));
}

export function calculateViabilityScore(
  monthlyProfit,
  monthlyFees,
  capacity,
  closeRate,
  industryCloseRate,
  jobSize,
  minViableJobSize
) {
  let score = 0;
  
  // Profit vs fees (40 points)
  if (monthlyFees > 0) {
    const profitRatio = monthlyProfit / monthlyFees;
    if (profitRatio >= 2) score += 40;
    else if (profitRatio >= 1.5) score += 30;
    else if (profitRatio >= 1) score += 20;
    else if (profitRatio >= 0.7) score += 10;
  }
  
  // Capacity (20 points)
  if (capacity === '+100%+') score += 20;
  else if (capacity === '+50%') score += 15;
  else if (capacity === '+25%') score += 10;
  else score += 0; // Maxed out
  
  // Close rate vs industry (20 points)
  if (industryCloseRate > 0) {
    const closeRatio = closeRate / industryCloseRate;
    if (closeRatio >= 1.2) score += 20;
    else if (closeRatio >= 1) score += 15;
    else if (closeRatio >= 0.8) score += 10;
    else score += 5;
  }
  
  // Job size (20 points)
  if (minViableJobSize > 0) {
    if (jobSize >= minViableJobSize * 1.5) score += 20;
    else if (jobSize >= minViableJobSize) score += 15;
    else if (jobSize >= minViableJobSize * 0.7) score += 10;
    else score += 5;
  }
  
  return Math.min(100, Math.max(0, score));
}

// Formatting helpers
export function formatCurrency(amount) {
  if (amount === null || amount === undefined) return '£0';
  return new Intl.NumberFormat('en-GB', {
    style: 'currency',
    currency: 'GBP',
    minimumFractionDigits: 0,
    maximumFractionDigits: 0,
  }).format(amount);
}

export function formatPercentage(value, decimals = 1) {
  if (value === null || value === undefined) return '0%';
  return `${value.toFixed(decimals)}%`;
}

export function formatNumber(value) {
  if (value === null || value === undefined) return '0';
  return new Intl.NumberFormat('en-GB').format(value);
}

// Validation functions
export function validateMargin(value) {
  if (value < 0) return 0;
  if (value > 100) return 100;
  return value;
}

export function validatePositiveNumber(value) {
  if (value < 0) return 0;
  return value;
}

