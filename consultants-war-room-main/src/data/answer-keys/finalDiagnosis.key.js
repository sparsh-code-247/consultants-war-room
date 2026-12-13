
const ANSWER_KEY = {
  growthTrap: {
    diagnosis: "B",
    implication: "C",
  },
  costSpiral: {
    diagnosis: "A",
    implication: "D",
  },
  customerExodus: {
    diagnosis: "C",
    implication: "B",
  },
  peopleBreakdown: {
    diagnosis: "D",
    implication: "A",
  },
  perfectStorm: {
    diagnosis: "C",
    implication: "D",
  },
};

export function scoreResponse(answers = {}, scenarioId) {
  const key = ANSWER_KEY[scenarioId];

  if (!key) {
    return { total: 0, maximum: 4 };
  }

  const diagnosis = answers.diagnosis === key.diagnosis ? 2 : 0;
  const implication = answers.implication === key.implication ? 2 : 0;

  return {
    diagnosis,
    implication,
    total: diagnosis + implication,
    maximum: 4,
  };
}
