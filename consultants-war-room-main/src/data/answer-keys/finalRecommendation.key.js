
const PRIORITY_TO_ALLOCATION = Object.freeze({
  customerRetention: "customerRetention",
  deliveryNetwork: "deliveryNetwork",
  aiInventory: "aiInventory",
  employeeTraining: "employeeTraining",
});

const RECOMMENDATION_CRITERIA = [
  /\b(recommend|implement|introduce|prioritise|prioritize|focus|deploy|develop|improve|retain|redesign|strengthen|phase)\b/i,
  /\b(evidence|data|findings|customer|employee|warehouse|stockout|inventory|sales|feedback|performance)\b/i,
  /\b(phase|phased|pilot|timeline|rollout|milestone|first|next|within|month|week)\b/i,
  /\b(impact|improve|reduce|increase|retain|growth|cost|service|reliability|efficiency|outcome)\b/i,
  /\b(risk|trade-off|tradeoff|monitor|measure|track|KPI|review|contingency|mitigate)\b/i,
];

function scoreFrameworkSelection(answers = {}, selectedFrameworks = []) {
  return selectedFrameworks.includes(answers.leadFramework) ? 5 : 0;
}

function scoreBudgetAlignment(answers = {}, allocations = {}) {
  const allocationKey = PRIORITY_TO_ALLOCATION[answers.budgetPriority];

  if (!allocationKey) return 0;

  const selectedAllocation = Number(allocations[allocationKey]) || 0;

  if (selectedAllocation <= 0) return 0;

  const highestAllocation = Math.max(
    0,
    ...Object.values(allocations).map((value) => Number(value) || 0)
  );

  return selectedAllocation === highestAllocation ? 5 : 0;
}

function scoreRecommendationQuality(recommendation = "") {
  if (
    typeof recommendation !== "string" ||
    recommendation.trim().length < 30
  ) {
    return 0;
  }

  return RECOMMENDATION_CRITERIA.reduce(
    (score, criterion) => score + (criterion.test(recommendation) ? 1 : 0),
    0
  );
}

export function scoreFinalRecommendation(
  answers = {},
  selectedFrameworks = [],
  allocations = {}
) {
  const frameworkSelection = scoreFrameworkSelection(
    answers,
    selectedFrameworks
  );

  const budgetAlignment = scoreBudgetAlignment(
    answers,
    allocations
  );

  const recommendationQuality = scoreRecommendationQuality(
    answers.recommendation
  );

  return {
    frameworkSelection,
    budgetAlignment,
    recommendationQuality,
    total: frameworkSelection + budgetAlignment + recommendationQuality,
    maximum: 15,
  };
}
