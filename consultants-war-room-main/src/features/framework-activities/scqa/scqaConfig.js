
export const SCQA_MAX_SCORE = 12;

export const SCQA_PARTS = [
  { id: "SITUATION", label: "Situation", position: 1 },
  { id: "COMPLICATION", label: "Complication", position: 2 },
  { id: "QUESTION", label: "Question", position: 3 },
  { id: "ANSWER", label: "Answer", position: 4 },
];

export const SCQA_CASES = {
  growthTrap: {
    id: "growthTrap",
    title: "Growth Trap",

    activities: [
      {
        id: "activity1",
        title: "Store Expansion and Performance",
        instructions:
          "Identify the role each statement plays in explaining RetailMax's growth challenge.",
        cards: [
          {
            id: "g1_c1",
            text: "RetailMax has expanded its network to 120 stores and is considering 18 additional store proposals.",
            correctPart: "SITUATION",
          },
          {
            id: "g1_c2",
            text: "Thirty-five percent of stores generate 62% of total store revenue, while 11 existing stores have missed revenue targets.",
            correctPart: "COMPLICATION",
          },
          {
            id: "g1_c3",
            text: "How should RetailMax evaluate existing store performance before committing to further expansion?",
            correctPart: "QUESTION",
          },
          {
            id: "g1_c4",
            text: "Assess store-level productivity, local demand and expansion readiness before approving further growth.",
            correctPart: "ANSWER",
          },
        ],
      },
      {
        id: "activity2",
        title: "Digital Channel Conversion",
        instructions:
          "Identify the SCQA structure in this separate digital growth challenge.",
        cards: [
          {
            id: "g2_c1",
            text: "RetailMax's online traffic has increased by 24%, creating a larger pool of potential customers.",
            correctPart: "SITUATION",
          },
          {
            id: "g2_c2",
            text: "Online conversion has improved by only 3%, while repeat purchase has declined from 46% to 39%.",
            correctPart: "COMPLICATION",
          },
          {
            id: "g2_c3",
            text: "What is preventing RetailMax from converting increased online traffic into sustained customer purchases?",
            correctPart: "QUESTION",
          },
          {
            id: "g2_c4",
            text: "Investigate the online shopping experience, product availability and customer retention before increasing promotional spending.",
            correctPart: "ANSWER",
          },
        ],
      },
    ],

    narratives: [
      "RetailMax should immediately pause every new store and shift all investment into online advertising.",
      "RetailMax should examine the drivers of uneven store performance and expansion readiness before deciding where to improve, invest or expand.",
      "RetailMax's growth is strong, so it should continue opening stores and address cost concerns after the network is larger.",
    ],
  },

  costSpiral: {
    id: "costSpiral",
    title: "Cost Spiral",

    activities: [
      {
        id: "activity1",
        title: "Inventory Imbalances",
        instructions:
          "Identify the role each statement plays in explaining RetailMax's inventory challenge.",
        cards: [
          {
            id: "c1_c1",
            text: "RetailMax maintains inventory across a network of stores and warehouses to meet customer demand.",
            correctPart: "SITUATION",
          },
          {
            id: "c1_c2",
            text: "Eighteen percent of selected high-demand products experience stockouts, while slow-moving inventory has also increased.",
            correctPart: "COMPLICATION",
          },
          {
            id: "c1_c3",
            text: "How can RetailMax improve product availability without increasing excess inventory?",
            correctPart: "QUESTION",
          },
          {
            id: "c1_c4",
            text: "Review demand planning, replenishment decisions and inventory visibility across the network.",
            correctPart: "ANSWER",
          },
        ],
      },
      {
        id: "activity2",
        title: "Warehouse and Procurement Costs",
        instructions:
          "Identify the SCQA structure in this separate operational cost challenge.",
        cards: [
          {
            id: "c2_c1",
            text: "RetailMax relies on warehouse processing and procurement activities to replenish its stores.",
            correctPart: "SITUATION",
          },
          {
            id: "c2_c2",
            text: "Manual reconciliation, duplicate handling and emergency purchasing are increasing operating pressure.",
            correctPart: "COMPLICATION",
          },
          {
            id: "c2_c3",
            text: "Which process weaknesses are contributing to higher operating costs and inefficient replenishment?",
            correctPart: "QUESTION",
          },
          {
            id: "c2_c4",
            text: "Standardise warehouse processes, improve inventory records and strengthen procurement planning.",
            correctPart: "ANSWER",
          },
        ],
      },
    ],

    narratives: [
      "RetailMax should reduce all inventory levels by a fixed percentage, regardless of product demand.",
      "RetailMax should identify where planning, replenishment and inventory visibility break down before changing stock levels.",
      "RetailMax should increase emergency purchasing so that stores can respond faster to every stockout.",
    ],
  },

  customerExodus: {
    id: "customerExodus",
    title: "Customer Exodus",

    activities: [
      {
        id: "activity1",
        title: "Delivery and Order Fulfilment",
        instructions:
          "Identify the role each statement plays in explaining RetailMax's fulfilment challenge.",
        cards: [
          {
            id: "ce1_c1",
            text: "RetailMax serves customers through its physical stores and digital ordering channels.",
            correctPart: "SITUATION",
          },
          {
            id: "ce1_c2",
            text: "Delivery delays have increased by 52%, while incorrect and incomplete orders are also rising.",
            correctPart: "COMPLICATION",
          },
          {
            id: "ce1_c3",
            text: "What is preventing RetailMax from delivering a consistent and reliable customer fulfilment experience?",
            correctPart: "QUESTION",
          },
          {
            id: "ce1_c4",
            text: "Investigate delivery-zone performance, dispatch coordination and order accuracy before selecting corrective actions.",
            correctPart: "ANSWER",
          },
        ],
      },
      {
        id: "activity2",
        title: "Complaint Resolution and Retention",
        instructions:
          "Identify the SCQA structure in this separate customer retention challenge.",
        cards: [
          {
            id: "ce2_c1",
            text: "RetailMax depends on repeat purchases and customer service to maintain long-term customer relationships.",
            correctPart: "SITUATION",
          },
          {
            id: "ce2_c2",
            text: "Repeat purchase has declined from 46% to 32%, and 29% of complaints are not resolved within the service target.",
            correctPart: "COMPLICATION",
          },
          {
            id: "ce2_c3",
            text: "How can RetailMax improve complaint resolution and rebuild customer confidence?",
            correctPart: "QUESTION",
          },
          {
            id: "ce2_c4",
            text: "Clarify complaint ownership, improve employee authority to resolve issues and strengthen service recovery procedures.",
            correctPart: "ANSWER",
          },
        ],
      },
    ],

    narratives: [
      "RetailMax should focus first on a large loyalty campaign to bring customers back, leaving service processes unchanged.",
      "RetailMax should identify the service and coordination failures affecting customer experience before selecting retention initiatives.",
      "RetailMax should reduce its product range to make customer service easier to manage.",
    ],
  },

  peopleBreakdown: {
    id: "peopleBreakdown",
    title: "People Breakdown",

    activities: [
      {
        id: "activity1",
        title: "Employee Retention",
        instructions:
          "Identify the role each statement plays in explaining RetailMax's workforce challenge.",
        cards: [
          {
            id: "p1_c1",
            text: "RetailMax depends on its store employees to deliver consistent service and maintain daily operations.",
            correctPart: "SITUATION",
          },
          {
            id: "p1_c2",
            text: "Annual employee turnover has reached 34%, and 61% of recorded exits occur within the first 12 months.",
            correctPart: "COMPLICATION",
          },
          {
            id: "p1_c3",
            text: "What factors are contributing to early employee exits and weakening workforce stability?",
            correctPart: "QUESTION",
          },
          {
            id: "p1_c4",
            text: "Examine onboarding, employee feedback, manager support and career development opportunities.",
            correctPart: "ANSWER",
          },
        ],
      },
      {
        id: "activity2",
        title: "Staffing and Store Execution",
        instructions:
          "Identify the SCQA structure in this separate workforce execution challenge.",
        cards: [
          {
            id: "p2_c1",
            text: "RetailMax requires sufficient frontline staffing and trained employees to maintain store performance.",
            correctPart: "SITUATION",
          },
          {
            id: "p2_c2",
            text: "Twenty-six stores regularly operate below planned staffing levels, while training completion stands at 54%.",
            correctPart: "COMPLICATION",
          },
          {
            id: "p2_c3",
            text: "How can RetailMax improve workforce availability and employee capability across its stores?",
            correctPart: "QUESTION",
          },
          {
            id: "p2_c4",
            text: "Align workforce planning with store demand and strengthen consistent onboarding and training practices.",
            correctPart: "ANSWER",
          },
        ],
      },
    ],

    narratives: [
      "RetailMax should recruit more employees immediately without reviewing why existing employees leave.",
      "RetailMax should diagnose the factors behind workforce instability and assess how they affect store capability and service.",
      "RetailMax should make training mandatory across all stores and treat completion as the only measure of improvement.",
    ],
  },

  perfectStorm: {
    id: "perfectStorm",
    title: "Perfect Storm",

    activities: [
      {
        id: "activity1",
        title: "Connected Operational Failures",
        instructions:
          "Identify the role each statement plays in explaining RetailMax's operational challenge.",
        cards: [
          {
            id: "ps1_c1",
            text: "RetailMax operates an interconnected network of stores, warehouses and digital sales channels.",
            correctPart: "SITUATION",
          },
          {
            id: "ps1_c2",
            text: "Thirty-two stores are below sales targets, while excess inventory and stockouts are occurring across product categories.",
            correctPart: "COMPLICATION",
          },
          {
            id: "ps1_c3",
            text: "How should RetailMax identify and address connected operational failures across its business?",
            correctPart: "QUESTION",
          },
          {
            id: "ps1_c4",
            text: "Map the end-to-end operating system, identify process dependencies and clarify cross-functional ownership.",
            correctPart: "ANSWER",
          },
        ],
      },
      {
        id: "activity2",
        title: "Customer and Workforce Pressures",
        instructions:
          "Identify the SCQA structure in this separate business recovery challenge.",
        cards: [
          {
            id: "ps2_c1",
            text: "RetailMax relies on its employees and fulfilment operations to deliver a consistent customer experience.",
            correctPart: "SITUATION",
          },
          {
            id: "ps2_c2",
            text: "Repeat purchase has declined from 46% to 32%, employee turnover is 30%, and 26 stores are understaffed.",
            correctPart: "COMPLICATION",
          },
          {
            id: "ps2_c3",
            text: "How can RetailMax coordinate workforce and customer experience improvements instead of treating each problem separately?",
            correctPart: "QUESTION",
          },
          {
            id: "ps2_c4",
            text: "Coordinate workforce, service and operational interventions through clear cross-functional responsibilities.",
            correctPart: "ANSWER",
          },
        ],
      },
    ],

    narratives: [
      "RetailMax should select the department with the highest visible failure rate and let it resolve the problem independently.",
      "RetailMax should map the connected fulfilment and workforce issues, identify dependencies and establish clear end-to-end accountability.",
      "RetailMax should replace its warehouse technology before reviewing process or workforce constraints.",
    ],
  },
};

