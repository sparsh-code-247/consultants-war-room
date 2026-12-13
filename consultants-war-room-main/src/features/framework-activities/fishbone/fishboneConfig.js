
export const BRANCHES = [
  {
    id: "MANPOWER",
    name: "Manpower",
    description: "People, skills, training and staffing",
  },
  {
    id: "METHODS",
    name: "Methods",
    description: "Processes, procedures and workflows",
  },
  {
    id: "MACHINES",
    name: "Machines",
    description: "Equipment, software and technology",
  },
  {
    id: "MATERIALS",
    name: "Materials",
    description: "Stock, supplies and operational inputs",
  },
  {
    id: "MEASUREMENT",
    name: "Measurement",
    description: "Data, reporting and performance tracking",
  },
  {
    id: "ENVIRONMENT",
    name: "Environment",
    description: "External conditions, market and surroundings",
  },
];

export const REJECTION_ZONE_ID = "NOT_RELEVANT";
export const REJECTION_ZONE_LABEL = "Not Relevant to This Problem";

export const FISHBONE_MAX_SCORE = 18;
export const FISHBONE_CLASSIFICATION_MAX = 12;
export const FISHBONE_PRIORITY_MAX = 4;
export const FISHBONE_JUSTIFICATION_MAX = 2;

const makeCard = (scenarioId, number, text, branchId) => ({
  id: `${scenarioId}-F${String(number).padStart(2, "0")}`,
  text,
  correctBranchId: branchId,
  isDistractor: branchId === null,
});

