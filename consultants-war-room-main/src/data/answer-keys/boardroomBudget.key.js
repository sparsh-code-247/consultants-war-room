
const SCENARIO_PRIORITIES = {
  growthTrap: {
    primary: ["employeeTraining", "aiInventory"],
    secondary: ["customerRetention", "deliveryNetwork"],
  },
  costSpiral: {
    primary: ["aiInventory"],
    secondary: ["employeeTraining", "deliveryNetwork"],
  },
  customerExodus: {
    primary: ["deliveryNetwork", "customerRetention"],
    secondary: ["employeeTraining", "aiInventory"],
  },
  peopleBreakdown: {
    primary: ["employeeTraining"],
    secondary: ["customerRetention", "aiInventory", "deliveryNetwork"],
  },
  perfectStorm: {
    primary: [
      "aiInventory",
      "deliveryNetwork",
      "employeeTraining",
    ],
    secondary: ["customerRetention"],
  },
};

const MAX_BUDGET = 5;
const RATIONALE_MIN_LENGTH = 40;

const getAllocation = (allocations, key) =>
  Math.max(0, Number(allocations?.[key]) || 0);

const getTotalAllocation = (allocations) =>
  Object.keys(allocations || {}).reduce(
    (total, key) => total + getAllocation(allocations, key),
    0
  );

const scoreCompliance = (allocations, rationale) => {
  const total = getTotalAllocation(allocations);

  if (total > MAX_BUDGET + 0.001) return 0;

  if (
    total < MAX_BUDGET - 0.001 &&
    (typeof rationale !== "string" ||
      rationale.trim().length < RATIONALE_MIN_LENGTH)
  ) {
    return 0;
  }

  return 3;
};

const scoreAlignment = (allocations, priorities) => {
  const primaryTotal = priorities.primary.reduce(
    (total, key) => total + getAllocation(allocations, key),
    0
  );

  const secondaryTotal = priorities.secondary.reduce(
    (total, key) => total + getAllocation(allocations, key),
    0
  );

  let score = 0;

  if (primaryTotal > 0) score += 2;
  if (primaryTotal >= secondaryTotal && primaryTotal > 0) score += 1;
  if (primaryTotal + secondaryTotal > 0) score += 1;

  return score;
};

const scorePrioritisation = (allocations, priorities) => {
  const ranked = Object.entries(allocations || {})
    .map(([key]) => ({
      key,
      amount: getAllocation(allocations, key),
    }))
    .filter((item) => item.amount > 0)
    .sort((a, b) => b.amount - a.amount);

  if (ranked.length === 0) return 0;

  const topPriority = priorities.primary.includes(ranked[0].key);

  if (!topPriority) return 0;

  return 4;
};

const scoreFinancialReasoning = (rationale) => {
  if (typeof rationale !== "string") return 0;

  const text = rationale.toLowerCase();

  const feasibilityTerms =
    /\b(phase|phased|pilot|rollout|capacity|resource|implement|feasible|timeline|training|capability|cost|budget)\b/;

  const tradeoffTerms =
    /\b(trade.?off|defer|delay|prioriti|instead|balance|risk|return|impact|opportunity|reduce|retain|focus|concentrat)\b/;

  return (
    (feasibilityTerms.test(text) ? 1 : 0) +
    (tradeoffTerms.test(text) ? 1 : 0)
  );
};

export const scoreBoardroomBudget = (answers = {}, scenarioId) => {
  const allocations = answers.budgetAllocations || {};
  const rationale = answers.rationale || "";
  const priorities = SCENARIO_PRIORITIES[scenarioId];

  if (!priorities) {
    return {
      compliance: 0,
      alignment: 0,
      prioritisation: 0,
      financialReasoning: 0,
      total: 0,
      maximum: 13,
    };
  }

  const compliance = scoreCompliance(allocations, rationale);
  const alignment = scoreAlignment(allocations, priorities);
  const prioritisation = scorePrioritisation(
    allocations,
    priorities
  );
  const financialReasoning = scoreFinancialReasoning(rationale);

  return {
    compliance,
    alignment,
    prioritisation,
    financialReasoning,
    total:
      compliance +
      alignment +
      prioritisation +
      financialReasoning,
    maximum: 13,
  };
};
