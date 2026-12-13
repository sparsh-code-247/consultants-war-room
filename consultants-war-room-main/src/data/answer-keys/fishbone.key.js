
import { getFishboneCase } from "../../features/framework-activities/fishbone/fishboneConfig";

const scoreClassification = (scenario, answers = {}) => {
  const mapping = answers.causeMapping || {};

  return scenario.cards
    .filter((card) => !card.isDistractor)
    .reduce(
      (score, card) =>
        score + (mapping[card.id] === card.correctBranchId ? 1 : 0),
      0
    );
};

const scorePriorities = (scenario, answers = {}) => {
  const selected = Array.isArray(answers.priorityCauses)
    ? [...new Set(answers.priorityCauses)].slice(0, 2)
    : [];

  const accepted = new Set([
    ...(scenario.priorityCauseIds || []),
    ...(scenario.acceptablePriorityCauseIds || []),
  ]);

  return selected.reduce(
    (score, id) => score + (accepted.has(id) ? 2 : 0),
    0
  );
};

const scoreJustification = (answer) => {
  if (typeof answer !== "string" || !answer.trim()) return 0;

  const text = answer.toLowerCase();

  const evidence =
    /\b(evidence|data|finding|report|metric|trend|records|feedback|percentage|increase|decrease|delay|complaint|cost|sales|inventory|forecast|attrition|performance)\b/.test(text);

  const reasoning =
    /\b(because|therefore|impact|affect|contribut|result|lead|cause|priority|priorit|critical|significant|underlying|root|drive|explain)\b/.test(text);

  return Number(evidence) + Number(reasoning);
};

export const scoreResponse = (answers = {}, scenarioId) => {
  const scenario = getFishboneCase(scenarioId);

  if (!scenario) {
    return {
      classification: 0,
      priority: 0,
      justification: 0,
      total: 0,
      maximum: 18,
    };
  }

  const classification = scoreClassification(scenario, answers);
  const priority = scorePriorities(scenario, answers);
  const justification = scoreJustification(answers.justification);

  return {
    classification,
    priority,
    justification,
    total: classification + priority + justification,
    maximum: 18,
  };
};
