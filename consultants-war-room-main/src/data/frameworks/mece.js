
const CLASSIFICATION_TYPES = {
  ME_ONLY: "ME_ONLY",
  CE_ONLY: "CE_ONLY",
  BOTH: "BOTH",
  NEITHER: "NEITHER",
};

const CLASSIFICATION_OPTIONS = [
  { id: "ME_ONLY", label: "ME Only" },
  { id: "CE_ONLY", label: "CE Only" },
  { id: "BOTH", label: "Both" },
  { id: "NEITHER", label: "Neither" },
];

// Determines the correct MECE classification using set logic.
export function classifyCategories(universe, category1, category2) {
  const overlaps = category1.some((issue) => category2.includes(issue));

  const combined = new Set([...category1, ...category2]);
  const complete = universe.every((issue) => combined.has(issue));

  if (!overlaps && !complete) return CLASSIFICATION_TYPES.ME_ONLY;
  if (overlaps && complete) return CLASSIFICATION_TYPES.CE_ONLY;
  if (!overlaps && complete) return CLASSIFICATION_TYPES.BOTH;

  return CLASSIFICATION_TYPES.NEITHER;
}

// Checks whether a card's supplied answer key matches its actual set logic.
export function validateClassificationCard(universe, card) {
  const calculatedKey = classifyCategories(
    universe,
    card.category1.issues,
    card.category2.issues
  );

  return calculatedKey === card.answer;
}

// Validates that a scenario has 12 cards and exactly 3 cards per outcome.
export function validateMeceScenario(scenario) {
  if (!scenario || !Array.isArray(scenario.cards)) {
    return {
      valid: false,
      errors: ["Scenario or classification cards are missing."],
    };
  }

  const errors = [];
  const expectedCounts = {
    ME_ONLY: 3,
    CE_ONLY: 3,
    BOTH: 3,
    NEITHER: 3,
  };

  if (scenario.cards.length !== 12) {
    errors.push("A MECE scenario must contain exactly 12 cards.");
  }

  const cardIds = scenario.cards.map((card) => card.id);

  if (new Set(cardIds).size !== cardIds.length) {
    errors.push("Duplicate classification card IDs found.");
  }

  const actualCounts = {
    ME_ONLY: 0,
    CE_ONLY: 0,
    BOTH: 0,
    NEITHER: 0,
  };

  scenario.cards.forEach((card) => {
    if (!validateClassificationCard(scenario.universe, card)) {
      errors.push(`${card.id}: answer key does not match set logic.`);
    }

    if (Object.prototype.hasOwnProperty.call(actualCounts, card.answer)) {
      actualCounts[card.answer] += 1;
    } else {
      errors.push(`${card.id}: invalid classification answer key.`);
    }
  });

  Object.entries(expectedCounts).forEach(([type, expected]) => {
    if (actualCounts[type] !== expected) {
      errors.push(
        `${type}: expected ${expected} cards, found ${actualCounts[type]}.`
      );
    }
  });

  return {
    valid: errors.length === 0,
    errors,
    counts: actualCounts,
  };
}

