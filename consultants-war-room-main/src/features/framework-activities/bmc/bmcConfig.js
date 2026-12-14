export const BMC_MAX_SCORE = 18;


export const BMC_BLOCKS = [
  {
    id: "customer_segments",
    label: "Customer Segments",
    description: "The different customer groups the business serves.",
  },
  {
    id: "value_propositions",
    label: "Value Propositions",
    description: "The products, services and benefits offered to customers.",
  },
  {
    id: "channels",
    label: "Channels",
    description: "How the business reaches customers and delivers its offering.",
  },
  {
    id: "customer_relationships",
    label: "Customer Relationships",
    description: "How the business attracts, serves and retains customers.",
  },
  {
    id: "revenue_streams",
    label: "Revenue Streams",
    description: "How the business generates income from its customers.",
  },
  {
    id: "key_resources",
    label: "Key Resources",
    description: "The essential assets required to operate the business model.",
  },
  {
    id: "key_activities",
    label: "Key Activities",
    description: "The essential activities required to deliver the offering.",
  },
  {
    id: "key_partnerships",
    label: "Key Partnerships",
    description: "The external suppliers and partners supporting the business.",
  },
  {
    id: "cost_structure",
    label: "Cost Structure",
    description: "The major costs involved in operating the business model.",
  },
];


const makeCards = (prefix, descriptions) =>
  descriptions.map((item, index) => ({
    id: `${prefix}_${index + 1}`,
    text: item.text,
    correctBlock: item.block,
  }));
  
