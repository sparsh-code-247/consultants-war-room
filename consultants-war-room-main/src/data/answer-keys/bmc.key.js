import { getBmcCase } from "../../features/framework-activities/bmc/bmcConfig";

const MAX_SCORE = 18;

function scoreBlockMatches(answers, scenario) {
  const matches = answers.blockMatches || {};

  return scenario.informationCards.reduce((score, card) => {
    return score + (matches[card.id] === card.correctBlock ? 1 : 0);
  }, 0);
}

function scorePriorities(answers, scenario) {
  const selected = answers.priorityBlocks;

  if (!Array.isArray(selected) || selected.length !== 3) {
    return 0;
  }

  const unique = [...new Set(selected)];

  if (unique.length !== 3) {
    return 0;
  }

  return unique.reduce((score, blockId) => {
    return score + (scenario.priorityWeights[blockId] || 0);
  }, 0);
}

function normalise(text) {
  return String(text || "")
    .toLowerCase()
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