// Scenario E: The Perfect Storm
const perfectStorm = {
  id: "perfectStorm",
  name: "The Perfect Storm",

  universe: [
    { id: "E1", issue: "Inventory imbalance and stockouts" },
    {
      id: "E2",
      issue: "Inefficient warehouse and replenishment processes",
    },
    {
      id: "E3",
      issue: "Delivery delays and order inaccuracies",
    },
    {
      id: "E4",
      issue: "Weak complaint resolution and refund/replacement delays",
    },
    {
      id: "E5",
      issue: "Employee turnover and understaffing",
    },
    {
      id: "E6",
      issue: "Incomplete onboarding and fragmented accountability",
    },
  ],

  cards: [
    {
      id: "E-01",
      category1: {
        name: "Inventory control",
        issues: ["E1", "E2"],
      },
      category2: {
        name: "Customer recovery",
        issues: ["E3", "E4"],
      },
          },
    {
      id: "E-02",
      category1: {
        name: "Operational reliability",
        issues: ["E1", "E3"],
      },
      category2: {
        name: "Workforce capability",
        issues: ["E5", "E6"],
      },
        },
    {
      id: "E-03",
      category1: {
        name: "Supply chain performance",
        issues: ["E2", "E3"],
      },
      category2: {
        name: "People and accountability",
        issues: ["E5", "E6"],
      },
          },
    {
      id: "E-04",
      category1: {
        name: "Operations",
        issues: ["E1", "E2", "E3"],
      },
      category2: {
        name: "Customer and people recovery",
        issues: ["E3", "E4", "E5", "E6"],
      },
          },
    {
      id: "E-05",
      category1: {
        name: "Customer fulfilment",
        issues: ["E3", "E4", "E5"],
      },
      category2: {
        name: "Internal operations",
        issues: ["E1", "E2", "E5", "E6"],
      },
          },
    {
      id: "E-06",
      category1: {
        name: "Business continuity",
        issues: ["E1", "E2", "E6"],
      },
      category2: {
        name: "Service and workforce recovery",
        issues: ["E3", "E4", "E5", "E6"],
      },
          },
    {
      id: "E-07",
      category1: {
        name: "Supply chain",
        issues: ["E1", "E2", "E3"],
      },
      category2: {
        name: "Customer and people",
        issues: ["E4", "E5", "E6"],
      },
          },
    {
      id: "E-08",
      category1: {
        name: "Operational processes",
        issues: ["E1", "E2", "E6"],
      },
      category2: {
        name: "Service delivery",
        issues: ["E3", "E4", "E5"],
      },
          },
    {
      id: "E-09",
      category1: {
        name: "Internal capability",
        issues: ["E1", "E5", "E6"],
      },
      category2: {
        name: "Customer and supply chain",
        issues: ["E2", "E3", "E4"],
      },
         },
    {
      id: "E-10",
      category1: {
        name: "Inventory operations",
        issues: ["E1", "E2", "E3"],
      },
      category2: {
        name: "Customer recovery",
        issues: ["E3", "E4"],
      },
         },
    {
      id: "E-11",
      category1: {
        name: "Workforce capability",
        issues: ["E5", "E6"],
      },
      category2: {
        name: "Supply chain",
        issues: ["E1", "E2", "E6"],
      },
         },
    {
      id: "E-12",
      category1: {
        name: "Customer operations",
        issues: ["E3", "E4", "E5"],
      },
      category2: {
        name: "Business support",
        issues: ["E1", "E2", "E5"],
      },
          },
  ],

  repairChallenge: {
    question:
      "Which correction best addresses the duplication and omission in the proposed MECE structure?",
    instruction:
      "Assume all other issues are correctly assigned and only the stated duplication and omission need to be repaired.",
    options: {
      A: "Move inventory imbalance into customer recovery.",
      B: "Remove all workforce-related issues from the structure.",
      C: "Assign delivery delays and order inaccuracies to only one category, and ensure employee turnover and understaffing are included.",
      D: "Combine all six issues into one operational category.",
    },
    correctAnswer: "C",
    points: 4,
  },

  explanation: {
    prompt:
      "Explain how MECE categorisation can help RetailMax organise interconnected operational, customer and workforce problems into a complete, non-duplicative structure.",
    maxLength: 250,
    points: 2,
    rubric: {
      conceptualUnderstanding: 1,
      scenarioApplication: 1,
    },
  },
};

const repairInstruction =
  "Assume all other issues are correctly assigned and only the stated duplication and omission need to be repaired.";

const makeCard = (id, name1, issues1, name2, issues2) => ({
  id,
  category1: { name: name1, issues: issues1 },
  category2: { name: name2, issues: issues2 },
});