const cases = {
  A: {
    name: "Growth Trap",
    centralProblem:
      "Inconsistent store-level performance despite network expansion.",
    cards: [
      ["Store employees lack consistent sales and product training", "MANPOWER"],
      ["Store managers have limited capability to interpret performance", "MANPOWER"],
      ["New store opening procedures differ across regions", "METHODS"],
      ["Local assortment decisions are not guided by a consistent review process", "METHODS"],
      ["Store and online sales systems do not provide a unified customer view", "MACHINES"],
      ["Expansion planning tools do not integrate operational capacity", "MACHINES"],
      ["Store fixtures and point-of-sale equipment are frequently unavailable", "MATERIALS"],
      ["Opening stores receive inconsistent initial stock allocations", "MATERIALS"],
      ["Store-level cost and productivity data are not comparable", "MEASUREMENT"],
      ["Local demand estimates rely on inconsistent data", "MEASUREMENT"],
      ["Local competition differs significantly across store locations", "ENVIRONMENT"],
      ["Customer preferences vary across local markets", "ENVIRONMENT"],
    ],
    priorityCauseIds: ["A-F09", "A-F10"],
    priorityRationales: {
      "A-F09":
        "Comparable store-level productivity and cost data are needed to distinguish execution problems from location effects.",
      "A-F10":
        "Reliable local demand estimates help test whether assortment and expansion decisions reflect actual market potential.",
    },
    distractors: [
      "The company is considering a new national advertising slogan",
      "The head office cafeteria has reduced its menu options",
      "A competitor has changed its corporate logo",
      "The annual employee celebration has been postponed",
      "The finance team is reviewing its travel reimbursement policy",
      "The company plans to redesign its corporate stationery",
    ],
  },

  B: {
    name: "Cost Spiral",
    centralProblem:
      "Rising inventory and warehouse costs despite continued stockouts.",
    cards: [
      ["Warehouse employees receive inconsistent training on handling procedures", "MANPOWER"],
      ["Procurement and warehouse teams lack coordination", "MANPOWER"],
      ["Replenishment decisions are not made using consistent rules", "METHODS"],
      ["Products undergo unnecessary handling and reconciliation steps", "METHODS"],
      ["Inventory systems are not integrated across locations", "MACHINES"],
      ["Manual stock updates delay inventory visibility", "MACHINES"],
      ["Emergency replenishment frequently uses unsuitable pack sizes", "MATERIALS"],
      ["Slow-moving stock occupies space needed for high-demand products", "MATERIALS"],
      ["Product-level demand forecast accuracy is not consistently monitored", "MEASUREMENT"],
      ["Inventory ageing and stockout patterns are not reviewed together", "MEASUREMENT"],
      ["Supplier lead times vary unexpectedly", "ENVIRONMENT"],
      ["Seasonal demand changes are difficult to predict", "ENVIRONMENT"],
    ],
    priorityCauseIds: ["B-F09", "B-F10"],
    priorityRationales: {
      "B-F09":
        "Forecast accuracy by product helps establish whether excess stock and stockouts originate in demand planning.",
      "B-F10":
        "Reviewing ageing and stockout patterns together exposes inventory imbalance rather than treating each symptom separately.",
    },
    distractors: [
      "The company is changing the design of its staff identity cards",
      "The boardroom furniture is due for replacement",
      "A new social media campaign has received fewer comments",
      "The head office reception area needs repainting",
      "The company is reviewing its annual holiday calendar",
      "A competitor has opened a new corporate office",
    ],
  },

  C: {
    name: "Customer Exodus",
    centralProblem:
      "Declining repeat purchases alongside increasing service complaints.",
    cards: [
      ["Customer service employees lack consistent complaint-resolution training", "MANPOWER"],
      ["Frontline teams are not familiar with fulfilment exception procedures", "MANPOWER"],
      ["Complaint escalation procedures differ across service teams", "METHODS"],
      ["Order exception handling is not standardised across delivery zones", "METHODS"],
      ["Fulfilment and customer service systems operate separately", "MACHINES"],
      ["Order and complaint status is not updated consistently across systems", "MACHINES"],
      ["Replacement and refund workflows lack clear handover documentation", "MATERIALS"],
      ["Delivery teams lack consistent access to order-specific handling information", "MATERIALS"],
      ["Complaint resolution performance is not tracked consistently by issue type", "MEASUREMENT"],
      ["Repeat-purchase and complaint trends are not analysed together", "MEASUREMENT"],
      ["External logistics partners experience capacity constraints", "ENVIRONMENT"],
      ["Traffic and local delivery restrictions affect delivery times", "ENVIRONMENT"],
    ],
    priorityCauseIds: ["C-F09", "C-F10"],
    priorityRationales: {
      "C-F09":
        "Resolution performance by issue type identifies where service recovery is failing against the stated target.",
      "C-F10":
        "Linking complaints to repeat purchases tests the relationship between service failures and customer retention.",
    },
    distractors: [
      "The company is considering a new logo for its private-label range",
      "The staff cafeteria has changed its lunch timings",
      "The annual leadership retreat has been moved to another venue",
      "The company is replacing office reception signage",
      "A rival retailer has updated its corporate website colours",
      "The head office parking area has limited spaces",
    ],
  },

  D: {
    name: "People Breakdown",
    centralProblem:
      "High employee attrition and inconsistent store operations.",
    cards: [
      ["New employees receive inconsistent onboarding support", "MANPOWER"],
      ["Store managers lack training in employee development and coaching", "MANPOWER"],
      ["Shift scheduling changes frequently at short notice", "METHODS"],
      ["Employee performance reviews are conducted inconsistently", "METHODS"],
      ["HR systems do not provide managers with timely workforce information", "MACHINES"],
      ["Training completion is not tracked through an integrated system", "MACHINES"],
      ["New employees do not receive consistent onboarding materials", "MATERIALS"],
      ["Stores lack standardised training resources for frontline roles", "MATERIALS"],
      ["Attrition is not analysed consistently by tenure, role and location", "MEASUREMENT"],
      ["Training completion is not linked to employee performance measures", "MEASUREMENT"],
      ["Competition for retail employees is increasing in some locations", "ENVIRONMENT"],
      ["Local labour market conditions affect recruitment availability", "ENVIRONMENT"],
    ],
    priorityCauseIds: ["D-F01", "D-F09"],
    priorityRationales: {
      "D-F01":
        "Inconsistent onboarding is a plausible contributor to early exits and uneven employee readiness.",
      "D-F09":
        "Attrition segmented by tenure, role and location helps isolate where retention problems are concentrated.",
    },
    distractors: [
      "The company is changing its customer loyalty programme name",
      "The head office meeting rooms need new projectors",
      "A competitor has introduced a new television advertisement",
      "The annual supplier conference has been postponed",
      "The company is reviewing its corporate colour palette",
      "The finance team is changing its month-end presentation format",
    ],
  },

  E: {
    name: "Perfect Storm",
    centralProblem:
      "Multiple operational failures are disrupting fulfilment and customer experience.",
    cards: [
      ["Warehouse employees receive inconsistent onboarding and process training", "MANPOWER"],
      ["Store and fulfilment teams lack coordination during peak periods", "MANPOWER"],
      ["Replenishment and order fulfilment processes are not standardised", "METHODS"],
      ["Complaint and refund escalation processes are fragmented", "METHODS"],
      ["Inventory and fulfilment systems are not fully integrated", "MACHINES"],
      ["Order status updates are delayed across operating systems", "MACHINES"],
      ["Warehouse handling inputs and packaging supplies are not consistently available", "MATERIALS"],
      ["Store replenishment inputs do not consistently reflect online order demand", "MATERIALS"],
      ["Inventory accuracy is not measured consistently across locations", "MEASUREMENT"],
      ["End-to-end order performance is not tracked across functions", "MEASUREMENT"],
      ["External delivery partners experience capacity constraints", "ENVIRONMENT"],
      ["Demand fluctuations create pressure on fulfilment capacity", "ENVIRONMENT"],
    ],
    priorityCauseIds: ["E-F09", "E-F10"],
    priorityRationales: {
      "E-F09":
        "Inventory accuracy is a foundational measure for diagnosing availability, picking and fulfilment failures.",
      "E-F10":
        "End-to-end order measures reveal where cross-functional delays accumulate and how failures connect.",
    },
    distractors: [
      "The company is planning a new brand ambassador campaign",
      "The head office cafeteria is changing its payment provider",
      "A competitor has redesigned its investor presentation",
      "The annual staff sports event has been rescheduled",
      "The company is reviewing its corporate travel policy",
      "The board has requested a new office interior design",
    ],
  },
};

