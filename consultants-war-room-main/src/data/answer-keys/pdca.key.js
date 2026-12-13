
import { getPdcaCase } from "../../features/framework-activities/pdca/pdcaConfig";

const MAX_SCORE = 18;
const CLASSIFICATION_MAX = 8;
const SEQUENCE_MAX = 6;
const DECISION_MAX = 4;

function scoreClassification(answers, scenario) {
  const classifications = answers.classifications || {};

  return scenario.cards.reduce((score, card) => {
    return score + (
      classifications[card.id] === card.phase ? 1 : 0
    );
  }, 0);
}

function scoreSequence(answers, scenario) {
  const sequence = Array.isArray(answers.sequence)
    ? answers.sequence
    : [];

  const expectedCards = [...scenario.cards]
    .sort((a, b) => a.order - b.order);

  const expectedIds = expectedCards.map((card) => card.id);
  const uniqueCards = new Set(sequence);

  // All eight cards must be present exactly once.
  if (
    sequence.length !== expectedIds.length ||
    uniqueCards.size !== expectedIds.length ||
    !expectedIds.every((id) => uniqueCards.has(id))
  ) {
    return 0;
  }

  const marksPerStep = SEQUENCE_MAX / expectedIds.length;

  return expectedIds.reduce((score, expectedId, index) => {
    return score + (
      sequence[index] === expectedId ? marksPerStep : 0
    );
  }, 0);
}

function scoreDecision(answers, scenario) {
  return answers.decision === scenario.decisionAnswer
    ? DECISION_MAX
    : 0;
}

export function scoreResponse(answers = {}, scenarioId) {
  const scenario = getPdcaCase(scenarioId);

  if (!scenario) {
    return {
      classification: 0,
      sequence: 0,
      decision: 0,
      total: 0,
      maximum: MAX_SCORE,
    };
  }

  const classification = scoreClassification(answers, scenario);
  const sequence = scoreSequence(answers, scenario);
  const decision = scoreDecision(answers, scenario);

  const total = classification + sequence + decision;

  return {
    classification,
    sequence,
    decision,
    total,
    maximum: MAX_SCORE,
  };
}
