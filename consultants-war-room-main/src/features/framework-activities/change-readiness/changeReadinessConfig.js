
export const CHANGE_READINESS_MAX_SCORE = 16;

export const READINESS_STATUSES = [
  { id: "READY", label: "Ready" },
  { id: "GAP", label: "Readiness Gap" },
  { id: "UNCLEAR", label: "Needs Further Assessment" },
];

export const READINESS_DIMENSIONS = [
  { id: "LEADERSHIP", label: "Leadership Alignment" },
  { id: "CAPABILITY", label: "Skills and Capability" },
  { id: "COMMUNICATION", label: "Communication" },
  { id: "RESOURCES", label: "Resources and Support" },
  { id: "PROCESSES", label: "Process Readiness" },
  { id: "ACCOUNTABILITY", label: "Ownership and Accountability" },
];

export const CHANGE_READINESS_CASES = {
  growthTrap: {
    id: "growthTrap",
    title: "Growth Trap",

    indicators: [
      {
        id: "leadership",
        dimension: "LEADERSHIP",
        expectedClassification: "GAP",
        evidence:
          "Leadership recognises uneven store performance but has not established a common approach to improving underperforming locations.",
      },
      {
        id: "capability",
        dimension: "CAPABILITY",
        expectedClassification: "GAP",
        evidence:
          "Only 68% of frontline employees have completed training. Store teams also demonstrate different levels of selling capability and experience.",
      },
      {
        id: "communication",
        dimension: "COMMUNICATION",
        expectedClassification: "UNCLEAR",
        evidence:
          "Expansion priorities are communicated, but expectations for improving existing stores are not consistently understood. Further assessment is needed to establish whether communication gaps are affecting implementation.",
      },
      {
        id: "resources",
        dimension: "RESOURCES",
        expectedClassification: "READY",
        evidence:
          "Finance has ring-fenced funding for an initial store-productivity and digital-conversion pilot. A cross-functional implementation team has also been assigned protected time to coordinate the pilot.",
      },
      {
        id: "processes",
        dimension: "PROCESSES",
        expectedClassification: "GAP",
        evidence:
          "Store performance reviews do not consistently translate into corrective action. Existing improvement routines are not sufficiently structured to address underperforming locations.",
      },
      {
        id: "accountability",
        dimension: "ACCOUNTABILITY",
        expectedClassification: "GAP",
        evidence:
          "Responsibility for improving individual store performance is not consistently defined. Ownership of online conversion is also divided across functions.",
      },
    ],

    interventionOptions: [
      { id: "leadership", label: "Establish a leadership-led store recovery programme.", targetGapId: "leadership" },
      { id: "capability", label: "Introduce targeted sales coaching for store teams.", targetGapId: "capability" },
      { id: "communication", label: "Create clear store-level performance communication and review routines.", targetGapId: "communication" },
      { id: "resources", label: "Prioritise resources for underperforming stores before further expansion.", targetGapId: "resources" },
      { id: "processes", label: "Introduce a structured store performance improvement process.", targetGapId: "processes" },
      { id: "accountability", label: "Assign clear owners for store-level improvement actions.", targetGapId: "accountability" },
    ],
  },

  costSpiral: {
    id: "costSpiral",
    title: "Cost Spiral",

    indicators: [
      {
        id: "leadership",
        dimension: "LEADERSHIP",
        expectedClassification: "READY",
        evidence:
          "Senior management has formally identified inventory accuracy and warehouse standardisation as shared improvement priorities. A cross-functional steering group has been established to review progress.",
      },
      {
        id: "capability",
        dimension: "CAPABILITY",
        expectedClassification: "GAP",
        evidence:
          "Planning teams have inconsistent capability in interpreting demand patterns and adjusting replenishment decisions.",
      },
      {
        id: "communication",
        dimension: "COMMUNICATION",
        expectedClassification: "UNCLEAR",
        evidence:
          "Demand information is not consistently shared between stores, warehouses and planning teams. The effectiveness of existing information-sharing arrangements requires further assessment.",
      },
      {
        id: "resources",
        dimension: "RESOURCES",
        expectedClassification: "UNCLEAR",
        evidence:
          "Teams continue to rely on emergency purchasing and manual workarounds when stock availability becomes a problem. The adequacy of existing operational support requires further assessment.",
      },
      {
        id: "processes",
        dimension: "PROCESSES",
        expectedClassification: "GAP",
        evidence:
          "Demand planning and replenishment processes do not consistently respond to changing store requirements, despite existing inventory monitoring and monthly warehouse reviews.",
      },
      {
        id: "accountability",
        dimension: "ACCOUNTABILITY",
        expectedClassification: "GAP",
        evidence:
          "Ownership of inventory accuracy and replenishment decisions is fragmented across procurement, warehouse operations and store teams.",
      },
    ],

    interventionOptions: [
      { id: "leadership", label: "Align leaders around a common inventory improvement programme.", targetGapId: "leadership" },
      { id: "capability", label: "Train planning teams in demand interpretation and replenishment practices.", targetGapId: "capability" },
      { id: "communication", label: "Establish regular information-sharing between stores, warehouses and planners.", targetGapId: "communication" },
      { id: "resources", label: "Reduce reliance on manual workarounds through appropriate operational support.", targetGapId: "resources" },
      { id: "processes", label: "Redesign demand planning and replenishment routines.", targetGapId: "processes" },
      { id: "accountability", label: "Define ownership of inventory accuracy and replenishment decisions.", targetGapId: "accountability" },
    ],
  },

  customerExodus: {
    id: "customerExodus",
    title: "Customer Exodus",

    indicators: [
      {
        id: "leadership",
        dimension: "LEADERSHIP",
        expectedClassification: "READY",
        evidence:
          "An executive sponsor has been appointed to oversee the customer recovery programme. Management has formally adopted customer satisfaction and complaint-resolution targets.",
      },
      {
        id: "capability",
        dimension: "CAPABILITY",
        expectedClassification: "GAP",
        evidence:
          "Customer-facing teams have inconsistent skills in resolving complaints and handling service failures.",
      },
      {
        id: "communication",
        dimension: "COMMUNICATION",
        expectedClassification: "GAP",
        evidence:
          "Customer complaints are recorded in a shared tracker, but information is not consistently communicated between operations and customer service.",
      },
      {
        id: "resources",
        dimension: "RESOURCES",
        expectedClassification: "UNCLEAR",
        evidence:
          "Teams have limited structured support for resolving recurring fulfilment and service problems. The adequacy of available tools and operational support requires further assessment.",
      },
      {
        id: "processes",
        dimension: "PROCESSES",
        expectedClassification: "GAP",
        evidence:
          "Complaint handling and service recovery processes vary across channels. Although unresolved cases are reviewed weekly, resolution practices remain inconsistent.",
      },
      {
        id: "accountability",
        dimension: "ACCOUNTABILITY",
        expectedClassification: "GAP",
        evidence:
          "Responsibility for resolving end-to-end customer issues is unclear when several teams are involved.",
      },
    ],

    interventionOptions: [
      { id: "leadership", label: "Create a leadership-sponsored customer experience improvement programme.", targetGapId: "leadership" },
      { id: "capability", label: "Train customer-facing teams in complaint resolution and service recovery.", targetGapId: "capability" },
      { id: "communication", label: "Introduce cross-functional sharing of customer issue information.", targetGapId: "communication" },
      { id: "resources", label: "Provide teams with the tools and support needed to resolve recurring service failures.", targetGapId: "resources" },
      { id: "processes", label: "Standardise complaint handling and service recovery processes.", targetGapId: "processes" },
      { id: "accountability", label: "Assign end-to-end ownership for customer issue resolution.", targetGapId: "accountability" },
    ],
  },

  peopleBreakdown: {
    id: "peopleBreakdown",
    title: "People Breakdown",

    indicators: [
      {
        id: "leadership",
        dimension: "LEADERSHIP",
        expectedClassification: "READY",
        evidence:
          "Senior leadership has approved a workforce-retention programme and assigned an executive sponsor. Regular management reviews have also been established to monitor retention and development.",
      },
      {
        id: "capability",
        dimension: "CAPABILITY",
        expectedClassification: "GAP",
        evidence:
          "Training completion is low and employees receive inconsistent onboarding and role preparation.",
      },
      {
        id: "communication",
        dimension: "COMMUNICATION",
        expectedClassification: "GAP",
        evidence:
          "Employees do not consistently receive clear feedback or guidance about expectations and development.",
      },
      {
        id: "resources",
        dimension: "RESOURCES",
        expectedClassification: "GAP",
        evidence:
          "Understaffed stores place additional pressure on existing employees and managers. Workforce shortages continue to affect operational execution.",
      },
      {
        id: "processes",
        dimension: "PROCESSES",
        expectedClassification: "GAP",
        evidence:
          "Onboarding and employee development practices are not applied consistently across stores, despite regular management reviews and structured workforce reporting.",
      },
      {
        id: "accountability",
        dimension: "ACCOUNTABILITY",
        expectedClassification: "GAP",
        evidence:
          "Responsibility for employee development and retention is not consistently followed up at store level.",
      },
    ],

    interventionOptions: [
      { id: "leadership", label: "Make workforce stability a visible management priority.", targetGapId: "leadership" },
      { id: "capability", label: "Strengthen onboarding, training and employee development.", targetGapId: "capability" },
      { id: "communication", label: "Introduce regular employee feedback and manager communication routines.", targetGapId: "communication" },
      { id: "resources", label: "Review staffing support and workload distribution across stores.", targetGapId: "resources" },
      { id: "processes", label: "Standardise onboarding and employee development processes.", targetGapId: "processes" },
      { id: "accountability", label: "Assign managers clear responsibility for employee development and retention follow-up.", targetGapId: "accountability" },
    ],
  },

  perfectStorm: {
    id: "perfectStorm",
    title: "Perfect Storm",

    indicators: [
      {
        id: "leadership",
        dimension: "LEADERSHIP",
        expectedClassification: "GAP",
        evidence:
          "Leadership recognises that operational problems are connected but has not established a unified transformation priority.",
      },
      {
        id: "capability",
        dimension: "CAPABILITY",
        expectedClassification: "GAP",
        evidence:
          "Teams have uneven capability to manage cross-functional operational issues.",
      },
      {
        id: "communication",
        dimension: "COMMUNICATION",
        expectedClassification: "READY",
        evidence:
          "Department heads receive a monthly performance pack combining store productivity, inventory, fulfilment, customer and workforce measures. A cross-functional review meeting is held to discuss the results.",
      },
      {
        id: "resources",
        dimension: "RESOURCES",
        expectedClassification: "GAP",
        evidence:
          "Operational teams are stretched while dealing with multiple simultaneous service and execution problems. Existing support is insufficient to address all operational constraints.",
      },
      {
        id: "processes",
        dimension: "PROCESSES",
        expectedClassification: "GAP",
        evidence:
          "Processes across stores, warehouses and digital fulfilment are not consistently coordinated, despite cross-functional performance reviews.",
      },
      {
        id: "accountability",
        dimension: "ACCOUNTABILITY",
        expectedClassification: "GAP",
        evidence:
          "No clear end-to-end owner consistently coordinates the resolution of interconnected operational failures. Ownership of corrective actions remains inconsistent.",
      },
    ],

    interventionOptions: [
      { id: "leadership", label: "Establish a unified, leadership-sponsored transformation programme.", targetGapId: "leadership" },
      { id: "capability", label: "Develop cross-functional problem-solving and operational management capability.", targetGapId: "capability" },
      { id: "communication", label: "Create shared operational reviews and information-sharing routines.", targetGapId: "communication" },
      { id: "resources", label: "Prioritise resources against the most critical operational constraints.", targetGapId: "resources" },
      { id: "processes", label: "Redesign coordination across stores, warehouses and digital fulfilment.", targetGapId: "processes" },
      { id: "accountability", label: "Appoint clear end-to-end owners for fulfilment improvement.", targetGapId: "accountability" },
    ],
  },
};

