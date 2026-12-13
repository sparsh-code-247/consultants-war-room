
import { scoreResponse as scoreMece } from "../../data/answer-keys/mece.key.js";
import { scoreResponse as scoreFishbone } from "../../data/answer-keys/fishbone.key.js";
import { scoreResponse as scorePareto } from "../../data/answer-keys/pareto.key.js";
import { scoreResponse as scoreAnsoff } from "../../data/answer-keys/ansoff.key.js";
import { scoreResponse as scoreBmc } from "../../data/answer-keys/bmc.key.js";
import { scoreResponse as scorePdca } from "../../data/answer-keys/pdca.key.js";
import { scoreResponse as scoreRaci } from "../../data/answer-keys/raci.key.js";
import { scoreResponse as scoreValueDriverTree } from "../../data/answer-keys/valueDriverTree.key.js";
import { scoreResponse as scoreScqa } from "../../data/answer-keys/scqa.key.js";
import { scoreResponse as scoreChangeReadiness } from "../../data/answer-keys/changeReadiness.key.js";

const SCENARIO_LETTERS = {
  growthTrap: "A",
  costSpiral: "B",
  customerExodus: "C",
  peopleBreakdown: "D",
  perfectStorm: "E",
};

const FRAMEWORK_EVALUATORS = {
  mece: (answers, scenarioId) =>
    scoreMece(answers, SCENARIO_LETTERS[scenarioId]),

  fishbone: (answers, scenarioId) =>
    scoreFishbone(answers, SCENARIO_LETTERS[scenarioId]),

  pareto: scorePareto,
  ansoff: scoreAnsoff,
  bmc: scoreBmc,
  pdca: scorePdca,
  raci: scoreRaci,
  valueDriverTree: scoreValueDriverTree,
  scqa: scoreScqa,
  changeReadiness: scoreChangeReadiness,
};

export function scoreFrameworkActivity(
  frameworkId,
  answers = {},
  scenarioId
) {
  const evaluator = FRAMEWORK_EVALUATORS[frameworkId];

  if (!evaluator || !scenarioId) {
    return {
      frameworkId,
      rawScore: 0,
      rawMaximum: 0,
      percentage: 0,
    };
  }

  const result = evaluator(answers, scenarioId);

  const rawScore = Number(result.rawScore ?? result.total ?? 0);
  const rawMaximum = Number(
    result.rawMaxScore ?? result.maximum ?? 0
  );

  const safeMaximum =
    Number.isFinite(rawMaximum) && rawMaximum > 0
      ? rawMaximum
      : 0;

  const safeScore = Number.isFinite(rawScore)
    ? Math.min(Math.max(rawScore, 0), safeMaximum)
    : 0;

  return {
    frameworkId,
    rawScore: safeScore,
    rawMaximum: safeMaximum,
    percentage:
      safeMaximum > 0 ? (safeScore / safeMaximum) * 100 : 0,
    breakdown: result.breakdown || result,
  };
}

export function scoreFrameworkApplication(
  selectedFrameworks = [],
  activities = {}
) {
  if (
    !Array.isArray(selectedFrameworks) ||
    selectedFrameworks.length < 2 ||
    selectedFrameworks.length > 3 ||
    new Set(selectedFrameworks).size !== selectedFrameworks.length
  ) {
    return {
      valid: false,
      frameworkScores: [],
      averagePercentage: 0,
      score: 0,
      maximum: 24,
    };
  }

  const frameworkScores = selectedFrameworks.map((frameworkId) => {
    const savedScore = activities[frameworkId]?.score;

    return savedScore || {
      frameworkId,
      rawScore: 0,
      rawMaximum: 0,
      percentage: 0,
    };
  });

  const averagePercentage =
    frameworkScores.reduce(
      (total, item) => total + item.percentage,
      0
    ) / frameworkScores.length;

  return {
    valid: true,
    frameworkScores,
    averagePercentage,
    score: (averagePercentage / 100) * 24,
    maximum: 24,
  };
}