export const BMC_CASES = {
  growthTrap: {
    title: "Growth Trap",
    focus: "Assess whether RetailMax's business model can support its rapid expansion.",
    prompt: "Match each piece of business evidence to the BMC component it most directly describes.",
    informationCards: makeCards("GT", [
      { text: "RetailMax serves fashion, home essentials and lifestyle shoppers through an 80-store network across 12 Indian cities.", block: "customer_segments" },
      { text: "Its proposition combines convenient multi-category shopping with access through physical and digital channels.", block: "value_propositions" },
      { text: "Customers can shop through company-owned stores, the website and mobile app.", block: "channels" },
      { text: "The business depends on repeat visits, customer service and consistent experiences across its stores and digital touchpoints.", block: "customer_relationships" },
      { text: "Sales grew by 18% year-on-year, while same-store sales grew by only 4%.", block: "revenue_streams" },
      { text: "Its store network, employees, inventory, warehouses and digital platforms support its retail operations.", block: "key_resources" },
      { text: "Store expansion, merchandising, inventory management and online fulfilment are central operating activities.", block: "key_activities" },
      { text: "Retail operations rely on product suppliers, logistics providers, technology vendors and payment providers.", block: "key_partnerships" },
      { text: "Store operating costs increased by 14%, while 30% of recently opened stores were below sales targets.", block: "cost_structure" },
    ]),
    acceptedPriorityBlocks: [
      "channels",
      "value_propositions",
      "customer_relationships",
      "revenue_streams",
    ],
    priorityReasonRubric: {
    channels: ["online conversion", "digital channels", "website", "mobile app", "customer access"],
    value_propositions: ["customer proposition", "convenient shopping", "local demand", "customer needs"],
    customer_relationships: ["repeat visits", "customer service", "customer experience", "customer confidence"],
    revenue_streams: ["same store sales", "sales growth", "revenue", "store productivity"],
   },
    justificationRubric: {
      evidence: ["30% of new stores below target", "same-store sales growth of 4%", "online conversion fell from 3.2% to 2.5%", "store operating costs increased by 14%"],
      impact: ["expansion is not translating into proportional store productivity", "digital conversion is weakening", "higher operating costs can erode the value of growth"],
      priority: ["review expansion criteria", "improve digital conversion", "strengthen store-level productivity", "align assortment with local demand"],
    },
  },

  costSpiral: {
    title: "Cost Spiral",
    focus: "Assess how inventory and operating processes affect RetailMax's cost structure.",
    prompt: "Match each piece of business evidence to the BMC component it most directly describes.",
    informationCards: makeCards("CS", [
      { text: "RetailMax serves fashion, home essentials and lifestyle shoppers across its physical and online retail network.", block: "customer_segments" },
      { text: "Customers expect product availability and convenient access without excessive delays or stockouts.", block: "value_propositions" },
      { text: "Products move through stores, central warehouses, the website and mobile app.", block: "channels" },
      { text: "Product availability and dependable fulfilment influence customer confidence and repeat purchases.", block: "customer_relationships" },
      { text: "RetailMax generates sales through its multi-category retail assortment across physical and online channels.", block: "revenue_streams" },
      { text: "Inventory, warehouses, employees, stores and replenishment systems are essential operating resources.", block: "key_resources" },
      { text: "Procurement, replenishment, inventory reconciliation, warehousing and stock handling support daily operations.", block: "key_activities" },
      { text: "The business depends on suppliers, logistics providers and technology partners to maintain product flow.", block: "key_partnerships" },
      { text: "Inventory value increased by 22%; slow-moving inventory represented 18% of inventory value; emergency purchasing increased by 25%.", block: "cost_structure" },
    ]),
    acceptedPriorityBlocks: [
      "key_activities",
      "key_resources",
      "key_partnerships",
      "cost_structure",
    ],
    priorityReasonRubric: {
  key_activities: ["replenishment", "inventory management", "procurement", "stock handling", "reconciliation"],
  key_resources: ["inventory", "warehouse", "working capital", "replenishment systems"],
  key_partnerships: ["suppliers", "logistics providers", "technology partners", "product flow"],
  cost_structure: ["slow moving stock", "emergency purchasing", "holding costs", "operating costs"],
},
    justificationRubric: {
      evidence: ["inventory value increased by 22%", "12% of active lines experienced stockouts", "slow-moving inventory represented 18% of inventory value", "emergency purchasing increased by 25%"],
      impact: ["capital is tied up in slow-moving stock", "stockouts create lost sales and availability problems", "emergency procurement increases operating costs"],
      priority: ["improve replenishment planning", "reduce inventory imbalance", "strengthen procurement controls", "improve warehouse and reconciliation processes"],
    },
  },

  customerExodus: {
    title: "Customer Exodus",
    focus: "Assess how fulfilment and service weaknesses affect the customer-facing business model.",
    prompt: "Match each piece of business evidence to the BMC component it most directly describes.",
    informationCards: makeCards("CE", [
      { text: "RetailMax serves shoppers purchasing fashion, home essentials and lifestyle products through physical and online retail.", block: "customer_segments" },
      { text: "Customers expect convenient shopping, accurate orders, dependable delivery and responsive service.", block: "value_propositions" },
      { text: "Stores, the website and mobile app connect customers to products and fulfilment.", block: "channels" },
      { text: "Repeat purchases declined from 38% to 30%, while complaints increased by 20%.", block: "customer_relationships" },
      { text: "RetailMax earns revenue through product sales across its physical and online channels.", block: "revenue_streams" },
      { text: "Stores, employees, inventory, warehouses and digital order systems support the customer journey.", block: "key_resources" },
      { text: "Order processing, picking, packing, delivery coordination and complaint resolution are key activities.", block: "key_activities" },
      { text: "Logistics providers and technology partners support delivery, order tracking and customer service operations.", block: "key_partnerships" },
      { text: "Delivery delays affected 16% of online orders, and order errors affected 4% of orders.", block: "cost_structure" },
    ]),
    acceptedPriorityBlocks: [
      "customer_relationships",
      "channels",
      "key_activities",
      "value_propositions",
    ],
    priorityReasonRubric: {
  customer_relationships: ["repeat purchases", "customer confidence", "complaints", "service recovery"],
  channels: ["delivery", "website", "mobile app", "fulfilment", "customer access"],
  key_activities: ["order processing", "picking", "packing", "complaint resolution", "delivery coordination"],
  value_propositions: ["accurate orders", "dependable delivery", "responsive service", "convenient shopping"],
},
    justificationRubric: {
      evidence: ["repeat purchases declined from 38% to 30%", "16% of online orders were late", "order errors affected 4% of orders", "complaints increased by 20%"],
      impact: ["customers may lose confidence in fulfilment", "poor service can reduce repeat purchases", "delivery and order problems weaken the customer proposition"],
      priority: ["clarify fulfilment ownership", "improve order accuracy", "strengthen complaint resolution", "coordinate service and delivery tracking"],
    },
  },

  peopleBreakdown: {
    title: "People Breakdown",
    focus: "Assess how workforce capability and management practices support the retail model.",
    prompt: "Match each piece of business evidence to the BMC component it most directly describes.",
    informationCards: makeCards("PB", [
      { text: "RetailMax serves customers through its multi-category retail network, including physical stores and digital channels.", block: "customer_segments" },
      { text: "Customers expect knowledgeable staff, dependable service and consistent store experiences.", block: "value_propositions" },
      { text: "Stores, the website and mobile app are the main customer access points.", block: "channels" },
      { text: "Store service quality and customer interactions depend partly on employee capability and continuity.", block: "customer_relationships" },
      { text: "Revenue comes from sales of fashion, home essentials and lifestyle products through the retail network.", block: "revenue_streams" },
      { text: "Approximately 1,200 employees support RetailMax's stores, warehouses and digital operations.", block: "key_resources" },
      { text: "Recruitment, onboarding, workforce planning, training and store management are essential operating activities.", block: "key_activities" },
      { text: "RetailMax depends on suppliers, logistics providers and technology vendors alongside its internal workforce.", block: "key_partnerships" },
      { text: "Employee turnover rose from 24% to 34%; first-year employees accounted for 42% of exits; 20% of stores were understaffed.", block: "cost_structure" },
    ]),
    acceptedPriorityBlocks: [
      "key_resources",
      "key_activities",
      "value_propositions",
      "customer_relationships",
    ],
    priorityReasonRubric: {
  key_resources: ["employees", "workforce", "staff", "employee capability", "employee turnover"],
  key_activities: ["recruitment", "onboarding", "training", "workforce planning", "store management"],
  value_propositions: ["knowledgeable staff", "service quality", "consistent store experiences"],
  customer_relationships: ["customer interactions", "service consistency", "employee continuity"],
},
    justificationRubric: {
      evidence: ["turnover rose from 24% to 34%", "first-year employees accounted for 42% of exits", "20% of stores were understaffed", "training completion was 58%"],
      impact: ["workforce instability affects service consistency", "understaffing places pressure on store operations", "low training completion can weaken employee capability"],
      priority: ["improve onboarding and retention", "strengthen workforce planning", "improve training completion", "build management capability"],
    },
  },

  perfectStorm: {
    title: "Perfect Storm",
    focus: "Assess how RetailMax's connected business model components contribute to its wider performance challenges.",
    prompt: "Match each piece of business evidence to the BMC component it most directly describes.",
    informationCards: makeCards("PS", [
      { text: "RetailMax serves fashion, home essentials and lifestyle shoppers through stores and digital channels.", block: "customer_segments" },
      { text: "Customers expect convenient access, product availability, accurate orders and dependable service.", block: "value_propositions" },
      { text: "Physical stores, the website and mobile app connect customers with products and fulfilment.", block: "channels" },
      { text: "Repeat purchasing and customer confidence depend on reliable availability, delivery and service recovery.", block: "customer_relationships" },
      { text: "RetailMax earns revenue through multi-category product sales across its store and online network.", block: "revenue_streams" },
      { text: "Employees, inventory, stores, warehouses and digital systems jointly support the operating model.", block: "key_resources" },
      { text: "Procurement, inventory management, warehouse operations, order fulfilment and workforce planning are interconnected activities.", block: "key_activities" },
      { text: "Suppliers, logistics providers and technology partners support product availability and customer fulfilment.", block: "key_partnerships" },
      { text: "Inventory imbalance, warehouse delays, order inaccuracies and workforce instability create pressure across operating costs and service delivery.", block: "cost_structure" },
    ]),
    acceptedPriorityBlocks: [
      "key_activities",
      "key_resources",
      "cost_structure",
      "customer_relationships",
    ],
    priorityReasonRubric: {
  key_activities: ["inventory management", "warehouse operations", "order fulfilment", "workforce planning", "procurement"],
  key_resources: ["employees", "inventory", "warehouses", "digital systems", "operating resources"],
  cost_structure: ["operating costs", "cost pressures", "inventory imbalance", "inefficiencies"],
  customer_relationships: ["customer experience", "repeat purchases", "customer confidence", "service delivery"],
},
    justificationRubric: {
      evidence: ["inventory imbalance", "warehouse delays", "order inaccuracies", "workforce instability"],
      impact: ["operational weaknesses reinforce one another", "fulfilment problems affect customer experience", "workforce instability can disrupt service and productivity"],
      priority: ["address connected operational causes", "coordinate inventory and warehouse processes", "stabilise workforce capability", "improve end-to-end fulfilment"],
    },
  },
};


