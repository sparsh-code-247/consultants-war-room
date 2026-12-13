
const MAX_SCORE = 5;

const JUSTIFICATION_CONCEPTS = {
  evidenceAccuracy: [
    /\b(verified|verifiable|substantiated|confirmed)\b/i,
    /\b(accurate|accuracy|truthful|truth)\b/i,
    /\b(evidence|facts|actual results|measured results)\b/i,
    /\b(unverified|unsupported|unconfirmed|misleading)\b/i,
    /\b(report|disclose|represent|communicate)\b/i,
  ],
  integrityObjectivity: [
    /\b(integrity|ethical|ethically|honest|honesty)\b/i,
    /\b(objective|objectivity|impartial|independent)\b/i,
    /\b(pressure|influence|incentive|bonus|personal gain)\b/i,
    /\b(decline|refuse|reject|avoid|resist)\b/i,
    /\b(accountability|professional responsibility|trust)\b/i,
  ],
};

function hasConceptEvidence(text, patterns) {
  return patterns.some((pattern) => pattern.test(text));
}

export function scoreEthicsJustification(justification = "") {
  if (
    typeof justification !== "string" ||
    justification.trim().length < 20
  ) {
    return 0;
  }

  const text = justification.trim();
  let score = 0;

  if (
    hasConceptEvidence(
      text,
      JUSTIFICATION_CONCEPTS.evidenceAccuracy
    )
  ) {
    score += 1;
  }

  if (
    hasConceptEvidence(
      text,
      JUSTIFICATION_CONCEPTS.integrityObjectivity
    )
  ) {
    score += 1;
  }

  return score;
}

export function scoreEthics(answers = {}) {
  const decision = answers.decision === "B" ? 3 : 0;
  const justification = scoreEthicsJustification(
    answers.justification
  );

  return {
    decision,
    justification,
    total: decision + justification,
    maximum: MAX_SCORE,
  };
}

// Compatibility export for any existing component using scoreResponse.
export const scoreResponse = scoreEthics;
