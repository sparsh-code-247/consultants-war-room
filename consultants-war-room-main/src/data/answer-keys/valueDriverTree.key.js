
import { getValueTreeCase, VALUE_TREE_MAX_SCORE } from "../../features/framework-activities/value-driver-tree/valueDriverTreeConfig";

const PRIORITY_ANSWERS = {
  growthTrap: "sales_productivity",
  costSpiral: "demand_accuracy",
  customerExodus: "order_reliability",
  peopleBreakdown: "first_year_retention",
  perfectStorm: "order_execution",
};

const RELATIONSHIP_ANSWERS = {
  growthTrap: {
    relationship_1: "b",
    relationship_2: "a",
  },
  costSpiral: {
    relationship_1: "a",
    relationship_2: "b",
  },
  customerExodus: {
    relationship_1: "a",
    relationship_2: "b",
  },
  peopleBreakdown: {
    relationship_1: "a",
    relationship_2: "a",
  },
  perfectStorm: {
    relationship_1: "a",
    relationship_2: "a",
  },
};

const IMPACT_ANSWERS = {
  growthTrap: "a",
  costSpiral: "a",
  customerExodus: "a",
  peopleBreakdown: "a",
  perfectStorm: "a",
};

function scorePlacements(answers, scenario) {
  const placements = answers.placements || {};

  return scenario.drivers.reduce((score, driver) => {
    return score + (
      placements[driver.id] === driver.stageId ? 1 : 0
    );
  }, 0);
}

function scoreRelationships(answers, scenarioId) {
  const submitted = answers.relationships || {};
  const correct = RELATIONSHIP_ANSWERS[scenarioId] || {};

  return Object.keys(correct).reduce((score, questionId) => {
    return score + (
      submitted[questionId] === correct[questionId] ? 2 : 0
    );
  }, 0);
}

function scorePriority(answers, scenarioId) {
  return answers.priorityDriverId === PRIORITY_ANSWERS[scenarioId]
    ? 4
    : 0;
}

function scoreImpact(answers, scenarioId) {
  return answers.impactOptionId === IMPACT_ANSWERS[scenarioId]
    ? 2
    : 0;
}

export function scoreResponse(answers = {}, scenarioId) {
  const scenario = getValueTreeCase(scenarioId);

  if (!scenario || !PRIORITY_ANSWERS[scenarioId]) {
    return {
      placements: 0,
      relationships: 0,
      priority: 0,
      impact: 0,
      total: 0,
      maximum: VALUE_TREE_MAX_SCORE,
    };
  }

  const placementScore = scorePlacements(answers, scenario);
  const relationshipScore = scoreRelationships(answers, scenarioId);
  const priorityScore = scorePriority(answers, scenarioId);
  const impactScore = scoreImpact(answers, scenarioId);

  return {
    placements: placementScore,
    relationships: relationshipScore,
    priority: priorityScore,
    impact: impactScore,
    total:
      placementScore +
      relationshipScore +
      priorityScore +
      impactScore,
    maximum: VALUE_TREE_MAX_SCORE,
  };
}
