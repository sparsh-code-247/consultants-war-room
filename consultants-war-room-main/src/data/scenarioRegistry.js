
import growthTrap from "./scenarios/growthTrap";
import costSpiral from "./scenarios/costSpiral";
import customerExodus from "./scenarios/customerExodus";
import peopleBreakdown from "./scenarios/peopleBreakdown";
import perfectStorm from "./scenarios/perfectStorm";

// All available scenario variations.
export const scenarioRegistry = {
  growthTrap,
  costSpiral,
  customerExodus,
  peopleBreakdown,
  perfectStorm,
};

// Available scenario IDs.
export const scenarioIds = Object.keys(scenarioRegistry);

// Retrieve a scenario by its ID.
export function getScenarioById(scenarioId) {
  return scenarioRegistry[scenarioId] || null;
}

// Default scenario.
export function getDefaultScenario() {
  return perfectStorm;
}

// Retrieve all scenarios.
export function getAllScenarios() {
  return Object.values(scenarioRegistry);
}
