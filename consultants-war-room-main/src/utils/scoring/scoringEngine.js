import {
  frameworkRegistry,
  isValidFrameworkSelection,
} from "../../data/frameworkRegistry.js";

import { scoreMission1 as scoreMission1Key } from "../../data/answer-keys/mission1.key.js";
import { scoreResponse as scoreDiagnosis } from "../../data/answer-keys/finalDiagnosis.key.js";

import { scoreResponse as scoreMECE } from "../../data/answer-keys/mece.key.js";
import { scoreResponse as scoreFishbone } from "../../data/answer-keys/fishbone.key.js";
import { scoreResponse as scorePareto } from "../../data/answer-keys/pareto.key.js";
import { scoreResponse as scoreAnsoff } from "../../data/answer-keys/ansoff.key.js";
import { scoreResponse as scoreBMC } from "../../data/answer-keys/bmc.key.js";
import { scoreResponse as scorePDCA } from "../../data/answer-keys/pdca.key.js";
import { scoreResponse as scoreRACI } from "../../data/answer-keys/raci.key.js";
import { scoreResponse as scoreValueDriverTree } from "../../data/answer-keys/valueDriverTree.key.js";
import { scoreResponse as scoreSCQA } from "../../data/answer-keys/scqa.key.js";
import { scoreResponse as scoreChangeReadiness } from "../../data/answer-keys/changeReadiness.key.js";

import { scoreBoardroomBudget } from "../../data/answer-keys/boardroomBudget.key.js";
import { scoreChangeManagement } from "../../data/answer-keys/changeManagement.key.js";
import { scoreEthics } from "../../data/answer-keys/ethics.key.js";
import { scoreResponse as scoreSurpriseEvent } from "../../data/answer-keys/surpriseEvent.key.js";

import { scoreFinalRecommendation } from "../../data/answer-keys/finalRecommendation.key.js";

const FRAMEWORK_EVALUATORS = {
  mece: scoreMECE,
  fishbone: scoreFishbone,
  pareto: scorePareto,
  ansoff: scoreAnsoff,
  bmc: scoreBMC,
  pdca: scorePDCA,
  raci: scoreRACI,
  valueDriverTree: scoreValueDriverTree,
  scqa: scoreSCQA,
  changeReadiness: scoreChangeReadiness,
};

const SCENARIO_LETTERS = {
  growthTrap: "A",
  costSpiral: "B",
  customerExodus: "C",
  peopleBreakdown: "D",
  perfectStorm: "E",
};

const COMPLEMENTARITY_FUNCTIONS = {
  mece: ["problemStructuring"],
  bmc: ["problemStructuring"],
  scqa: ["problemStructuring"],

  fishbone: ["causeAnalysis"],
  pdca: ["causeAnalysis", "prioritisation"],
  valueDriverTree: ["causeAnalysis", "prioritisation"],
  changeReadiness: ["causeAnalysis"],

  pareto: ["prioritisation"],
  ansoff: ["prioritisation"],
  raci: [],
};

function roundScore(value) {
  return Math.round((value + Number.EPSILON) * 100) / 100;
}

function clampScore(value, maximum) {
  return Math.min(maximum, Math.max(0, Number(value) || 0));
}

function getSelectedFrameworks(gameState = {}) {
  return [...new Set(
    (gameState.frameworks?.selected || []).filter(
      (id) => FRAMEWORK_EVALUATORS[id]
    )
  )];
}

// MISSION 1 — 15 MARKS

export function scoreMission1(gameState = {}) {
  return scoreMission1Key(
    gameState.mission1 || {},
    gameState.session?.scenarioId
  );
}

// MISSION 2 — 40 MARKS

export function scoreFrameworkActivity(
  frameworkId,
  answers = {},
  scenarioId
) {
  const evaluator = FRAMEWORK_EVALUATORS[frameworkId];

  if (!evaluator) {
    return {
      frameworkId,
      total: 0,
      maximum: 0,
      percentage: 0,
    };
  }

  const evaluatorScenario =
    frameworkId === "mece"
      ? SCENARIO_LETTERS[scenarioId] || scenarioId
      : scenarioId;

  const result = evaluator(answers, evaluatorScenario);

  const rawScore = result.rawScore ?? result.total ?? 0;
  const rawMaximum =
    result.rawMaxScore ?? result.maximum ?? 0;

  const total = clampScore(rawScore, rawMaximum);
  const percentage =
    rawMaximum > 0 ? (total / rawMaximum) * 100 : 0;

  return {
    frameworkId,
    total,
    maximum: rawMaximum,
    percentage: roundScore(percentage),
    breakdown: result.breakdown || {},
  };
}

