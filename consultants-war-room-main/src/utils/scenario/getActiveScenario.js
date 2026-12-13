
import {
  getScenarioById,
  getDefaultScenario,
} from "../../data/scenarioRegistry";

export function getActiveScenario(gameState) {
  const scenarioId = gameState?.session?.scenarioId;

  if (!scenarioId) {
    return getDefaultScenario();
  }

  return getScenarioById(scenarioId) || getDefaultScenario();
}

export function getActiveScenarioId(gameState) {
  return (
    gameState?.session?.scenarioId ||
    getDefaultScenario().id
  );
}
