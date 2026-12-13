
const FRAMEWORK_RELEVANCE = Object.freeze({
  mece: 4,
  fishbone: 4,
  pareto: 4,
  valueDriverTree: 3.5,
  bmc: 3,
  scqa: 2,
  changeReadiness: 2,
  pdca: 1.5,
  raci: 1,
  ansoff: 1,
});

const FRAMEWORK_FUNCTIONS = Object.freeze({
  mece: ["problemStructuring"],
  fishbone: ["causeAnalysis"],
  pareto: ["prioritisation"],
  valueDriverTree: ["causeAnalysis", "prioritisation"],
  bmc: ["problemStructuring"],
  scqa: ["problemStructuring"],
  changeReadiness: ["causeAnalysis"],
  pdca: ["causeAnalysis", "prioritisation"],
  raci: [],
  ansoff: ["prioritisation"],
});

const VALID_FUNCTIONS = [
  "problemStructuring",
  "causeAnalysis",
  "prioritisation",
];

export function scoreFrameworkSelection(frameworkIds = []) {
  const ids = Array.isArray(frameworkIds) ? frameworkIds : [];
  const uniqueIds = [...new Set(ids)];

  const validSelection =
    uniqueIds.length === ids.length &&
    uniqueIds.length >= 2 &&
    uniqueIds.length <= 3 &&
    uniqueIds.every((id) =>
      Object.hasOwn(FRAMEWORK_RELEVANCE, id)
    );

  if (!validSelection) {
    return {
      valid: false,
      relevance: 0,
      complementarity: 0,
      total: 0,
      maximum: 12,
    };
  }

  const averageRelevance =
    uniqueIds.reduce(
      (total, id) => total + FRAMEWORK_RELEVANCE[id],
      0
    ) / uniqueIds.length;

  const relevance = (averageRelevance / 4) * 8;

  const coveredFunctions = new Set(
    uniqueIds.flatMap((id) => FRAMEWORK_FUNCTIONS[id])
  );

  const functionsCovered = VALID_FUNCTIONS.filter((fn) =>
    coveredFunctions.has(fn)
  ).length;

  const complementarity =
    functionsCovered === 3 ? 4 : functionsCovered;

  return {
    valid: true,
    averageRelevance,
    relevance,
    functionsCovered,
    complementarity,
    total: relevance + complementarity,
    maximum: 12,
  };
}

export { FRAMEWORK_RELEVANCE, FRAMEWORK_FUNCTIONS };
