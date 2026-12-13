
export const PDCA_MAX_SCORE = 18;

export const PDCA_PHASES = [
  {
    id: "PLAN",
    label: "Plan",
    description: "Define the problem, establish a baseline and set a measurable target.",
  },
  {
    id: "DO",
    label: "Do",
    description: "Implement the planned intervention on a controlled basis.",
  },
  {
    id: "CHECK",
    label: "Check",
    description: "Measure the results and compare performance against the target.",
  },
  {
    id: "ACT",
    label: "Act",
    description: "Address the findings, standardise improvements or revise the intervention.",
  },
];

const createCards = (items) =>
  items.map(([id, text, phase, order]) => ({
    id,
    text,
    phase,
    order,
  }));

export const PDCA_CASES = {
  growthTrap: {
    title: "Growth without direction",
    cards: createCards([
      ["P1", "Review store-level productivity, online conversion and local demand to identify where growth is being lost.", "PLAN", 1],
      ["P2", "Set a measurable target to improve productivity in selected underperforming stores and strengthen online conversion.", "PLAN", 2],
      ["D1", "Pilot local demand-based assortment planning and revised sales execution in selected stores.", "DO", 3],
      ["D2", "Train participating store teams and coordinate online and physical sales planning during the pilot.", "DO", 4],
      ["C1", "Measure store productivity, sales conversion and repeat purchases after the pilot.", "CHECK", 5],
      ["C2", "Compare the pilot's improvement in selected performance measures against the targets established during planning.", "CHECK", 6],
      ["A1", "Investigate remaining gaps, including inconsistent training, local demand differences and weak coordination between channels.", "ACT", 7],
      ["A2", "Refine the store and digital interventions before extending successful practices to additional locations.", "ACT", 8],
    ]),
    pilotResult: {
      actualReduction: 8,
      targetReduction: 20,
      unit: "%",
      metric: "Improvement in the selected store-performance gap",
      sourceNote: "Illustrative simulation result; not a historical RetailMax result.",
    },
    decisionPrompt:
      "The pilot has improved the selected store-performance measure by 8%, against a target of 20%. What should management do next?",
    decisionOptions: [
      { id: "A", text: "Approve all 18 proposed store openings because the pilot has produced an improvement." },
      { id: "B", text: "Stop all store-level improvement initiatives and focus only on increasing advertising expenditure." },
      { id: "C", text: "Review the gap, identify which store and channel interventions are working, refine the approach and run another improvement cycle." },
      { id: "D", text: "Increase sales targets across all stores without investigating differences in local demand." },
    ],
    decisionAnswer: "C",
  },

  costSpiral: {
    title: "The cost spiral",
    cards: createCards([
      ["P1", "Analyse stockouts, excess inventory, emergency purchases and manual reconciliation to identify major sources of operating inefficiency.", "PLAN", 1],
      ["P2", "Set measurable targets for reducing stock imbalances, emergency purchases and avoidable processing effort.", "PLAN", 2],
      ["D1", "Pilot standardised replenishment schedules and inventory controls for selected product categories or locations.", "DO", 3],
      ["D2", "Train store and warehouse employees to follow the revised replenishment and inventory procedures.", "DO", 4],
      ["C1", "Track stockout frequency, emergency purchases, inventory levels and processing time during the pilot.", "CHECK", 5],
      ["C2", "Compare the measured operational improvements with the targets set for inventory and process efficiency.", "CHECK", 6],
      ["A1", "Investigate persistent stockouts or excess stock by reviewing forecasting, replenishment discipline and manual process gaps.", "ACT", 7],
      ["A2", "Revise the controls and standardise the improved process before expanding it across other categories and locations.", "ACT", 8],
    ]),
    pilotResult: {
      actualReduction: 12,
      targetReduction: 25,
      unit: "%",
      metric: "Reduction in selected inventory-related operating inefficiencies",
      sourceNote: "Illustrative simulation result; not a historical RetailMax result.",
    },
    decisionPrompt:
      "The pilot has reduced selected inventory-related inefficiencies by 12%, against a target of 25%. What should management do next?",
    decisionOptions: [
      { id: "A", text: "Continue emergency purchasing because it helps stores respond quickly to stockouts." },
      { id: "B", text: "Expand the same process immediately without reviewing the remaining inventory gaps." },
      { id: "C", text: "Examine the remaining gap, identify weaknesses in forecasting and replenishment, refine the controls and repeat the pilot." },
      { id: "D", text: "Reduce inventory across all product categories without distinguishing high-demand and slow-moving products." },
    ],
    decisionAnswer: "C",
  },

  customerExodus: {
    title: "The customer exodus",
    cards: createCards([
      ["P1", "Analyse delivery delays, incorrect orders, unresolved complaints and repeat-purchase decline to identify the main service failures.", "PLAN", 1],
      ["P2", "Set measurable targets for improving order fulfilment, complaint resolution and customer experience.", "PLAN", 2],
      ["D1", "Pilot revised dispatch scheduling and a structured complaint-resolution process in selected delivery zones.", "DO", 3],
      ["D2", "Train delivery coordination and customer service teams on the revised procedures and escalation responsibilities.", "DO", 4],
      ["C1", "Measure delivery performance, order accuracy, complaint resolution and repeat purchases after implementation.", "CHECK", 5],
      ["C2", "Compare the pilot's service improvements against the targets established for fulfilment and complaint resolution.", "CHECK", 6],
      ["A1", "Investigate persistent service failures by examining delivery-zone performance, dispatch coordination and employee authority to resolve complaints.", "ACT", 7],
      ["A2", "Revise the service process and test the improvements again before wider implementation.", "ACT", 8],
    ]),
    pilotResult: {
      actualReduction: 10,
      targetReduction: 25,
      unit: "%",
      metric: "Reduction in selected order-fulfilment failures",
      sourceNote: "Illustrative simulation result; not a historical RetailMax result.",
    },
    decisionPrompt:
      "The pilot has reduced selected order-fulfilment failures by 10%, against a target of 25%. What should management do next?",
    decisionOptions: [
      { id: "A", text: "Increase promotional spending to replace customers who stop purchasing." },
      { id: "B", text: "Close all delivery operations in the affected zones without investigating the service failures." },
      { id: "C", text: "Analyse the remaining fulfilment failures, identify the weakest process steps, revise the intervention and run another cycle." },
      { id: "D", text: "Declare the pilot successful because delivery performance has improved, regardless of the target." },
    ],
    decisionAnswer: "C",
  },

  peopleBreakdown: {
    title: "The people breakdown",
    cards: createCards([
      ["P1", "Review employee turnover, understaffed stores, training completion and scheduling practices to identify workforce execution gaps.", "PLAN", 1],
      ["P2", "Set measurable targets for improving training completion, staffing coverage and employee retention.", "PLAN", 2],
      ["D1", "Pilot structured onboarding, demand-aligned scheduling and manager support practices in selected stores.", "DO", 3],
      ["D2", "Train store managers and participating employees to follow the revised onboarding and workforce procedures.", "DO", 4],
      ["C1", "Measure staffing coverage, training completion, employee feedback and early employee exits during the pilot.", "CHECK", 5],
      ["C2", "Compare the workforce outcomes against the targets established for staffing and employee development.", "CHECK", 6],
      ["A1", "Investigate continuing gaps by reviewing scheduling consistency, manager support, onboarding quality and progression opportunities.", "ACT", 7],
      ["A2", "Refine the workforce practices and repeat the pilot before applying the approach to additional stores.", "ACT", 8],
    ]),
    pilotResult: {
      actualReduction: 9,
      targetReduction: 20,
      unit: "%",
      metric: "Reduction in selected workforce-related execution gaps",
      sourceNote: "Illustrative simulation result; not a historical RetailMax result.",
    },
    decisionPrompt:
      "The pilot has reduced selected workforce-related execution gaps by 9%, against a target of 20%. What should management do next?",
    decisionOptions: [
      { id: "A", text: "Introduce stricter performance targets for all employees without reviewing the pilot findings." },
      { id: "B", text: "Roll out the programme across every store immediately because the workforce indicators have improved." },
      { id: "C", text: "Review the remaining gaps in onboarding, scheduling and manager support, refine the intervention and repeat the cycle." },
      { id: "D", text: "Reduce training expenditure to control costs while maintaining the existing workforce practices." },
    ],
    decisionAnswer: "C",
  },

  perfectStorm: {
    title: "The perfect storm",
    cards: createCards([
      ["P1", "Review inventory imbalance, processing inefficiencies, delivery failures and workforce gaps to identify the most urgent operational problems.", "PLAN", 1],
      ["P2", "Set measurable targets for improving inventory control, fulfilment reliability and store-level execution.", "PLAN", 2],
      ["D1", "Pilot coordinated inventory and fulfilment controls in selected stores and their supporting warehouse operations.", "DO", 3],
      ["D2", "Train participating store and warehouse teams and assign clear responsibility for monitoring the revised process.", "DO", 4],
      ["C1", "Measure stockouts, excess inventory, processing time, delivery performance and store execution during the pilot.", "CHECK", 5],
      ["C2", "Compare the operational improvements against the targets established for the selected pilot locations.", "CHECK", 6],
      ["A1", "Investigate remaining gaps by examining disconnected information, inconsistent procedures and unclear cross-functional accountability.", "ACT", 7],
      ["A2", "Refine the coordinated operating process and repeat the pilot before wider implementation.", "ACT", 8],
    ]),
    pilotResult: {
      actualReduction: 7,
      targetReduction: 25,
      unit: "%",
      metric: "Reduction in selected cross-functional operational inefficiencies",
      sourceNote: "Illustrative simulation result; not a historical RetailMax result.",
    },
    decisionPrompt:
      "The pilot has reduced selected cross-functional operational inefficiencies by 7%, against a target of 25%. What should management do next?",
    decisionOptions: [
      { id: "A", text: "Expand the pilot to all stores immediately without resolving the remaining coordination gaps." },
      { id: "B", text: "Focus exclusively on reducing employee numbers to offset the increase in operating expenses." },
      { id: "C", text: "Analyse the remaining operational gaps, clarify cross-functional accountability, refine the intervention and run another cycle." },
      { id: "D", text: "Abandon operational improvement and focus only on increasing customer acquisition." },
    ],
    decisionAnswer: "C",
  },
};