Object.values(BMC_CASES).forEach((scenario) => {
  scenario.blocks = BMC_BLOCKS;
});


export function getBmcCase(scenarioId) {
  return BMC_CASES[scenarioId] || null;
}


export const activityConfig = {
  id: "bmc",
  title: "Business Model Canvas",
  maxScore: BMC_MAX_SCORE,

  getProgress(answers = {}, scenarioId, stage) {
    const scenario = getBmcCase(scenarioId);

    if (!scenario) {
      return {
        completed: false,
        answered: 0,
        total: 0,
      };
    }

    const matches = answers.blockMatches || {};
    const priorities = Array.isArray(answers.priorityBlocks)
      ? answers.priorityBlocks
      : [];

    const mapped = scenario.informationCards.filter(
      (card) =>
        matches[card.id] &&
        scenario.blocks.some(
          (block) => block.id === matches[card.id]
        )
    ).length;

    const uniquePriorities = [...new Set(priorities)];

    const validPriorities = uniquePriorities.filter((id) =>
      scenario.blocks.some((block) => block.id === id)
    );

    const hasValidPriorities =
      priorities.length === 3 &&
      uniquePriorities.length === 3 &&
      validPriorities.length === 3;

    const priorityReasons = answers.priorityReasons || {};

const completedPriorityReasons = validPriorities.filter(
  (id) => Boolean(String(priorityReasons[id] || "").trim())
).length;

const hasPriorityReasons =
  validPriorities.length === 3 &&
  completedPriorityReasons === 3;

const hasJustification = Boolean(
  String(answers.justification || "").trim()
);    

    if (stage === "practical") {
      return {
        completed: mapped === scenario.informationCards.length,
        answered: mapped,
        total: scenario.informationCards.length,
      };
    }

    if (stage === "questions") {
  return {
    completed:
      hasValidPriorities &&
      hasPriorityReasons &&
      hasJustification,
    answered:
      completedPriorityReasons +
      (hasJustification ? 1 : 0),
    total: 4,
  };
}

    return {
  completed:
    mapped === scenario.informationCards.length &&
    hasValidPriorities &&
    hasPriorityReasons &&
    hasJustification,
  answered:
    mapped +
    completedPriorityReasons +
    (hasJustification ? 1 : 0),
  total: scenario.informationCards.length + 4,
};
  },

  getScenario: getBmcCase,
};
