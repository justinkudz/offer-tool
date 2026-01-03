export const INDUSTRY_DEFAULTS = {
  LANDSCAPING: {
    grossMargin: 50,
    netMargin: 22,
    averageJob: 4000,
    closeRate: 35,
    cplEstimate: 45,
  },
  ROOFING: {
    grossMargin: 40,
    netMargin: 18,
    averageJob: 8000,
    closeRate: 25,
    cplEstimate: 60,
  },
  CLEANING: {
    grossMargin: 60,
    netMargin: 30,
    averageJob: 200,
    closeRate: 40,
    cplEstimate: 25,
  },
  HVAC: {
    grossMargin: 45,
    netMargin: 20,
    averageJob: 3500,
    closeRate: 30,
    cplEstimate: 55,
  },
  OTHER: {
    grossMargin: null,
    netMargin: null,
    averageJob: null,
    closeRate: null,
    cplEstimate: null,
  },
};

export const INDUSTRY_CLOSE_RATES = {
  LANDSCAPING: 35,
  ROOFING: 25,
  CLEANING: 40,
  HVAC: 30,
  OTHER: 30, // Default fallback
};

