
const EVENT_ANSWER_KEY = {
  budgetShock: {
    decision: "B",
    rationaleConcepts: [
      /\bprioriti[sz]/,
      /\bhigh(?:est)?[- ]value\b/,
      /\bimpact\b/,
      /\bphase\b/,
      /\bdefer\b/,
      /\btrade[- ]?off/,
      /\bcritical initiatives\b/,
    ],
    stakeholderConcepts: [
      /\bstakeholder/,
      /\bleadership/,
      /\bcommunicat/,
      /\bexpectation/,
      /\bresource/,
      /\bbudget/,
      /\bfinancial/,
    ],
  },

  competitiveThreat: {
    decision: "D",
    rationaleConcepts: [
      /\bsegment/,
      /\btargeted\b/,
      /\bcustomer/,
      /\bcompetit/,
      /\bmarket/,
      /\bdemand/,
    ],
    stakeholderConcepts: [
      /\bmargin/,
      /\bprofit/,
      /\bcost/,
      /\bvalue/,
      /\bpricing/,
      /\bposition/,
      /\bdifferentiat/,
    ],
  },

  employeeCrisis: {
    decision: "A",
    rationaleConcepts: [
      /\bengag/,
      /\bconsult/,
      /\blisten/,
      /\bunderstand/,
      /\bconcern/,
      /\bfeedback/,
      /\bresistance/,
    ],
    stakeholderConcepts: [
      /\bretain/,
      /\bretention/,
      /\bcontinuity/,
      /\bknowledge/,
      /\bworkforce/,
      /\bemployee/,
      /\boperat/,
      /\btraining/,
    ],
  },

  clientConflict: {
    decision: "C",
    rationaleConcepts: [
      /\bconcern/,
      /\bunderstand/,
      /\brevisit/,
      /\breassess/,
      /\bevidence/,
      /\bfeedback/,
      /\btrade[- ]?off/,
    ],
    stakeholderConcepts: [
      /\balternative/,
      /\boption/,
      /\btransparent/,
      /\btrust/,
      /\bcommunicat/,
      /\bbenefit/,
      /\brisk/,
      /\bimpact/,
    ],
  },
};

function normalise(value) {
  return String(value || "")
    .toLowerCase()
    .replace(/[^a-z0-9\s-]/g, " ")
    .replace(/\s+/g, " ")
    .trim();
}

function matchesAny(text, patterns) {
  return patterns.some((pattern) => pattern.test(text));
}

export function scoreResponse(answers = {}, eventId) {
  const key = EVENT_ANSWER_KEY[eventId];

  if (!key) {
    return {
      decision: 0,
      rationale: 0,
      total: 0,
      maximum: 5,
    };
  }

  const decision = answers.decision === key.decision ? 3 : 0;
  const rationaleText = normalise(answers.rationale);

  const rationale =
    (matchesAny(rationaleText, key.rationaleConcepts) ? 1 : 0) +
    (matchesAny(rationaleText, key.stakeholderConcepts) ? 1 : 0);

  return {
    decision,
    rationale,
    total: decision + rationale,
    maximum: 5,
  };
}
