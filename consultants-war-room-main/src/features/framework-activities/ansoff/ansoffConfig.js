
export const ANSOFF_MAX_SCORE = 16;

export const ANSOFF_QUADRANTS = [
  {
    id: "market_penetration",
    label: "Market Penetration",
    description: "Existing products in existing markets",
  },
  {
    id: "market_development",
    label: "Market Development",
    description: "Existing products in new markets",
  },
  {
    id: "product_development",
    label: "Product Development",
    description: "New products in existing markets",
  },
  {
    id: "diversification",
    label: "Diversification",
    description: "New products in new markets",
  },
];

export const ANSOFF_RISK_LEVELS = [
  { value: "1", label: "1 — Lowest risk" },
  { value: "2", label: "2" },
  { value: "3", label: "3" },
  { value: "4", label: "4 — Highest risk" },
];

export const ANSOFF_RISK_ORDER = {
  market_penetration: "1",
  market_development: "2",
  product_development: "3",
  diversification: "4",
};

const CASE_INITIATIVES = {
  growthTrap: [
    {
      id: "initiative_1",
      text: "Improve product availability and local demand-based promotions to increase sales of RetailMax's existing products among current customers.",
      correctQuadrant: "market_penetration",
    },
    {
      id: "initiative_2",
      text: "Take RetailMax's existing product range and store format into carefully selected new cities after assessing the productivity of its current stores.",
      correctQuadrant: "market_development",
    },
    {
      id: "initiative_3",
      text: "Introduce new private-label products based on local customer demand in RetailMax's existing markets.",
      correctQuadrant: "product_development",
    },
    {
      id: "initiative_4",
      text: "Launch a new fulfilment and logistics service for independent retailers operating outside RetailMax's current customer market.",
      correctQuadrant: "diversification",
    },
  ],

  costSpiral: [
    {
      id: "initiative_1",
      text: "Improve demand forecasting, replenishment and product availability to increase sales of existing products through RetailMax's current stores.",
      correctQuadrant: "market_penetration",
    },
    {
      id: "initiative_2",
      text: "Extend the existing retail and online product range into new geographic markets using standardised replenishment procedures.",
      correctQuadrant: "market_development",
    },
    {
      id: "initiative_3",
      text: "Develop simplified value packs of existing product categories for current customers to improve stock planning and reduce assortment complexity.",
      correctQuadrant: "product_development",
    },
    {
      id: "initiative_4",
      text: "Offer a new inventory-management and warehouse fulfilment service to external businesses in a separate B2B market.",
      correctQuadrant: "diversification",
    },
  ],

  customerExodus: [
    {
      id: "initiative_1",
      text: "Improve order accuracy, delivery reliability and complaint resolution to retain existing customers and increase repeat purchases.",
      correctQuadrant: "market_penetration",
    },
    {
      id: "initiative_2",
      text: "Extend RetailMax's existing retail and home-delivery offering into new geographic markets with suitable delivery infrastructure.",
      correctQuadrant: "market_development",
    },
    {
      id: "initiative_3",
      text: "Introduce a new premium delivery and service-recovery subscription for customers in RetailMax's existing markets.",
      correctQuadrant: "product_development",
    },
    {
      id: "initiative_4",
      text: "Launch a separate last-mile delivery and order-management service for external merchants in new B2B markets.",
      correctQuadrant: "diversification",
    },
  ],

  peopleBreakdown: [
    {
      id: "initiative_1",
      text: "Improve staffing, employee support and service execution in existing stores to increase repeat purchases among current customers.",
      correctQuadrant: "market_penetration",
    },
    {
      id: "initiative_2",
      text: "Expand RetailMax's existing store format and product range into new cities after establishing consistent onboarding and workforce planning.",
      correctQuadrant: "market_development",
    },
    {
      id: "initiative_3",
      text: "Introduce a new assisted-shopping and personalised customer-service offering in existing stores using trained frontline employees.",
      correctQuadrant: "product_development",
    },
    {
      id: "initiative_4",
      text: "Develop a separate frontline workforce training and store-management service for independent retailers in a new B2B market.",
      correctQuadrant: "diversification",
    },
  ],

  perfectStorm: [
    {
      id: "initiative_1",
      text: "Improve inventory availability, delivery reliability and store execution to increase purchases from RetailMax's existing customers.",
      correctQuadrant: "market_penetration",
    },
    {
      id: "initiative_2",
      text: "Extend RetailMax's existing store and online offering into new geographic markets after stabilising current operations.",
      correctQuadrant: "market_development",
    },
    {
      id: "initiative_3",
      text: "Develop a new integrated shopping and fulfilment service for customers in RetailMax's existing markets.",
      correctQuadrant: "product_development",
    },
    {
      id: "initiative_4",
      text: "Enter the B2B market with a new integrated inventory, fulfilment and workforce-support service for independent retailers.",
      correctQuadrant: "diversification",
    },
  ],
};

export function getAnsoffCase(scenarioId) {
  const initiatives = CASE_INITIATIVES[scenarioId];

  if (!initiatives) return null;

  return {
    id: scenarioId,
    initiatives,
    quadrants: ANSOFF_QUADRANTS,
    riskLevels: ANSOFF_RISK_LEVELS,
    acceptedQuadrants: Object.fromEntries(
      initiatives.map((item) => [
        item.id,
        item.correctQuadrant,
      ])
    ),
    acceptedRiskOrder: ANSOFF_RISK_ORDER,
  };
}


export const activityConfig = {
  id: "ansoff",
  title: "Ansoff Matrix",
  maxScore: ANSOFF_MAX_SCORE,

  getProgress(answers = {}, scenarioId = "growthTrap", stage) {
    const scenario = getAnsoffCase(scenarioId);

    if (!scenario) {
      return { completed: false, answered: 0, total: 0 };
    }

    const matches = answers.quadrantMatches || {};
    const risks = answers.riskRanking || {};

    const validQuadrants = ANSOFF_QUADRANTS.map(
      (quadrant) => quadrant.id
    );

    const validRiskValues = ANSOFF_RISK_LEVELS.map(
      (level) => level.value
    );

    const completedMatches = scenario.initiatives.filter(
      (item) => validQuadrants.includes(matches[item.id])
    ).length;

    const validRiskRankings = ANSOFF_QUADRANTS
      .map((quadrant) => risks[quadrant.id])
      .filter((value) => validRiskValues.includes(String(value)));

    const uniqueRiskRankings = new Set(
      validRiskRankings.map(String)
    );

    const riskAnswered = validRiskRankings.length;

    const practicalComplete =
      completedMatches === scenario.initiatives.length;

    const questionsComplete =
      riskAnswered === ANSOFF_QUADRANTS.length &&
      uniqueRiskRankings.size === ANSOFF_QUADRANTS.length;

    if (stage === "practical") {
      return {
        completed: practicalComplete,
        answered: completedMatches,
        total: scenario.initiatives.length,
      };
    }

    if (stage === "questions") {
      return {
        completed: questionsComplete,
        answered: riskAnswered,
        total: ANSOFF_QUADRANTS.length,
      };
    }

    return {
      completed: practicalComplete && questionsComplete,
      answered: completedMatches + riskAnswered,
      total: scenario.initiatives.length + ANSOFF_QUADRANTS.length,
    };
  },
};
