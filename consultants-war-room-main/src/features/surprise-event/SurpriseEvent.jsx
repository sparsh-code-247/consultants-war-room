
const EVENT_ANSWER_KEY = {
  budgetShock: {
    decision: "B",
    alternativeDecisions: {
      A: [
        /\bresults?\b/,
        /\bfunding\b|\bbudget\b/,
        /\bcritical\b|\bpriority\b|\bhigh[- ]value\b/,
      ],
    },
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
    alternativeDecisions: {
      A: [
        /\bmargin\b|\bprofit/,
        /\bcost\b|\bfinancial/,
        /\bcustomer\b|\bprice[- ]sensitivity\b|\belasticity\b/,
      ],
    },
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
    alternativeDecisions: {
      C: [
        /\btemporary\b|\bshort[- ]term\b/,
        /\bretain\b|\bretention\b|\bcontinuity\b/,
        /\bconcern\b|\bfeedback\b|\broot cause\b|\bunderstand\b/,
      ],
    },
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
    alternativeDecisions: {
      D: [
        /\bconcern\b|\bdisagreement\b/,
        /\bevidence\b|\breassess\b|\brevisit\b/,
        /\bgovernance\b|\bescalat\b|\bsenior leadership\b/,
      ],
    },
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

function matchesAll(text, patterns) {
  return patterns.every((pattern) => pattern.test(text));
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

  const selectedDecision = answers.decision;
  const rationaleText = normalise(answers.rationale);

  const isPrimaryDecision =
    selectedDecision === key.decision;

  const alternativeCriteria =
    key.alternativeDecisions?.[selectedDecision];

  const isDefensibleAlternative =
    Boolean(alternativeCriteria) &&
    matchesAll(rationaleText, alternativeCriteria);

  const decision =
    isPrimaryDecision || isDefensibleAlternative ? 3 : 0;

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
