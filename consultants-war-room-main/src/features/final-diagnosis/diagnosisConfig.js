
export const DIAGNOSIS_CASES = {
  growthTrap: {
    questions: [
      {
        id: "diagnosis",
        question: "What is RetailMax's central strategic problem?",
        options: [
          { id: "A", text: "Insufficient physical store presence is restricting market access." },
          { id: "B", text: "Growth initiatives are being pursued without resolving uneven store productivity and weak channel performance." },
          { id: "C", text: "The business has insufficient promotional spending to generate customer traffic." },
          { id: "D", text: "The product range is too narrow to support further expansion." },
        ],
      },
      {
        id: "implication",
        question: "What should management address before committing to further expansion?",
        options: [
          { id: "A", text: "Increase store targets and expand the product range across all locations." },
          { id: "B", text: "Prioritise customer acquisition through additional promotional spending." },
          { id: "C", text: "Evaluate existing-store productivity, local demand and online conversion before allocating expansion capital." },
          { id: "D", text: "Open the proposed stores first and assess performance after the expansion." },
        ],
      },
    ],
  },

  costSpiral: {
    questions: [
      {
        id: "diagnosis",
        question: "What best explains RetailMax's rising operating costs?",
        options: [
          { id: "A", text: "Poor demand planning, inventory imbalance and inefficient warehouse processes are increasing operating pressure." },
          { id: "B", text: "The company has insufficient warehouse capacity to support its product range." },
          { id: "C", text: "Customer demand has declined, making all existing inventory investments unviable." },
          { id: "D", text: "The business is spending too little on technology and automation." },
        ],
      },
      {
        id: "implication",
        question: "Which management priority most directly addresses the underlying problem?",
        options: [
          { id: "A", text: "Reduce staffing levels across warehouses to lower fixed costs." },
          { id: "B", text: "Increase procurement volumes to secure better supplier prices." },
          { id: "C", text: "Reduce product availability to minimise inventory holding." },
          { id: "D", text: "Improve demand planning, replenishment coordination and ownership of warehouse processes." },
        ],
      },
    ],
  },

  customerExodus: {
    questions: [
      {
        id: "diagnosis",
        question: "What is the most important underlying issue behind RetailMax's customer decline?",
        options: [
          { id: "A", text: "The company lacks sufficient customer acquisition campaigns." },
          { id: "B", text: "Its product portfolio does not offer enough variety." },
          { id: "C", text: "Delivery and fulfilment failures, combined with fragmented complaint resolution, are weakening customer trust." },
          { id: "D", text: "The company has expanded into too many geographic markets." },
        ],
      },
      {
        id: "implication",
        question: "Which intervention should management prioritise?",
        options: [
          { id: "A", text: "Increase promotional discounts to attract customers who have stopped purchasing." },
          { id: "B", text: "Improve dispatch planning, order accuracy and cross-functional complaint ownership." },
          { id: "C", text: "Reduce customer service staffing to lower operating costs." },
          { id: "D", text: "Expand delivery coverage before correcting existing service issues." },
        ],
      },
    ],
  },

  peopleBreakdown: {
    questions: [
      {
        id: "diagnosis",
        question: "What is the central workforce problem affecting RetailMax?",
        options: [
          { id: "A", text: "Employee compensation is the only significant cause of workforce instability." },
          { id: "B", text: "The company has expanded its workforce beyond operational requirements." },
          { id: "C", text: "Employees are unwilling to work in a retail environment." },
          { id: "D", text: "Inconsistent onboarding, management support, workforce planning and development are weakening retention." },
        ],
      },
      {
        id: "implication",
        question: "Which management response is most appropriate?",
        options: [
          { id: "A", text: "Strengthen onboarding, manager capability, workforce planning and employee development." },
          { id: "B", text: "Introduce stricter attendance controls and increase performance targets." },
          { id: "C", text: "Recruit replacement employees without changing existing management practices." },
          { id: "D", text: "Reduce training expenditure until employee turnover stabilises." },
        ],
      },
    ],
  },

  perfectStorm: {
    questions: [
      {
        id: "diagnosis",
        question: "What best explains RetailMax's interconnected business difficulties?",
        options: [
          { id: "A", text: "A temporary decline in customer demand is affecting an otherwise stable business." },
          { id: "B", text: "The business has insufficient product variety across its stores." },
          { id: "C", text: "Operational inefficiencies, customer experience failures, workforce instability and fragmented accountability are reinforcing one another." },
          { id: "D", text: "The main problem is insufficient investment in advertising and promotions." },
        ],
      },
      {
        id: "implication",
        question: "What should management do first?",
        options: [
          { id: "A", text: "Address each department's performance independently and review the results at year-end." },
          { id: "B", text: "Launch a broad expansion programme to improve revenue and market presence." },
          { id: "C", text: "Focus exclusively on reducing operating costs before addressing customer issues." },
          { id: "D", text: "Coordinate cross-functional corrective action around the most critical operational and customer problems, with clear accountability." },
        ],
      },
    ],
  },
};

export function getDiagnosisCase(scenarioId) {
  return DIAGNOSIS_CASES[scenarioId] || DIAGNOSIS_CASES.perfectStorm;
}
