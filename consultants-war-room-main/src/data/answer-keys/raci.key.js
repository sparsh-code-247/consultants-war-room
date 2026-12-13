
import { getRaciCase } from "../../features/framework-activities/raci/raciConfig";

const MAX_SCORE = 18;
const MATRIX_CELL_MARKS = 0.75;

function scoreMatrix(answers = {}, scenario) {
  const matrix = answers.matrix || {};

  return scenario.tasks.reduce((total, task) => {
    return (
      total +
      scenario.roles.reduce((taskTotal, role) => {
        const submitted = matrix[task.id]?.[role.id];
        const expected = task.correctAssignments[role.id];

        return (
          taskTotal +
          (submitted === expected ? MATRIX_CELL_MARKS : 0)
        );
      }, 0)
    );
  }, 0);
}

function scoreAccountability(answers = {}, scenario) {
  return answers.accountability === scenario.accountabilityAnswer
    ? 4
    : 0;
}

function normaliseResponse(value) {
  return String(value || "")
    .toLowerCase()
    .replace(/[^a-z0-9\s-]/g, " ")
    .replace(/\s+/g, " ")
    .trim();
}

function containsConcept(response, patterns) {
  return patterns.some((pattern) => pattern.test(response));
}

function scoreExplanation(answers = {}) {
  const response = normaliseResponse(answers.explanation);

  if (!response) return 0;

  const ownershipConcept = containsConcept(response, [
    /\baccountable\b/,
    /\baccountability\b/,
    /\bowns?\b.{0,35}\b(outcome|result|decision|task|programme|standard|process)\b/,
    /\b(responsible for|answerable for)\b.{0,35}\b(outcome|result|decision)\b/,
    /\bfinal decision\b/,
    /\bsingle owner\b/,
    /\bclear ownership\b/,
  ]);

  const executionConcept = containsConcept(response, [
    /\bresponsible\b/,
    /\bresponsibility\b/,
    /\b(execute|executes|executing|execution)\b/,
    /\b(perform|performs|performing)\b/,
    /\b(carry out|carries out|carrying out)\b/,
    /\b(do|does|doing) the work\b/,
    /\bimplement|implements|implementing\b/,
    /\bimplementation\b/,
  ]);

  return (
    (ownershipConcept ? 1 : 0) +
    (executionConcept ? 1 : 0)
  );
}

export function scoreResponse(answers = {}, scenarioId) {
  const scenario = getRaciCase(scenarioId);

  if (!scenario) {
    return {
      matrix: 0,
      accountability: 0,
      explanation: 0,
      total: 0,
      maximum: MAX_SCORE,
    };
  }

  const matrix = scoreMatrix(answers, scenario);
  const accountability = scoreAccountability(answers, scenario);
  const explanation = scoreExplanation(answers);

  return {
    matrix,
    accountability,
    explanation,
    total: matrix + accountability + explanation,
    maximum: MAX_SCORE,
  };
}
