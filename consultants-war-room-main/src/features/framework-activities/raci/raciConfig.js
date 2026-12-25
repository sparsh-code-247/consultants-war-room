
export const RACI_MAX_SCORE = 18;

export const RACI_CODES = [
  {
    id: "R",
    label: "Responsible",
    description: "Performs and executes the assigned work.",
  },
  {
    id: "A",
    label: "Accountable",
    description: "Owns the outcome and final decision.",
  },
  {
    id: "C",
    label: "Consulted",
    description: "Provides input or specialist expertise.",
  },
  {
    id: "I",
    label: "Informed",
    description: "Receives updates on progress or decisions.",
  },
];

const COMMON_ROLES = [
  { id: "CEO", label: "CEO" },
  { id: "OPERATIONS", label: "Operations Manager" },
  { id: "REGIONAL", label: "Regional Manager" },
  { id: "HR", label: "HR Manager" },
];

const CASES = {
  growthTrap: {
    title: "Improving Store-Level Performance",
    context:
      "RetailMax is considering further store expansion even though 11 existing stores are missing revenue targets. Store productivity, local assortment decisions and employee training need clearer ownership.",
    roles: COMMON_ROLES,
    tasks: [
      {
        id: "store_review",
        label: "Review the performance of underperforming stores",
        correctAssignments: {
          CEO: "I",
          OPERATIONS: "A",
          REGIONAL: "R",
          HR: "C",
        },
      },
      {
        id: "local_assortment",
        label: "Align product assortment with local customer demand",
        correctAssignments: {
          CEO: "I",
          OPERATIONS: "A",
          REGIONAL: "R",
          HR: "C",
        },
      },
      {
        id: "training",
        label: "Improve store-level sales and service training",
        correctAssignments: {
          CEO: "I",
          OPERATIONS: "C",
          REGIONAL: "A",
          HR: "R",
        },
      },
      {
        id: "expansion",
        label: "Approve the next phase of store expansion",
        correctAssignments: {
          CEO: "A",
          OPERATIONS: "R",
          REGIONAL: "C",
          HR: "I",
        },
      },
    ],
    accountabilityPrompt:
      "RetailMax is considering 18 new store proposals while 11 existing stores are missing their revenue targets. Which ownership arrangement would best prevent expansion decisions from being separated from existing store performance?",
    accountabilityAnswer: "B",
    accountabilityOptions: [
  {
    id: "A",
    text: "Allow regional managers to approve expansion using their local performance assessments.",
  },
  {
    id: "B",
    text: "Keep final expansion accountability with the CEO, supported by regional performance reviews.",
  },
  {
    id: "C",
    text: "Assign expansion accountability to HR, with regional managers providing operational feedback.",
  },
  {
    id: "D",
    text: "Share final expansion approval equally across the four management roles.",
  },
],
    explanationPrompt:
      "Explain why the CEO should retain final accountability for expansion decisions while Operations and Regional Managers remain responsible for evaluating and improving existing store performance.",
  },

  costSpiral: {
    title: "Controlling Inventory and Operating Costs",
    context:
      "RetailMax is facing rising operating expenses, inconsistent replenishment, increased emergency purchases and manual inventory reconciliation. Procurement, warehouse and store responsibilities need to be clarified.",
    roles: [
      { id: "CEO", label: "CEO" },
      { id: "OPERATIONS", label: "Operations Manager" },
      { id: "PROCUREMENT", label: "Procurement Manager" },
      { id: "WAREHOUSE", label: "Warehouse Manager" },
    ],
    tasks: [
      {
        id: "replenishment",
        label: "Standardise store replenishment schedules",
        correctAssignments: {
          CEO: "I",
          OPERATIONS: "A",
          PROCUREMENT: "C",
          WAREHOUSE: "R",
        },
      },
      {
        id: "inventory_accuracy",
        label: "Improve inventory reconciliation and record accuracy",
        correctAssignments: {
          CEO: "I",
          OPERATIONS: "A",
          PROCUREMENT: "C",
          WAREHOUSE: "R",
        },
      },
      {
        id: "emergency_procurement",
        label: "Monitor and control emergency procurement decisions",
        correctAssignments: {
          CEO: "I",
          OPERATIONS: "C",
          PROCUREMENT: "A",
          WAREHOUSE: "R",
        },
      },
      {
        id: "cost_improvement",
        label: "Approve the overall operating cost improvement programme",
        correctAssignments: {
          CEO: "A",
          OPERATIONS: "R",
          PROCUREMENT: "C",
          WAREHOUSE: "I",
        },
      },
    ],
    accountabilityPrompt:
      "Emergency purchases have increased by 27%, while inventory accuracy responsibilities are divided across departments. Which arrangement best establishes ownership of the procurement control process?",
    accountabilityAnswer: "C",
    accountabilityOptions: [
  {
    id: "A",
    text: "Make the Warehouse Manager accountable for procurement decisions and supplier controls.",
  },
  {
    id: "B",
    text: "Allow Procurement and Operations to share final accountability for inventory controls.",
  },
  {
    id: "C",
    text: "Make the Procurement Manager accountable, with Operations providing process oversight.",
  },
  {
    id: "D",
    text: "Transfer procurement accountability to the CEO, with warehouse teams handling execution.",
  },
],
    explanationPrompt:
      "Explain how clearly separating procurement accountability from warehouse execution can reduce emergency purchasing and improve inventory control.",
  },

  customerExodus: {
    title: "Improving Delivery and Complaint Resolution",
    context:
      "RetailMax is experiencing a decline in customer satisfaction and repeat purchases. Delivery delays, incorrect orders and unresolved complaints require coordinated ownership across operations and customer service.",
    roles: [
      { id: "CEO", label: "CEO" },
      { id: "OPERATIONS", label: "Operations Manager" },
      { id: "CUSTOMER", label: "Customer Service Manager" },
      { id: "DELIVERY", label: "Delivery Manager" },
    ],
    tasks: [
      {
        id: "delivery_zones",
        label: "Improve delivery performance in high-delay zones",
        correctAssignments: {
          CEO: "I",
          OPERATIONS: "A",
          CUSTOMER: "C",
          DELIVERY: "R",
        },
      },
      {
        id: "order_accuracy",
        label: "Reduce incorrect and incomplete customer orders",
        correctAssignments: {
          CEO: "I",
          OPERATIONS: "A",
          CUSTOMER: "C",
          DELIVERY: "R",
        },
      },
      {
        id: "complaint_resolution",
        label: "Establish complaint-resolution procedures and service targets",
        correctAssignments: {
          CEO: "I",
          OPERATIONS: "C",
          CUSTOMER: "A",
          DELIVERY: "R",
        },
      },
      {
        id: "service_recovery",
        label: "Approve the customer experience improvement programme",
        correctAssignments: {
          CEO: "A",
          OPERATIONS: "R",
          CUSTOMER: "C",
          DELIVERY: "I",
        },
      },
    ],
    accountabilityPrompt:
      "Nearly 29% of complaints are not resolved within the service target, and employees have inconsistent authority to resolve customer issues. Which arrangement best establishes ownership of complaint resolution?",
    accountabilityAnswer: "A",
    accountabilityOptions: [
  {
    id: "A",
    text: "Make Customer Service accountable for complaint standards and escalation procedures.",
  },
  {
    id: "B",
    text: "Make Delivery accountable for complaints arising across all customer service channels.",
  },
  {
    id: "C",
    text: "Allow individual employees to establish their own complaint-resolution procedures.",
  },
  {
    id: "D",
    text: "Make the CEO accountable for every complaint and its individual resolution.",
  },
],
    explanationPrompt:
      "Explain why the Customer Service Manager should own complaint-resolution standards while Operations and Delivery remain responsible for correcting the underlying fulfilment problems.",
  },

  peopleBreakdown: {
    title: "Strengthening Workforce Planning and Retention",
    context:
      "RetailMax is facing high employee turnover, inconsistent onboarding, understaffed stores and low training completion. Workforce planning and employee development require clearer ownership.",
    roles: [
      { id: "CEO", label: "CEO" },
      { id: "OPERATIONS", label: "Operations Manager" },
      { id: "REGIONAL", label: "Regional Manager" },
      { id: "HR", label: "HR Manager" },
    ],
    tasks: [
      {
        id: "staffing",
        label: "Identify stores that regularly operate below planned staffing",
        correctAssignments: {
          CEO: "I",
          OPERATIONS: "A",
          REGIONAL: "R",
          HR: "C",
        },
      },
      {
        id: "workforce_planning",
        label: "Align employee schedules with store-level demand",
        correctAssignments: {
          CEO: "I",
          OPERATIONS: "A",
          REGIONAL: "R",
          HR: "C",
        },
      },
      {
        id: "onboarding",
        label: "Develop a consistent employee onboarding programme",
        correctAssignments: {
          CEO: "I",
          OPERATIONS: "C",
          REGIONAL: "R",
          HR: "A",
        },
      },
      {
        id: "retention",
        label: "Approve the organisation-wide employee retention strategy",
        correctAssignments: {
          CEO: "A",
          OPERATIONS: "C",
          REGIONAL: "R",
          HR: "I",
        },
      },
    ],
    accountabilityPrompt:
      "Employee turnover has reached 34%, and 61% of employees who leave do so within their first 12 months. Which arrangement best establishes ownership of a consistent onboarding programme?",
    accountabilityAnswer: "D",
    accountabilityOptions: [
  {
    id: "A",
    text: "Make individual store employees accountable for designing and delivering onboarding programmes.",
  },
  {
    id: "B",
    text: "Make the CEO accountable for onboarding standards and local employee induction.",
  },
  {
    id: "C",
    text: "Make Regional Managers accountable for designing organisation-wide HR policies.",
  },
  {
    id: "D",
    text: "Make HR accountable for onboarding standards and Regional Managers for local implementation.",
  },
],
    explanationPrompt:
      "Explain why HR should own the onboarding framework while Regional Managers and Operations remain responsible for implementing and monitoring it at store level.",
  },

  perfectStorm: {
    title: "Coordinating Cross-Functional Business Recovery",
    context:
      "RetailMax is facing simultaneous inventory, fulfilment, workforce and customer retention challenges. Fragmented systems and unclear departmental accountability are slowing improvement.",
    roles: [
      { id: "CEO", label: "CEO" },
      { id: "OPERATIONS", label: "Operations Manager" },
      { id: "CUSTOMER", label: "Customer Experience Manager" },
      { id: "HR", label: "HR Manager" },
    ],
    tasks: [
      {
        id: "inventory",
        label: "Coordinate inventory accuracy and replenishment improvements",
        correctAssignments: {
          CEO: "I",
          OPERATIONS: "A",
          CUSTOMER: "C",
          HR: "R",
        },
      },
      {
        id: "fulfilment",
        label: "Improve order fulfilment and delivery coordination",
        correctAssignments: {
          CEO: "I",
          OPERATIONS: "A",
          CUSTOMER: "R",
          HR: "C",
        },
      },
      {
        id: "workforce",
        label: "Improve workforce deployment and employee training",
        correctAssignments: {
          CEO: "I",
          OPERATIONS: "C",
          CUSTOMER: "I",
          HR: "A",
        },
      },
      {
        id: "recovery",
        label: "Approve and monitor the cross-functional recovery programme",
        correctAssignments: {
          CEO: "A",
          OPERATIONS: "R",
          CUSTOMER: "C",
          HR: "I",
        },
      },
    ],
    accountabilityPrompt:
      "RetailMax's departments are making siloed decisions, while accountability for overall business recovery remains unclear. Which arrangement best establishes ownership of the cross-functional recovery programme?",
    accountabilityAnswer: "B",
    accountabilityOptions: [
  {
    id: "A",
    text: "Allow each department to approve recovery priorities without central programme ownership.",
  },
  {
    id: "B",
    text: "Keep programme accountability with the CEO and assign execution to functional managers.",
  },
  {
    id: "C",
    text: "Make HR accountable for coordinating all operational and customer improvement outcomes.",
  },
  {
    id: "D",
    text: "Make Operations accountable for every programme decision and all functional implementation.",
  },
],
    explanationPrompt:
      "Explain how a single accountable programme owner, supported by responsible functional managers, can improve coordination across inventory, fulfilment, workforce and customer experience.",
  },
};

