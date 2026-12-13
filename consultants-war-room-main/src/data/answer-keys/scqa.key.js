
import {
  SCQA_PARTS,
  getScqaCase,
  SCQA_MAX_SCORE,
} from "../../features/framework-activities/scqa/scqaConfig";

const CORRECT_NARRATIVE_INDEX = {
  growthTrap: 1,
  costSpiral: 1,
  customerExodus: 1,
  peopleBreakdown: 1,
  perfectStorm: 1,
};

function scoreActivity(answers = {}, activity) {
  if (!activity) return 0;

  const responses = answers[activity.id] || {};

  return activity.cards.reduce((score, card) => {
    return score + (
      responses[card.id] === card.correctPart ? 1 : 0
    );
  }, 0);
}

function scoreNarrative(answers = {}, scenarioId) {
  return Number(answers.narrativeChoice) ===
    CORRECT_NARRATIVE_INDEX[scenarioId]
    ? 4
    : 0;
}

export function scoreResponse(answers = {}, scenarioId) {
  const scenario = getScqaCase(scenarioId);

  if (!scenario || !(scenarioId in CORRECT_NARRATIVE_INDEX)) {
    return {
      activity1: 0,
      activity2: 0,
      narrative: 0,
      total: 0,
      maximum: SCQA_MAX_SCORE,
    };
  }

  const activity1 = scoreActivity(
    answers,
    scenario.activities[0]
  );

  const activity2 = scoreActivity(
    answers,
    scenario.activities[1]
  );

  const narrative = scoreNarrative(answers, scenarioId);

  return {
    activity1,
    activity2,
    narrative,
    total: activity1 + activity2 + narrative,
    maximum: SCQA_MAX_SCORE,
  };
}