export function getChangeReadinessCase(scenarioId) {
  return CHANGE_READINESS_CASES[scenarioId] || null;
}


export const activityConfig = {
  id: "changeReadiness",
  title: "Change Readiness",
  maxScore: CHANGE_READINESS_MAX_SCORE,

  getProgress(answers = {}, scenarioId = "growthTrap", stage) {
    const scenario = getChangeReadinessCase(scenarioId);

    if (!scenario) {
      return { completed: false, answered: 0, total: 0 };
    }

    const classifications = answers.classifications || {};
    const validStatuses = READINESS_STATUSES.map(
      (status) => status.id
    );

    const classified = READINESS_DIMENSIONS.filter(
      (dimension) =>
        validStatuses.includes(classifications[dimension.id])
    ).length;

    const selectedGaps = Array.isArray(answers.priorityGaps)
      ? answers.priorityGaps
      : [];

    const validGaps = selectedGaps.filter((id) =>
      READINESS_DIMENSIONS.some(
        (dimension) => dimension.id === id
      )
    );

    const uniqueGaps = new Set(validGaps);

    const interventions = answers.interventions || {};

    const interventionCount = [...uniqueGaps].filter((gapId) =>
      scenario.interventionOptions.some(
        (option) => option.id === interventions[gapId]
      )
    ).length;

    const practicalComplete = classified === READINESS_DIMENSIONS.length;

    const questionsComplete =
      validGaps.length === 2 &&
      uniqueGaps.size === 2 &&
      interventionCount === 2;

    if (stage === "practical") {
      return {
        completed: practicalComplete,
        answered: classified,
        total: READINESS_DIMENSIONS.length,
      };
    }

    if (stage === "questions") {
      return {
        completed: questionsComplete,
        answered: validGaps.length + interventionCount,
        total: 4,
      };
    }

    return {
      completed: practicalComplete && questionsComplete,
      answered: classified + validGaps.length + interventionCount,
      total: READINESS_DIMENSIONS.length + 4,
    };
  },

  getScenario: getChangeReadinessCase,
};
