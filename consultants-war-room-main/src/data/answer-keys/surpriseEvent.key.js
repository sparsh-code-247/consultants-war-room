
const EVENT_ANSWER_KEY = {
  budgetShock: {
    decision: "B",
    alternativeDecision: "A",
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
    alternativeGroups: [
      [/\bprotect\b/, /\bprioriti[sz]/, /\bcritical\b/],
      [/\bfund/, /\brecover/, /\breallocat/, /\bsavings\b/, /\bcost reduction\b/],
      [/\bmargin\b/, /\bcash flow\b/, /\bcost control\b/, /\bcontingency\b/, /\bfinancial safeguard/],
    ],
  },

  competitiveThreat: {
    decision: "D",
    alternativeDecision: "A",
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
    alternativeGroups: [
      [/\bsustainab/, /\bprofitab/, /\bmargin\b/, /\bfinancially viable\b/],
      [/\bmargin analys/, /\bmargin\b/, /\bprofit analys/, /\bcost analys/],
      [/\bprice[- ]sensitive\b/, /\bprice is decisive\b/, /\bpricing drives\b/, /\bprice factor\b/],
    ],
  },

  employeeCrisis: {
    decision: "A",
    alternativeDecision: "C",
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
    alternativeGroups: [
      [/\btemporary\b/, /\bshort[- ]term\b/, /\binterim\b/],
      [/\bconsult/, /\bengag/, /\blisten/, /\bfeedback\b/],
      [/\broot cause\b/, /\bunderlying cause\b/, /\baddress.*concern/, /\bresolve.*concern/],
      [/\bcontinuity\b/, /\boperat/, /\bknowledge transfer\b/],
    ],
  },

  clientConflict: {
    decision: "C",
    alternativeDecision: "D",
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
    alternativeGroups: [
      [/\bunderstand\b/, /\bconcern/, /\bconsult/, /\bdiscuss/],
      [/\bevidence\b/, /\breassess/, /\brevisit/, /\breview/],
      [/\bgovernance\b/, /\bescalat/, /\boversight\b/, /\bdecision[- ]making authority\b/],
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

function matchesAllGroups(text, groups = []) {
  return groups.every((group) => matchesAny(text, group));
}

export function scoreResponse(answers = {}, eventId) {
  const key = EVENT_ANSWER_KEY[eventId];

  if (!key) {
    return {
      decision: 0,
      rationale: 0,
      total: 0,
      maximum: 5,
      reviewRequired: false,
    };
  }

  const submittedDecision = String(answers.decision || "").toUpperCase();
  const rationaleText = normalise(answers.rationale);

  const rationale =
    (matchesAny(rationaleText, key.rationaleConcepts) ? 1 : 0) +
    (matchesAny(rationaleText, key.stakeholderConcepts) ? 1 : 0);

  const isPrimaryDecision = submittedDecision === key.decision;
  const isApprovedAlternative =
    submittedDecision === key.alternativeDecision;

  const alternativeIsDefensible =
    isApprovedAlternative &&
    matchesAllGroups(rationaleText, key.alternativeGroups);

  const decision =
    isPrimaryDecision || alternativeIsDefensible ? 3 : 0;

  const wordCount = rationaleText
    ? rationaleText.split(" ").filter(Boolean).length
    : 0;

  const substantialRationale =
    rationaleText.length >= 40 && wordCount >= 7;

  const isValidOption = ["A", "B", "C", "D"].includes(
    submittedDecision
  );

  const reviewRequired =
    isValidOption &&
    !isPrimaryDecision &&
    !alternativeIsDefensible &&
    substantialRationale;

  return {
    decision,
    rationale,
    total: decision + rationale,
    maximum: 5,
    reviewRequired,
    reviewReason: reviewRequired
      ? "The team selected a non-standard decision and provided a substantial rationale. Facilitator evaluation is required."
      : null,
    submittedDecision,
    submittedRationale: answers.rationale || "",
  };
}
