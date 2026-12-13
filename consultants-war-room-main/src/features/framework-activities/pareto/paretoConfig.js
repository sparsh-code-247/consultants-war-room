
export const PARETO_MAX_SCORE = 16;

export const PARETO_CASES = {
  growthTrap: {
    title: "The Growth Trap",
    metric: "Estimated quarterly financial impact",
    items: [
      { id: "A1", label: "Low sales productivity in underperforming stores", value: 24 },
      { id: "A2", label: "Inconsistent store-level operating costs", value: 18 },
      { id: "A3", label: "Weak screening of new store proposals", value: 12 },
      { id: "A4", label: "Poor online visitor-to-purchase conversion", value: 10 },
      { id: "A5", label: "Assortment mismatch with local demand", value: 8 },
      { id: "A6", label: "Insufficient capacity planning for expansion", value: 6 },
    ],
    acceptedRanks: {
      A1: [1], A2: [2], A3: [3], A4: [4], A5: [5], A6: [6],
    },
    cumulative: [30.8, 53.8, 69.2, 82.1, 92.3, 100],
    priorityOptions: [
      "Prioritise only the two largest categories",
      "Prioritise the first four categories, which account for just over 80% of estimated impact",
      "Treat all six categories as equally urgent",
    ],
    priorityAnswer: 1,
    interpretationOptions: [
      "The analysis proves that the four categories cause every performance issue",
      "A small number of categories account for most estimated impact, making them useful starting points for investigation",
      "The remaining categories can be permanently ignored",
    ],
  },

  costSpiral: {
    title: "The Cost Spiral",
    metric: "Estimated quarterly financial impact",
    items: [
      { id: "B1", label: "Stockouts during high-demand periods", value: 20 },
      { id: "B2", label: "Excess slow-moving inventory", value: 18 },
      { id: "B3", label: "Duplicate warehouse handling", value: 16 },
      { id: "B4", label: "Manual inventory reconciliation", value: 12 },
      { id: "B5", label: "Increased emergency purchasing", value: 22 },
      { id: "B6", label: "Inconsistent replenishment planning", value: 12 },
    ],
    acceptedRanks: {
      B5: [1], B1: [2], B2: [3], B3: [4], B4: [5, 6], B6: [5, 6],
    },
    cumulative: [22, 42, 60, 76, 88, 100],
    priorityOptions: [
      "Prioritise only the two largest categories",
      "Prioritise the first five categories, which account for 88% of estimated impact",
      "Prioritise the two categories tied at the lowest impact",
    ],
    priorityAnswer: 1,
    interpretationOptions: [
      "The lowest-impact category should always be addressed first",
      "A concentrated share of estimated impact lies in the leading categories, guiding further investigation",
      "The ranking establishes the exact root cause of each inventory problem",
    ],
  },

  customerExodus: {
    title: "The Customer Exodus",
    metric: "Estimated quarterly financial impact",
    items: [
      { id: "C1", label: "Delivery delays in specific zones", value: 24 },
      { id: "C2", label: "Incorrect or incomplete customer orders", value: 18 },
      { id: "C3", label: "Complaints unresolved within service targets", value: 14 },
      { id: "C4", label: "Weak ownership of customer complaints", value: 12 },
      { id: "C5", label: "Declining repeat-purchase rate", value: 26 },
      { id: "C6", label: "Poor fulfilment and service coordination", value: 16 },
    ],
    acceptedRanks: {
      C5: [1], C1: [2], C2: [3], C6: [4], C3: [5], C4: [6],
    },
    cumulative: [23.6, 45.5, 61.8, 76.4, 89.1, 100],
    priorityOptions: [
      "Prioritise the five leading categories, which account for about 89% of estimated impact",
      "Prioritise only the complaint ownership category",
      "Give all categories equal priority",
    ],
    priorityAnswer: 0,
    interpretationOptions: [
      "The Pareto result confirms that one issue alone explains customer churn",
      "The leading categories represent the largest estimated impact and provide a focused starting point for diagnosis",
      "The categories outside the priority group have no business relevance",
    ],
  },

  peopleBreakdown: {
    title: "The People Breakdown",
    metric: "Estimated quarterly financial impact",
    items: [
      { id: "D1", label: "High first-year employee exits", value: 22 },
      { id: "D2", label: "Store understaffing", value: 20 },
      { id: "D3", label: "Low training completion", value: 12 },
      { id: "D4", label: "Unpredictable employee schedules", value: 14 },
      { id: "D5", label: "Limited career progression", value: 10 },
      { id: "D6", label: "Inconsistent manager support", value: 12 },
    ],
    acceptedRanks: {
      D1: [1], D2: [2], D4: [3], D3: [4, 5], D6: [4, 5], D5: [6],
    },
    cumulative: [24.4, 46.7, 62.2, 75.6, 88.9, 100],
    priorityOptions: [
      "Prioritise only D1 and D2",
      "Prioritise the first five categories, recognising the tie between D3 and D6",
      "Prioritise D5 because it has the lowest estimated impact",
    ],
    priorityAnswer: 1,
    interpretationOptions: [
      "The tied categories must be forced into different ranks",
      "The leading categories account for most estimated impact; the tie should be treated equally",
      "The Pareto analysis proves which HR intervention will work best",
    ],
  },

  perfectStorm: {
    title: "The Perfect Storm",
    metric: "Estimated quarterly financial impact",
    items: [
      { id: "E1", label: "Inventory imbalance and stockouts", value: 22 },
      { id: "E2", label: "Inefficient warehouse and replenishment processes", value: 20 },
      { id: "E3", label: "Delivery delays and order inaccuracies", value: 24 },
      { id: "E4", label: "Weak complaint resolution and refund delays", value: 12 },
      { id: "E5", label: "Employee turnover and understaffing", value: 14 },
      { id: "E6", label: "Incomplete onboarding and fragmented accountability", value: 8 },
    ],
    acceptedRanks: {
      E3: [1], E1: [2], E2: [3], E5: [4], E4: [5], E6: [6],
    },
    cumulative: [24, 46, 66, 80, 92, 100],
    priorityOptions: [
      "Prioritise the first four categories, which account for 80% of estimated impact",
      "Prioritise only E3",
      "Treat all categories as equally important",
    ],
    priorityAnswer: 0,
    interpretationOptions: [
      "The Pareto result means the remaining categories never need attention",
      "The leading categories provide a focused starting point, while lower-ranked issues may still matter",
      "The analysis proves that the categories are independent of one another",
    ],
  },
};


export function getParetoCase(scenarioId) {
  return PARETO_CASES[scenarioId] || null;
}

