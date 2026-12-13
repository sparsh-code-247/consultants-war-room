
import ParetoActivity from "./ParetoActivity";
import {
  PARETO_MAX_SCORE,
  getParetoCase,
} from "./paretoConfig";


export const activityConfig = {
  id: "pareto",
  title: "Pareto Analysis",
  maxScore: PARETO_MAX_SCORE,

  getProgress(answers = {}, scenarioId = "growthTrap", stage) {
    const scenario = getParetoCase(scenarioId);

    if (!scenario) {
      return { completed: false, answered: 0, total: 0 };
    }

    const ranks = answers.ranks || {};
    const cumulative = answers.cumulative || {};

    const validRanks = scenario.items
      .map((item) => ranks[item.id])
      .filter(
        (value) =>
          value !== undefined &&
          value !== "" &&
          Number.isInteger(Number(value)) &&
          Number(value) >= 1 &&
          Number(value) <= 6
      )
      .map(Number);

    const rankingComplete =
      validRanks.length === scenario.items.length &&
      new Set(validRanks).size === scenario.items.length;

    const cumulativeCount = scenario.items.filter((item) => {
      const value = cumulative[item.id];

      return (
        value !== undefined &&
        value !== "" &&
        Number.isFinite(Number(value)) &&
        Number(value) >= 0 &&
        Number(value) <= 100
      );
    }).length;

    const practicalAnswered = validRanks.length + cumulativeCount;

    const practicalComplete =
      rankingComplete &&
      cumulativeCount === scenario.items.length;

    const hasPriority =
      answers.priorityAnswer !== undefined &&
      answers.priorityAnswer !== "" &&
      Number.isInteger(Number(answers.priorityAnswer)) &&
      Number(answers.priorityAnswer) >= 0 &&
      Number(answers.priorityAnswer) < scenario.priorityOptions.length;

    const hasInterpretation =
      answers.interpretationAnswer !== undefined &&
      answers.interpretationAnswer !== "" &&
      Number.isInteger(Number(answers.interpretationAnswer)) &&
      Number(answers.interpretationAnswer) >= 0 &&
      Number(answers.interpretationAnswer) <
        scenario.interpretationOptions.length;

    const questionsAnswered =
      Number(hasPriority) + Number(hasInterpretation);

    const questionsComplete = hasPriority && hasInterpretation;

    if (stage === "practical") {
      return {
        completed: practicalComplete,
        answered: practicalAnswered,
        total: scenario.items.length * 2,
      };
    }

    if (stage === "questions") {
      return {
        completed: questionsComplete,
        answered: questionsAnswered,
        total: 2,
      };
    }

    return {
      completed: practicalComplete && questionsComplete,
      answered: practicalAnswered + questionsAnswered,
      total: scenario.items.length * 2 + 2,
    };
  },

  getScenario: getParetoCase,
};