const growthTrap = {
  id: "growthTrap",
  name: "The Growth Trap",
  universe: [
    { id: "A1", issue: "Low sales productivity in underperforming stores" },
    { id: "A2", issue: "Inconsistent store-level operating costs" },
    { id: "A3", issue: "Weak screening of new store proposals" },
    { id: "A4", issue: "Poor online visitor-to-purchase conversion" },
    { id: "A5", issue: "Assortment mismatch with local customer demand" },
    { id: "A6", issue: "Insufficient capacity planning for expansion" },
  ],
  cards: [
    makeCard("A-01", "Store performance", ["A1", "A2"], "Expansion planning", ["A3", "A4"]),
    makeCard("A-02", "Digital growth", ["A4", "A5"], "Store productivity", ["A1", "A2"]),
    makeCard("A-03", "Expansion readiness", ["A3", "A6"], "Customer demand", ["A4", "A5"]),
    makeCard("A-04", "Store economics", ["A1", "A2", "A3"], "Growth execution", ["A3", "A4", "A5", "A6"]),
    makeCard("A-05", "Customer-led growth", ["A4", "A5", "A6"], "Store improvement", ["A1", "A2", "A6"]),
    makeCard("A-06", "Expansion controls", ["A2", "A3", "A6"], "Commercial performance", ["A1", "A2", "A4", "A5"]),
    makeCard("A-07", "Internal performance", ["A1", "A2", "A3"], "Market and digital growth", ["A4", "A5", "A6"]),
    makeCard("A-08", "Store operations", ["A1", "A2", "A5"], "Expansion and conversion", ["A3", "A4", "A6"]),
    makeCard("A-09", "Commercial effectiveness", ["A1", "A4", "A5"], "Expansion capability", ["A2", "A3", "A6"]),
    makeCard("A-10", "Store performance", ["A1", "A2", "A3"], "Expansion decisions", ["A3", "A4"]),
    makeCard("A-11", "Digital performance", ["A4", "A5"], "Store economics", ["A1", "A2", "A5"]),
    makeCard("A-12", "Expansion planning", ["A2", "A3", "A6"], "Customer conversion", ["A4", "A6"]),
  ],
  repairChallenge: {
    instruction: repairInstruction,
    question:
      "A proposed classification has two categories: Store Performance and Expansion Planning. The first includes store productivity, operating costs and new-store screening. The second includes new-store screening, online conversion and assortment mismatch. The issue of expansion capacity planning is missing. Which correction best makes the classification MECE?",
    options: {
      A: "Add expansion capacity planning to Store Performance.",
      B: "Remove new-store screening from Store Performance and add expansion capacity planning to Expansion Planning.",
      C: "Move online conversion into Store Performance and remove assortment mismatch.",
      D: "Keep the categories unchanged because all major growth issues are represented.",
    },
    points: 4,
  },
  explanation: {
    prompt:
      "Explain how MECE categorisation can help RetailMax separate store productivity issues from expansion and digital growth issues when deciding where to invest.",
    maxLength: 250,
    points: 2,
  },
};

