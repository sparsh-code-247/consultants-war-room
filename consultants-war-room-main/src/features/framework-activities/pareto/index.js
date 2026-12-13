
import ParetoActivity from "./ParetoActivity";
import {
  PARETO_MAX_SCORE,
  getParetoCase,
} from "./paretoConfig";

export const activityConfig = {
  id: "pareto",
  title: "Pareto Analysis",
  maxScore: PARETO_MAX_SCORE,

  getProgress(answers = {}, scenarioId) {
    const scenario = getParetoCase(scenarioId);

    if (!scenario) {
      return {
        completed: 0,
        total: 14,
        percentage: 0,
        isComplete: false,
      };
    }

    const ranks = answers.ranks || {};
    const cumulative = answers.cumulative || {};

    // Count only the six categories belonging to this case.
    const rankingCompleted = scenario.items.filter((item) => {
      const value = ranks[item.id];

      return (
        value !== undefined &&
        value !== "" &&
        Number.isInteger(Number(value)) &&
        Number(value) >= 1 &&
        Number(value) <= 6
      );
    }).length;

    const cumulativeCompleted = scenario.items.filter((item) => {
      const value = cumulative[item.id];

      return (
        value !== undefined &&
        value !== "" &&
        Number.isFinite(Number(value)) &&
        Number(value) >= 0 &&
        Number(value) <= 100
      );
    }).length;

    const priorityCompleted =
      answers.priorityAnswer !== undefined &&
      answers.priorityAnswer !== "" &&
      Number.isInteger(Number(answers.priorityAnswer)) &&
      Number(answers.priorityAnswer) >= 0 &&
      Number(answers.priorityAnswer) <
        scenario.priorityOptions.length;

    const interpretationCompleted =
      answers.interpretationAnswer !== undefined &&
      answers.interpretationAnswer !== "" &&
      Number.isInteger(Number(answers.interpretationAnswer)) &&
      Number(answers.interpretationAnswer) >= 0 &&
      Number(answers.interpretationAnswer) <
        scenario.interpretationOptions.length;

    const completed =
      rankingCompleted +
      cumulativeCompleted +
      Number(priorityCompleted) +
      Number(interpretationCompleted);

    const total = 14;

    return {
      completed,
      total,
      percentage: Math.round((completed / total) * 100),
      isComplete: completed === total,
    };
  },

  getScenario: getParetoCase,
};

export default ParetoActivity;
