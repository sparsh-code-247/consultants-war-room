
const ANSWER_KEY = Object.freeze({
  q1: "C",
  q2: "A",
  q3: "D",
  q4: "B",
  q5: "C",
  q6: "D",
  q7: "A",
});

export function scoreChangeManagement(answers = {}) {
  const breakdown = {};

  let total = 0;

  for (const [questionId, correctOption] of Object.entries(ANSWER_KEY)) {
    const earned = answers[questionId] === correctOption ? 1 : 0;

    breakdown[questionId] = earned;
    total += earned;
  }

  return {
    total,
    maximum: 7,
    breakdown,
  };
}