const costSpiral = {
  id: "costSpiral",
  name: "The Cost Spiral",
  universe: [
    { id: "B1", issue: "Stockouts during high-demand periods" },
    { id: "B2", issue: "Excess slow-moving inventory" },
    { id: "B3", issue: "Duplicate warehouse handling" },
    { id: "B4", issue: "Manual inventory reconciliation" },
    { id: "B5", issue: "Increased emergency purchasing" },
    { id: "B6", issue: "Inconsistent replenishment planning" },
  ],
  cards: [
    makeCard("B-01", "Inventory availability", ["B1", "B2"], "Warehouse operations", ["B3", "B4"]),
    makeCard("B-02", "Procurement pressure", ["B5", "B6"], "Stock management", ["B1", "B2"]),
    makeCard("B-03", "Warehouse efficiency", ["B3", "B6"], "Inventory control", ["B1", "B4"]),
    makeCard("B-04", "Stock management", ["B1", "B2", "B6"], "Supply execution", ["B3", "B4", "B5", "B6"]),
    makeCard("B-05", "Warehouse control", ["B3", "B4", "B5"], "Procurement planning", ["B1", "B2", "B5", "B6"]),
    makeCard("B-06", "Inventory availability", ["B1", "B2", "B4"], "Cost control", ["B2", "B3", "B5", "B6"]),
    makeCard("B-07", "Inventory management", ["B1", "B2", "B6"], "Process and procurement", ["B3", "B4", "B5"]),
    makeCard("B-08", "Warehouse processes", ["B2", "B3", "B4"], "Stock and replenishment", ["B1", "B5", "B6"]),
    makeCard("B-09", "Procurement efficiency", ["B1", "B5", "B6"], "Inventory operations", ["B2", "B3", "B4"]),
    makeCard("B-10", "Inventory availability", ["B1", "B2", "B3"], "Warehouse control", ["B3", "B4"]),
    makeCard("B-11", "Procurement planning", ["B5", "B6"], "Stock management", ["B1", "B2", "B6"]),
    makeCard("B-12", "Warehouse efficiency", ["B2", "B3", "B4"], "Inventory control", ["B1", "B4"]),
  ],
  repairChallenge: {
    instruction: repairInstruction,
    question:
      "The categories Inventory Management and Warehouse Operations both include manual inventory reconciliation. Emergency purchasing is not included in either category. Which correction best makes the classification MECE?",
    options: {
      A: "Keep reconciliation in both categories and add emergency purchasing to both.",
      B: "Remove manual reconciliation from both categories.",
      C: "Assign manual reconciliation to one category only and include emergency purchasing in the appropriate category.",
      D: "Merge both categories into one broad category.",
    },
    points: 4,
  },
  explanation: {
    prompt:
      "Explain how MECE categorisation can help RetailMax identify causes of rising operating costs without overlooking or double-counting inventory and warehouse issues.",
    maxLength: 250,
    points: 2,
  },
};

const customerExodus = {
  id: "customerExodus",
  name: "The Customer Exodus",
  universe: [
    { id: "C1", issue: "Delivery delays concentrated in specific zones" },
    { id: "C2", issue: "Incorrect or incomplete customer orders" },
    { id: "C3", issue: "Complaints not resolved within service targets" },
    { id: "C4", issue: "Weak ownership of customer complaints" },
    { id: "C5", issue: "Declining repeat-purchase rate" },
    { id: "C6", issue: "Poor coordination between fulfilment and customer service" },
  ],
  cards: [
    makeCard("C-01", "Delivery performance", ["C1", "C2"], "Customer recovery", ["C3", "C4"]),
    makeCard("C-02", "Order fulfilment", ["C1", "C6"], "Customer retention", ["C3", "C5"]),
    makeCard("C-03", "Service operations", ["C2", "C3"], "Customer experience", ["C4", "C5"]),
    makeCard("C-04", "Fulfilment quality", ["C1", "C2", "C6"], "Customer recovery", ["C3", "C4", "C5", "C6"]),
    makeCard("C-05", "Complaint management", ["C3", "C4", "C5"], "Order experience", ["C1", "C2", "C5", "C6"]),
    makeCard("C-06", "Delivery operations", ["C1", "C2", "C3"], "Customer loyalty", ["C3", "C4", "C5", "C6"]),
    makeCard("C-07", "Fulfilment operations", ["C1", "C2", "C6"], "Customer relationship", ["C3", "C4", "C5"]),
    makeCard("C-08", "Order accuracy", ["C1", "C2", "C3"], "Service recovery", ["C4", "C5", "C6"]),
    makeCard("C-09", "Customer service", ["C3", "C4", "C5"], "Delivery and fulfilment", ["C1", "C2", "C6"]),
    makeCard("C-10", "Delivery quality", ["C1", "C2", "C3"], "Complaint handling", ["C3", "C4"]),
    makeCard("C-11", "Customer retention", ["C4", "C5"], "Fulfilment performance", ["C1", "C2", "C4"]),
    makeCard("C-12", "Service operations", ["C2", "C3", "C4"], "Customer experience", ["C4", "C5"]),
  ],
  repairChallenge: {
    instruction: repairInstruction,
    question:
      "The categories Delivery Experience and Customer Service both include complaint ownership. Repeat-purchase decline is missing. Which correction best makes the classification MECE?",
    options: {
      A: "Assign complaint ownership to only one category and include repeat-purchase decline in the appropriate category.",
      B: "Keep complaint ownership in both categories and add repeat purchase to Delivery Experience.",
      C: "Remove complaint ownership from both categories and leave repeat purchase out.",
      D: "Create a third category without changing the existing categories.",
    },
    points: 4,
  },
  explanation: {
    prompt:
      "Explain how MECE categorisation can help RetailMax distinguish fulfilment problems from customer recovery and retention problems.",
    maxLength: 250,
    points: 2,
  },
};