// Retained for compatibility with code that still imports PDCA_CARDS.
// The answer key will be updated separately to use the active case's cards.
export const PDCA_CARDS = PDCA_CASES.growthTrap.cards;

export const PDCA_DECISION_OPTIONS =
  PDCA_CASES.growthTrap.decisionOptions;

export const PDCA_CASE = PDCA_CASES.growthTrap;

export function getPdcaCase(scenarioId) {
  const scenario = PDCA_CASES[scenarioId];

  if (!scenario) return null;

  return {
    ...scenario,
    scenarioId,
    phases: PDCA_PHASES,
  };
}


export const activityConfig = {
  id: "pdca",
  title: "PDCA Cycle",
  maxScore: PDCA_MAX_SCORE,

  getProgress(answers = {}, scenarioId = "growthTrap", stage) {
    const scenario = getPdcaCase(scenarioId);

    if (!scenario) {
      return {
        completed: false,
        answered: 0,
        total: 17,
      };
    }

    const cards = scenario.cards;
    const classifications = answers.classifications || {};

    const classified = cards.filter(
      (card) =>
        PDCA_PHASES.some(
          (phase) => phase.id === classifications[card.id]
        )
    ).length;

    const sequence = Array.isArray(answers.sequence)
      ? answers.sequence
      : [];

    const validSequence = sequence.filter((id) =>
      cards.some((card) => card.id === id)
    );

    const sequenceCount = new Set(validSequence).size;

    const validCompleteSequence =
      sequence.length === cards.length &&
      validSequence.length === cards.length &&
      sequenceCount === cards.length;

    const hasDecision = scenario.decisionOptions.some(
      (option) => option.id === answers.decision
    );

    const practicalComplete =
      classified === cards.length && validCompleteSequence;

    if (stage === "practical") {
      return {
        completed: practicalComplete,
        answered: classified + sequenceCount,
        total: cards.length * 2,
      };
    }

    if (stage === "questions") {
      return {
        completed: hasDecision,
        answered: hasDecision ? 1 : 0,
        total: 1,
      };
    }

    return {
      completed: practicalComplete && hasDecision,
      answered: classified + sequenceCount + (hasDecision ? 1 : 0),
      total: 17,
    };
  },

  getScenario: getPdcaCase,
};
