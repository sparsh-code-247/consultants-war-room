import { getBmcCase } from "../../features/framework-activities/bmc/bmcConfig";

const MAX_SCORE = 18;

function scoreBlockMatches(answers, scenario) {
  const matches = answers.blockMatches || {};

  return scenario.informationCards.reduce((score, card) => {
    return score + (matches[card.id] === card.correctBlock ? 1 : 0);
  }, 0);
}

function scorePriorities(answers, scenario) {
  const selected = Array.isArray(answers.priorityBlocks)
    ? answers.priorityBlocks
    : [];

  const reasons = answers.priorityReasons || {};
  const unique = [...new Set(selected)].slice(0, 3);

  return unique.reduce((score, blockId) => {
    // Ignore invalid block IDs.
    if (!scenario.blocks.some((block) => block.id === blockId)) {
      return score;
    }

    let blockScore = 0;

    // 1 mark for selecting a relevant block.
    if (scenario.acceptedPriorityBlocks.includes(blockId)) {
      blockScore += 1;
    }

    // 1 mark for a relevant supporting explanation.
    const acceptedReasons =
      scenario.priorityReasonRubric?.[blockId] || [];

    if (matchesConcept(reasons[blockId], acceptedReasons)) {
      blockScore += 1;
    }

    return score + blockScore;
  }, 0);
}

function normalise(text) {
  return String(text || "")
    .toLowerCase()
    .replace(/[-–—]/g, " ")
    .replace(/[^\w\s%.-]/g, " ")
    .replace(/\s+/g, " ")
    .trim();
}

function matchesConcept(response, acceptedConcepts) {
  const text = normalise(response);

  return acceptedConcepts.some((concept) => {
    const target = normalise(concept);
    return target.length > 0 && text.includes(target);
  });
}

function scoreJustification(answers, scenario) {
  const response = answers.justification || "";
  const rubric = scenario.justificationRubric;

  if (!normalise(response)) {
    return 0;
  }

  const evidence = matchesConcept(response, rubric.evidence);
  const impact = matchesConcept(response, rubric.impact);
  const priority = matchesConcept(response, rubric.priority);

  return [evidence, impact, priority].filter(Boolean).length;
}

export function scoreResponse(answers = {}, scenarioId) {
  const scenario = getBmcCase(scenarioId);

  if (!scenario) {
    return {
      blockMatching: 0,
      priorities: 0,
      justification: 0,
      total: 0,
      maximum: MAX_SCORE,
    };
  }

  const blockMatching = scoreBlockMatches(answers, scenario);
  const priorities = scorePriorities(answers, scenario);
  const justification = scoreJustification(answers, scenario);

  const total = blockMatching + priorities + justification;

  return {
    blockMatching,
    priorities,
    justification,
    total,
    maximum: MAX_SCORE,
  };
}