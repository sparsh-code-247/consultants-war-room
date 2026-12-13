const SPECIALISATION_BY_SCENARIO = Object.freeze({
  growthTrap: "strategy",
  costSpiral: "operations",
  customerExodus: "operations",
  peopleBreakdown: "people",
  perfectStorm: "strategy",
});

const CLIENT_MANAGEMENT_KEY = Object.freeze({
  clientCommunication: { answer: "evidence", marks: 2 },
  scopeConflict: { answer: "clarify", marks: 2 },
  dataRequest: { answer: "validate", marks: 3 },
});

const ENGAGEMENT_SETUP_KEY = "diagnostic";

export function scoreMission1(answers = {}, scenarioId) {
  const expectedSpecialisation = SPECIALISATION_BY_SCENARIO[scenarioId];

  const specialisation =
    expectedSpecialisation &&
    answers.specialisation === expectedSpecialisation
      ? 3
      : 0;

  const clientManagement = Object.entries(CLIENT_MANAGEMENT_KEY).reduce(
    (score, [questionId, key]) =>
      score +
      (answers.clientManagement?.[questionId] === key.answer
        ? key.marks
        : 0),
    0
  );

  const engagementSetup =
    answers.engagementSetup === ENGAGEMENT_SETUP_KEY ? 5 : 0;

  return {
    specialisation,
    clientManagement,
    engagementSetup,
    total: specialisation + clientManagement + engagementSetup,
    maximum: 15,
  };
}

export { SPECIALISATION_BY_SCENARIO };