// Compatibility exports for existing imports.
// Scoring should use getRaciCase(scenarioId) for the active case.
export const RACI_ROLES = CASES.growthTrap.roles;
export const RACI_TASKS = CASES.growthTrap.tasks;
export const RACI_ACCOUNTABILITY_OPTIONS =
  CASES.growthTrap.accountabilityOptions;

export const RACI_CASE = {
  ...CASES.growthTrap,
  accountabilityAnswer: CASES.growthTrap.accountabilityAnswer,
};

export function getRaciCase(scenarioId) {
  const scenario = CASES[scenarioId];

  if (!scenario) return null;

  return {
    ...scenario,
    scenarioId,
    codes: RACI_CODES,
  };
}


export const activityConfig = {
  id: "raci",
  title: "RACI Matrix",
  maxScore: RACI_MAX_SCORE,

  getProgress(answers = {}, scenarioId = "growthTrap", stage) {
    const scenario = getRaciCase(scenarioId);

    if (!scenario) {
      return {
        completed: false,
        answered: 0,
        total: stage === "questions" ? 2 : stage === "practical" ? 16 : 18,
      };
    }

    const matrix = answers.matrix || {};

    const assignedCells = scenario.tasks.reduce(
      (total, task) =>
        total +
        scenario.roles.filter((role) =>
          RACI_CODES.some(
            (code) => code.id === matrix[task.id]?.[role.id]
          )
        ).length,
      0
    );

    const matrixTotal = scenario.tasks.length * scenario.roles.length;

    const hasAccountability = scenario.accountabilityOptions.some(
      (option) => option.id === answers.accountability
    );

    const hasExplanation = Boolean(
      String(answers.explanation || "").trim()
    );

    const practicalComplete = assignedCells === matrixTotal;
    const questionsComplete = hasAccountability && hasExplanation;

    if (stage === "practical") {
      return {
        completed: practicalComplete,
        answered: assignedCells,
        total: matrixTotal,
      };
    }

    if (stage === "questions") {
      const answered =
        Number(hasAccountability) + Number(hasExplanation);

      return {
        completed: questionsComplete,
        answered,
        total: 2,
      };
    }

    return {
      completed: practicalComplete && questionsComplete,
      answered:
        assignedCells +
        Number(hasAccountability) +
        Number(hasExplanation),
      total: matrixTotal + 2,
    };
  },

  getScenario: getRaciCase,
};