export function getScqaCase(scenarioId) {
  return SCQA_CASES[scenarioId] || null;
}


export const activityConfig = {
  id: "SCQA",
  title: "SCQA Narrative",
  maxScore: SCQA_MAX_SCORE,
  duration: 3,

  getProgress(answers = {}, scenarioId = "growthTrap", stage) {
    const scenario = getScqaCase(scenarioId);

    if (!scenario) {
      return {
        completed: false,
        answered: 0,
        total: stage === "questions" ? 1 : stage === "practical" ? 8 : 9,
      };
    }

    const countAssignments = (activity) => {
      const responses = answers[activity.id] || {};

      return activity.cards.filter((card) =>
        SCQA_PARTS.some(
          (part) => responses[card.id] === part.id
        )
      ).length;
    };

    const practicalAnswered = scenario.activities.reduce(
      (total, activity) => total + countAssignments(activity),
      0
    );

    const practicalTotal = scenario.activities.reduce(
      (total, activity) => total + activity.cards.length,
      0
    );

    const practicalComplete =
      practicalAnswered === practicalTotal;

    const hasNarrative =
      Number.isInteger(answers.narrativeChoice) &&
      answers.narrativeChoice >= 0 &&
      answers.narrativeChoice < scenario.narratives.length;

    if (stage === "practical") {
      return {
        completed: practicalComplete,
        answered: practicalAnswered,
        total: practicalTotal,
      };
    }

    if (stage === "questions") {
      return {
        completed: hasNarrative,
        answered: Number(hasNarrative),
        total: 1,
      };
    }

    return {
      completed: practicalComplete && hasNarrative,
      answered: practicalAnswered + Number(hasNarrative),
      total: practicalTotal + 1,
    };
  },

  getScenario: getScqaCase,
};