export const FISHBONE_CASES = Object.fromEntries(
  Object.entries(cases).map(([scenarioId, scenario]) => {
    const relevantCards = scenario.cards.map(([text, branchId], index) =>
      makeCard(scenarioId, index + 1, text, branchId)
    );

    const distractorCards = scenario.distractors.map((text, index) =>
      makeCard(scenarioId, index + 13, text, null)
    );

    return [
      scenarioId,
      {
        id: scenarioId,
        name: scenario.name,
        centralProblem: scenario.centralProblem,
        cards: [...relevantCards, ...distractorCards],
        priorityCauseIds: scenario.priorityCauseIds,
        priorityRationales: scenario.priorityRationales,
        scoring: {
          classificationMax: FISHBONE_CLASSIFICATION_MAX,
          priorityMax: FISHBONE_PRIORITY_MAX,
          justificationMax: FISHBONE_JUSTIFICATION_MAX,
          totalMax: FISHBONE_MAX_SCORE,
        },
      },
    ];
  })
);


const FISHBONE_SCENARIO_KEYS = {
  growthTrap: "A",
  costSpiral: "B",
  customerExodus: "C",
  peopleBreakdown: "D",
  perfectStorm: "E",
};

export function getFishboneCase(scenarioId) {
  const caseKey = FISHBONE_SCENARIO_KEYS[scenarioId];
  return caseKey ? FISHBONE_CASES[caseKey] : null;
}



export function getFishboneProgress(answers = {}, scenario) {
  if (!scenario) {
    return {
      classification: 0,
      priority: 0,
      justification: 0,
      completed: false,
    };
  }

  const mapping = answers.causeMapping || {};

  const validDestinations = [
    ...BRANCHES.map((branch) => branch.id),
    REJECTION_ZONE_ID,
  ];

  const classification = scenario.cards.filter(
    (card) =>
      validDestinations.includes(mapping[card.id])
  ).length;

  const validPriorityCauses = [
    ...new Set(
      Array.isArray(answers.priorityCauses)
        ? answers.priorityCauses
        : []
    ),
  ].filter((id) =>
    scenario.cards.some(
      (card) => card.id === id && !card.isDistractor
    )
  ).slice(0, 2);

  const priority = validPriorityCauses.length;
  const justification = answers.justification?.trim() ? 1 : 0;

  return {
    classification,
    priority,
    justification,
    completed:
      classification === scenario.cards.length &&
      priority === 2 &&
      justification === 1,
  };
}


export const activityConfig = {
  id: "fishbone",
  title: "Fishbone Analysis",
  maxScore: FISHBONE_MAX_SCORE,

  getProgress(answers = {}, scenarioId = "growthTrap", stage) {
    const scenario = getFishboneCase(scenarioId);

    if (!scenario) {
      return { completed: false, answered: 0, total: 0 };
    }

    const progress = getFishboneProgress(answers, scenario);

    const practicalComplete =
      progress.classification === scenario.cards.length &&
      progress.priority === 2;

    const questionsComplete = progress.justification === 1;

    if (stage === "practical") {
      return {
        completed: practicalComplete,
        answered: progress.classification + progress.priority,
        total: scenario.cards.length + 2,
      };
    }

    if (stage === "questions") {
      return {
        completed: questionsComplete,
        answered: progress.justification,
        total: 1,
      };
    }

    return {
      completed: practicalComplete && questionsComplete,
      answered:
        progress.classification +
        progress.priority +
        progress.justification,
      total: scenario.cards.length + 3,
    };
  },

  getScenario: getFishboneCase,
};
