
import {
  PARETO_MAX_SCORE,
  getParetoCase,
} from "../../features/framework-activities/pareto/paretoConfig";

const MAX_RANKING_SCORE = 6;
const MAX_CUMULATIVE_SCORE = 6;
const MAX_PRIORITY_SCORE = 2;
const MAX_INTERPRETATION_SCORE = 2;

// The correct interpretation is option B (index 1)
// across all five Pareto cases.
const CORRECT_INTERPRETATION = 1;

function getExpectedCumulativeValues(scenario, itemId) {
  const sortedItems = [...scenario.items].sort(
    (a, b) => b.value - a.value
  );

  const total = sortedItems.reduce(
    (sum, item) => sum + item.value,
    0
  );

  if (total <= 0) return [];

  const acceptedRanks = scenario.acceptedRanks[itemId] || [];

  let runningTotal = 0;
  const cumulativeByRank = {};

  sortedItems.forEach((item, index) => {
    runningTotal += item.value;

    cumulativeByRank[index + 1] = Number(
      ((runningTotal / total) * 100).toFixed(1)
    );
  });

  // Multiple accepted ranks allow categories with equal
  // estimated impact to share a rank.
  return acceptedRanks
    .map((rank) => cumulativeByRank[rank])
    .filter((value) => Number.isFinite(value));
}

// Part 1: Category ranking (6 marks)
function scoreRanking(answers, scenario) {
  const ranks = answers.ranks || {};

  return scenario.items.reduce((score, item) => {
    const submittedRank = Number(ranks[item.id]);
    const acceptedRanks = scenario.acceptedRanks[item.id] || [];

    const isCorrect =
      ranks[item.id] !== "" &&
      ranks[item.id] != null &&
      acceptedRanks.includes(submittedRank);

    return score + (isCorrect ? 1 : 0);
  }, 0);
}

// Part 2: Cumulative impact (6 marks)

function scoreCumulativeImpact(answers, scenario) {
  const cumulative = answers.cumulative || {};
  const ranks = answers.ranks || {};

  // Match the exact order used by ParetoActivity.
  const rankedItems = [...scenario.items].sort((a, b) => {
    const rankA = ["1", "2", "3", "4", "5", "6"].includes(
      String(ranks[a.id])
    )
      ? Number(ranks[a.id])
      : 99;

    const rankB = ["1", "2", "3", "4", "5", "6"].includes(
      String(ranks[b.id])
    )
      ? Number(ranks[b.id])
      : 99;

    if (rankA !== rankB) {
      return rankA - rankB;
    }

    return b.value - a.value;
  });

  return rankedItems.reduce((score, item, index) => {
    const rawValue = cumulative[item.id];

    if (rawValue === "" || rawValue == null) {
      return score;
    }

    const submittedValue = Number(rawValue);
    const expectedValue = scenario.cumulative[index];

    if (
      !Number.isFinite(submittedValue) ||
      !Number.isFinite(expectedValue) ||
      submittedValue < 0 ||
      submittedValue > 100
    ) {
      return score;
    }

    return score +
      (Math.abs(submittedValue - expectedValue) <= 0.7 ? 1 : 0);
  }, 0);
}


// Part 3: Priority group (2 marks)
function scorePriority(answers, scenario) {
  if (
    answers.priorityAnswer === "" ||
    answers.priorityAnswer == null
  ) {
    return 0;
  }

  return Number(answers.priorityAnswer) === scenario.priorityAnswer
    ? MAX_PRIORITY_SCORE
    : 0;
}

// Part 4: Interpretation (2 marks)
function scoreInterpretation(answers) {
  if (
    answers.interpretationAnswer === "" ||
    answers.interpretationAnswer == null
  ) {
    return 0;
  }

  return Number(answers.interpretationAnswer) ===
    CORRECT_INTERPRETATION
    ? MAX_INTERPRETATION_SCORE
    : 0;
}

// Main scoring function
export function scoreResponse(answers = {}, scenarioId) {
  const scenario = getParetoCase(scenarioId);

  if (!scenario) {
    return {
      ranking: 0,
      cumulativeImpact: 0,
      priority: 0,
      interpretation: 0,
      total: 0,
      maximum: PARETO_MAX_SCORE,
    };
  }

  const ranking = scoreRanking(answers, scenario);

  const cumulativeImpact = scoreCumulativeImpact(
    answers,
    scenario
  );

  const priority = scorePriority(answers, scenario);

  const interpretation = scoreInterpretation(answers);

  const total =
    ranking +
    cumulativeImpact +
    priority +
    interpretation;

  return {
    ranking,
    cumulativeImpact,
    priority,
    interpretation,
    total,
    maximum: PARETO_MAX_SCORE,
  };
}
