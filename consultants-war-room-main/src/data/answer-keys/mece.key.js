
import {
  MECE_CASES,
  getMeceScenarioKey,
} from "../../features/framework-activities/mece/meceConfig";

const SCENARIO_IDS = ["A", "B", "C", "D", "E"];

function scoreExplanation(answer = "") {
  if (typeof answer !== "string" || !answer.trim()) {
  return {
    conceptualUnderstanding: 0,
    scenarioApplication: 0,
    total: 0,
  };
}

  const text = answer.toLowerCase();

  const noOverlap =
    /no overlap|non.overlap|not duplicated|no duplication|without duplication|each issue.*once|one category only/.test(text);

  const fullCoverage =
    /full coverage|complete coverage|all issues|every issue|nothing.*miss|no issue.*miss|without omission|no omission|entire issue/.test(text);

  const conceptualMark =
    noOverlap && fullCoverage ? 1 : 0;

  const applicationMark =
    /decision|prioriti|responsib|accountab|clearer analysis|resource allocation|invest|root cause|action|ownership/.test(text)
      ? 1
      : 0;

  return {
    conceptualUnderstanding: conceptualMark,
    scenarioApplication: applicationMark,
    total: conceptualMark + applicationMark,
  };
}

export const meceAnswerKeys = Object.fromEntries(
  SCENARIO_IDS.map((scenarioId) => {
    const scenario = MECE_CASES[scenarioId];

    return [
      scenarioId,
      {
        classification: Object.fromEntries(
          scenario.cards.map(([cardId, , , correctAnswer]) => [
            cardId,
            correctAnswer,
          ])
        ),

        repairChallenge: scenario.repair.answer,
      },
    ];
  })
);

export function scoreResponse(
  answers = {},
  scenarioId = "A"
) {
  const scenarioKey = getMeceScenarioKey(scenarioId);
  const answerKey = meceAnswerKeys[scenarioKey];

  if (!answerKey) {
    throw new Error(
      `MECE answer key not found for scenario: ${scenarioId}`
    );
  }

  const classification = answers.classification || {};

  const classificationScore = Object.entries(
    answerKey.classification
  ).reduce(
    (score, [cardId, correctAnswer]) =>
      score + (
        classification[cardId] === correctAnswer ? 1 : 0
      ),
    0
  );

  const repairScore =
    answers.repairChallenge === answerKey.repairChallenge
      ? 4
      : 0;

  const explanationBreakdown = scoreExplanation(
    answers.explanation
  );

  const explanationScore = explanationBreakdown.total;

  return {
    frameworkId: "MECE",
    scenarioId,
    rawScore:
      classificationScore +
      repairScore +
      explanationScore,
    rawMaxScore: 18,

    breakdown: {
      classification: {
        score: classificationScore,
        maxScore: 12,
      },

      repairChallenge: {
        score: repairScore,
        maxScore: 4,
      },

      explanation: {
        score: explanationScore,
        maxScore: 2,
        criteria: explanationBreakdown,
      },
    },
  };
}