export function scoreFrameworkComplementarity(selectedFrameworks = []) {
  const coveredFunctions = new Set();

  selectedFrameworks.forEach((frameworkId) => {
    (COMPLEMENTARITY_FUNCTIONS[frameworkId] || []).forEach(
      (functionName) => coveredFunctions.add(functionName)
    );
  });

  const distinctFunctions = coveredFunctions.size;
  const bonus = distinctFunctions === 3 ? 1 : 0;

  return {
    problemStructuring: coveredFunctions.has("problemStructuring"),
    causeAnalysis: coveredFunctions.has("causeAnalysis"),
    prioritisation: coveredFunctions.has("prioritisation"),
    distinctFunctions,
    bonus,
    total: distinctFunctions + bonus,
    maximum: 4,
  };
}

export function scoreMission2(gameState = {}) {
  const scenarioId = gameState.session?.scenarioId;
  const selectedFrameworks = getSelectedFrameworks(gameState);

  const frameworkScores = selectedFrameworks.map((frameworkId) => {
    const answers =
      gameState.frameworks?.activities?.[frameworkId]?.answers || {};

    return scoreFrameworkActivity(
      frameworkId,
      answers,
      scenarioId
    );
  });

  const averageFrameworkPercentage =
    frameworkScores.length > 0
      ? frameworkScores.reduce(
          (sum, item) => sum + item.percentage,
          0
        ) / frameworkScores.length
      : 0;

const frameworkSelectionTimedOut = (
  gameState.timer?.expiredBlocks || []
).includes("frameworkSelection");

const hasValidFrameworkSelection =
  isValidFrameworkSelection(selectedFrameworks);

const toolkitApplication =
  frameworkSelectionTimedOut && !hasValidFrameworkSelection
    ? 0
    : roundScore(
        (averageFrameworkPercentage / 100) * 24
      );

  const relevanceRatings = selectedFrameworks.map((frameworkId) => {
    const framework = frameworkRegistry.find(
      (item) => item.id === frameworkId
    );

    return Number(framework?.relevanceRating) || 0;
  });

  const averageRelevance =
    relevanceRatings.length > 0
      ? relevanceRatings.reduce((sum, rating) => sum + rating, 0) /
        relevanceRatings.length
      : 0;

  const frameworkRelevance = roundScore(
    (averageRelevance / 4) * 8
  );

  const complementarity = scoreFrameworkComplementarity(
    selectedFrameworks
  );

  const diagnosisResult = scoreDiagnosis(
    gameState.diagnosis?.answers || {},
    scenarioId
  );

  const finalDiagnosis = clampScore(
    diagnosisResult.total,
    4
  );

  const total = roundScore(
    frameworkRelevance +
    complementarity.total +
    toolkitApplication +
    finalDiagnosis
  );

  return {
    frameworkRelevance,
    complementarity: complementarity.total,
    toolkitApplication,
    finalDiagnosis,
    frameworkScores,
    complementarityDetails: complementarity,
    diagnosisBreakdown: diagnosisResult,
    total,
    maximum: 40,
  };
}

// MISSION 3 — 30 MARKS

export function scoreMission3(gameState = {}) {
  const scenarioId = gameState.session?.scenarioId;
  const challenges = gameState.challenges || {};

  const budgetResult = scoreBoardroomBudget(
    gameState.boardroom || {},
    scenarioId
  );

  const changeResult = scoreChangeManagement(
    challenges.changeManagement?.answers || {}
  );

  const ethicsResult = scoreEthics(
    challenges.ethicalDilemma?.answers || {}
  );

  const surpriseResult = scoreSurpriseEvent(
    challenges.surpriseEventAnswers || {},
    challenges.surpriseEventId
  );

  const boardroomBudget = clampScore(budgetResult.total, 13);
  const changeManagement = clampScore(changeResult.total, 7);
  const ethics = clampScore(ethicsResult.total, 5);
  const surpriseEvent = clampScore(surpriseResult.total, 5);

  return {
    boardroomBudget,
    changeManagement,
    ethics,
    surpriseEvent,
    breakdown: {
      boardroomBudget: budgetResult,
      changeManagement: changeResult,
      ethics: ethicsResult,
      surpriseEvent: surpriseResult,
    },
    total: roundScore(
      boardroomBudget +
      changeManagement +
      ethics +
      surpriseEvent
    ),
    maximum: 30,
  };
}

