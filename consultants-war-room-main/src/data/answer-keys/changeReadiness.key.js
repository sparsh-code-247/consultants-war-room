
import {
  CHANGE_READINESS_MAX_SCORE,
  READINESS_DIMENSIONS,
  getChangeReadinessCase,
} from "../../features/framework-activities/change-readiness/changeReadinessConfig";

const PRIORITY_GAPS = {
  growthTrap: ["CAPABILITY", "ACCOUNTABILITY"],
  costSpiral: ["CAPABILITY", "PROCESSES"],
  customerExodus: ["PROCESSES", "ACCOUNTABILITY"],
  peopleBreakdown: ["CAPABILITY", "RESOURCES"],
  perfectStorm: ["PROCESSES", "ACCOUNTABILITY"],
};

// Part 1: Classification scoring (6 marks)
function scoreClassifications(answers = {}, scenario) {
  const submitted = answers.classifications || {};

  return READINESS_DIMENSIONS.reduce((score, dimension) => {
    const indicator = scenario.indicators.find(
      (item) => item.dimension === dimension.id
    );

    if (!indicator) return score;

    return score + (
      submitted[dimension.id] === indicator.expectedClassification ? 1 : 0
    );
  }, 0);
}

// Part 2: Priority gap scoring (6 marks)
function scorePriorityGaps(answers = {}, scenarioId) {
  const submitted = Array.isArray(answers.priorityGaps)
    ? answers.priorityGaps
    : [];

  const correct = PRIORITY_GAPS[scenarioId] || [];

  if (submitted.length !== 2 || new Set(submitted).size !== 2) {
    return 0;
  }

  return submitted.filter((id) => correct.includes(id)).length * 3;
}

// Part 3: Intervention scoring (4 marks)
function scoreInterventions(answers = {}, scenario) {
  const selectedGaps = Array.isArray(answers.priorityGaps)
    ? answers.priorityGaps
    : [];

  const interventions = answers.interventions || {};

  return selectedGaps.reduce((score, gapId) => {
    const selectedOption = scenario.interventionOptions.find(
      (option) => option.id === interventions[gapId]
    );

    // UI dimension IDs are uppercase; intervention target IDs are lowercase.
    const expectedTarget = gapId.toLowerCase();

    return score + (
      selectedOption?.targetGapId === expectedTarget ? 2 : 0
    );
  }, 0);
}

// Main scoring function
export function scoreResponse(answers = {}, scenarioId) {
  const scenario = getChangeReadinessCase(scenarioId);

  if (!scenario || !PRIORITY_GAPS[scenarioId]) {
    return {
      classification: 0,
      priorityGaps: 0,
      interventions: 0,
      total: 0,
      maximum: CHANGE_READINESS_MAX_SCORE,
    };
  }

  const classification = scoreClassifications(answers, scenario);

  const priorityGaps = scorePriorityGaps(
    answers,
    scenarioId
  );

  const interventions = scoreInterventions(
    answers,
    scenario
  );

  const total = classification + priorityGaps + interventions;

  return {
    classification,
    priorityGaps,
    interventions,
    total,
    maximum: CHANGE_READINESS_MAX_SCORE,
  };
}