const peopleBreakdown = {
  id: "peopleBreakdown",
  name: "The People Breakdown",
  universe: [
    { id: "D1", issue: "High employee exits during the first 12 months" },
    { id: "D2", issue: "Understaffing across stores" },
    { id: "D3", issue: "Low training completion" },
    { id: "D4", issue: "Unpredictable employee schedules" },
    { id: "D5", issue: "Limited career progression" },
    { id: "D6", issue: "Inconsistent manager support" },
  ],
  cards: [
    makeCard("D-01", "Workforce stability", ["D1", "D2"], "Employee development", ["D3", "D5"]),
    makeCard("D-02", "Store staffing", ["D2", "D4"], "Career development", ["D3", "D5"]),
    makeCard("D-03", "Management practices", ["D4", "D6"], "Employee retention", ["D1", "D4", "D5"]),
    makeCard("D-04", "Workforce planning", ["D1", "D2", "D4"], "Employee development", ["D3", "D5", "D6", "D4"]),
    makeCard("D-05", "Employee experience", ["D1", "D3", "D5"], "Store management", ["D2", "D4", "D6", "D5"]),
    makeCard("D-06", "Retention support", ["D1", "D5", "D6"], "Workforce operations", ["D2", "D3", "D4", "D6"]),
    makeCard("D-07", "Workforce stability", ["D1", "D2", "D4"], "Employee capability", ["D3", "D5", "D6"]),
    makeCard("D-08", "Store staffing", ["D2", "D3", "D6"], "Employee experience", ["D1", "D4", "D5"]),
    makeCard("D-09", "People management", ["D1", "D5", "D6"], "Workforce development", ["D2", "D3", "D4"]),
    makeCard("D-10", "Workforce stability", ["D1", "D2", "D3"], "Employee development", ["D3", "D4"]),
    makeCard("D-11", "Employee experience", ["D1", "D4", "D5"], "Store support", ["D2", "D5", "D6"]),
    makeCard("D-12", "Management practices", ["D1", "D2", "D4"], "Retention planning", ["D3", "D5"]),
  ],
  repairChallenge: {
    instruction: repairInstruction,
    question:
      "The categories Workforce Stability and Employee Development both include low training completion. Inconsistent manager support is missing. Which correction best makes the classification MECE?",
    options: {
      A: "Put training completion in both categories and add manager support to both.",
      B: "Assign training completion to one category only and include manager support in the appropriate category.",
      C: "Remove training completion from both categories.",
      D: "Combine all people issues into Workforce Stability.",
    },
    points: 4,
  },
  explanation: {
    prompt:
      "Explain how MECE categorisation can help RetailMax organise workforce problems into clear areas of responsibility without missing important employee issues.",
    maxLength: 250,
    points: 2,
  },
};

export const meceScenarios = {
  growthTrap,
  costSpiral,
  customerExodus,
  peopleBreakdown,
  perfectStorm,
};

// Returns the MECE scenario matching the active application scenario ID.
export function getMeceScenario(scenarioId) {
  return meceScenarios[scenarioId] || null;
}

export {
  CLASSIFICATION_TYPES,
  CLASSIFICATION_OPTIONS,
};