// FINAL RECOMMENDATION — 15 MARKS

export function scoreFinalRecommendationForGame(gameState = {}) {
  const answers = gameState.finalRationale?.answers || {};
  const selectedFrameworks = getSelectedFrameworks(gameState);
  const allocations =
    gameState.boardroom?.budgetAllocations || {};

  const result = scoreFinalRecommendation(
    answers,
    selectedFrameworks,
    allocations
  );

  return {
    frameworkSelection: clampScore(
      result.frameworkSelection,
      5
    ),
    budgetAlignment: clampScore(
      result.budgetAlignment,
      5
    ),
    recommendationQuality: clampScore(
      result.recommendationQuality,
      5
    ),
    total: clampScore(result.total, 15),
    maximum: 15,
  };
}

// OVERALL SCORE — 100 MARKS

export function scoreEntireGame(gameState = {}) {
  const mission1 = scoreMission1(gameState);
  const mission2 = scoreMission2(gameState);
  const mission3 = scoreMission3(gameState);
  const finalRecommendation =
    scoreFinalRecommendationForGame(gameState);

  const totalScore = roundScore(
    mission1.total +
    mission2.total +
    mission3.total +
    finalRecommendation.total
  );

const performanceBand =
  totalScore >= 85
    ? "Exceptional"
    : totalScore >= 70
      ? "Strong"
      : totalScore >= 50
        ? "Developing"
        : "Needs Improvement";

  const frameworkFeedback = Object.fromEntries(
  mission2.frameworkScores.map((frameworkScore) => [
    frameworkScore.frameworkId,
    {
      frameworkId: frameworkScore.frameworkId,
      name:
        frameworkRegistry.find(
          (item) => item.id === frameworkScore.frameworkId
        )?.name || frameworkScore.frameworkId,
      score: frameworkScore.total,
      maxScore: frameworkScore.maximum,
      percentage: frameworkScore.percentage,
    },
  ])
);

  const assessmentComponents = [
    {
      id: "specialisation",
      title: "Consulting Specialisation",
      score: mission1.specialisation,
      maximum: 3,
    },
    {
      id: "clientManagement",
      title: "Client Management",
      score: mission1.clientManagement,
      maximum: 7,
    },
    {
      id: "engagementSetup",
      title: "Engagement Setup",
      score: mission1.engagementSetup,
      maximum: 5,
    },
    {
      id: "frameworkRelevance",
      title: "Framework Relevance",
      score: mission2.frameworkRelevance,
      maximum: 8,
    },
    {
      id: "complementarity",
      title: "Framework Complementarity",
      score: mission2.complementarity,
      maximum: 4,
    },
    {
      id: "toolkitApplication",
      title: "Framework Application",
      score: mission2.toolkitApplication,
      maximum: 24,
    },
    {
      id: "finalDiagnosis",
      title: "Final Diagnosis",
      score: mission2.finalDiagnosis,
      maximum: 4,
    },
    {
      id: "boardroomBudget",
      title: "Boardroom Budget",
      score: mission3.boardroomBudget,
      maximum: 13,
    },
    {
      id: "changeManagement",
      title: "Change Management",
      score: mission3.changeManagement,
      maximum: 7,
    },
    {
      id: "ethics",
      title: "Ethical Decision-Making",
      score: mission3.ethics,
      maximum: 5,
    },
    {
      id: "surpriseEvent",
      title: "Surprise Event",
      score: mission3.surpriseEvent,
      maximum: 5,
    },
    {
      id: "frameworkSelection",
      title: "Final Framework Selection",
      score: finalRecommendation.frameworkSelection,
      maximum: 5,
    },
    {
      id: "budgetAlignment",
      title: "Final Budget Alignment",
      score: finalRecommendation.budgetAlignment,
      maximum: 5,
    },
    {
      id: "recommendationQuality",
      title: "Recommendation Quality",
      score: finalRecommendation.recommendationQuality,
      maximum: 5,
    },
  ];

  const improvementAreas = assessmentComponents
    .map((component) => ({
      ...component,
      percentage: roundScore(
        (component.score / component.maximum) * 100
      ),
    }))
    .filter((component) => component.percentage < 60)
    .sort((a, b) => a.percentage - b.percentage)
    .slice(0, 3);

  return {
    scores: {
      mission1,
      mission2,
      mission3,
      finalRecommendation,
    },
    totalScore,
    maximum: 100,
    performanceBand,
    frameworkFeedback,
    improvementAreas,
  };
}
