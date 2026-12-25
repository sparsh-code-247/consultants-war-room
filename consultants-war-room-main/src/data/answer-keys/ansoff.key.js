
import {
  getAnsoffCase,
  ANSOFF_QUADRANTS,
} from "../../features/framework-activities/ansoff/ansoffConfig";

export function scoreResponse(answers = {}, scenarioId) {
  const scenario = getAnsoffCase(scenarioId);

  if (!scenario) {
    return {
      classification: 0,
      riskRanking: 0,
      total: 0,
      maximum: 16,
    };
  }

  const classification = scenario.initiatives.reduce(
    (score, initiative) =>
      answers.quadrantMatches?.[initiative.id] ===
      scenario.acceptedQuadrants[initiative.id]
        ? score + 2
        : score,
    0
  );

  const submittedRanks = ANSOFF_QUADRANTS.map(
    (quadrant) =>
      String(answers.riskRanking?.[quadrant.id] || "")
  );

  const allRanksPresent = submittedRanks.every(
    (rank) => ["1", "2", "3", "4"].includes(rank)
  );

  const allRanksUnique =
    new Set(submittedRanks).size === ANSOFF_QUADRANTS.length;

  const riskRanking = ANSOFF_QUADRANTS.reduce(
    (score, quadrant) => {
      const submittedRank = String(
        answers.riskRanking?.[quadrant.id] || ""
      );

      const isCorrect =
        submittedRank ===
        String(scenario.acceptedRiskOrder[quadrant.id]);

      return score + (isCorrect ? 2 : 0);
    },
    0
  );

  return {
    classification,
    riskRanking,
    total: classification + riskRanking,
    maximum: 16,
    breakdown: {
      classification,
      riskRanking,
      allRanksPresent,
      allRanksUnique,
    },
  };
}

import {
  getAnsoffCase,
  ANSOFF_QUADRANTS,
} from "../../features/framework-activities/ansoff/ansoffConfig";

export function scoreResponse(answers = {}, scenarioId) {
  const scenario = getAnsoffCase(scenarioId);

  if (!scenario) {
    return {
      classification: 0,
      riskRanking: 0,
      total: 0,
      maximum: 16,
    };
  }

  const classification = scenario.initiatives.reduce(
    (score, initiative) =>
      answers.quadrantMatches?.[initiative.id] ===
      scenario.acceptedQuadrants[initiative.id]
        ? score + 2
        : score,
    0
  );

  const submittedRanks = ANSOFF_QUADRANTS.map(
    (quadrant) =>
      String(answers.riskRanking?.[quadrant.id] || "")
  );

  const allRanksPresent = submittedRanks.every(
    (rank) => ["1", "2", "3", "4"].includes(rank)
  );

  const allRanksUnique =
    new Set(submittedRanks).size === ANSOFF_QUADRANTS.length;

  const riskRanking = ANSOFF_QUADRANTS.reduce(
    (score, quadrant) => {
      const submittedRank = String(
        answers.riskRanking?.[quadrant.id] || ""
      );

      const isCorrect =
        submittedRank ===
        String(scenario.acceptedRiskOrder[quadrant.id]);

      return score + (isCorrect ? 2 : 0);
    },
    0
  );

  return {
    classification,
    riskRanking,
    total: classification + riskRanking,
    maximum: 16,
    breakdown: {
      classification,
      riskRanking,
      allRanksPresent,
      allRanksUnique,
    },
  };
}
