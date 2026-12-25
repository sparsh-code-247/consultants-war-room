

export const DIAGNOSIS_CASES = {
  growthTrap: {
    questions: [
      {
        id: "diagnosis",
        question: "What is RetailMax's central strategic problem?",
        options: [
          { id: "A", text: "Limited store coverage is restricting access to customers in important markets." },
          { id: "B", text: "Expansion continues despite uneven store productivity and weak channel performance." },
          { id: "C", text: "Promotional investment is insufficient to generate demand across existing locations." },
          { id: "D", text: "Product variety is too limited to support the company's future growth plans." },
        ],
      },
      {
        id: "implication",
        question: "What should management address before committing to further expansion?",
        options: [
          { id: "A", text: "Increase store targets and introduce wider product ranges across existing locations." },
          { id: "B", text: "Prioritise customer acquisition through additional promotional campaigns and discounts." },
          { id: "C", text: "Assess store productivity, local demand and online conversion before allocating expansion capital." },
          { id: "D", text: "Open the proposed locations first and evaluate their performance after the expansion." },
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
          { id: "A", text: "Weak demand planning, inventory imbalance and inefficient warehouse processes are increasing costs." },
          { id: "B", text: "Limited warehouse capacity is creating pressure across the company's product operations." },
          { id: "C", text: "Declining customer demand is reducing the value of existing inventory investments." },
          { id: "D", text: "Low technology investment is restricting automation across the company's operations." },
        ],
      },
      {
        id: "implication",
        question: "Which management priority most directly addresses the underlying problem?",
        options: [
          { id: "A", text: "Reduce warehouse staffing levels to lower fixed costs across the network." },
          { id: "B", text: "Increase procurement volumes to negotiate better prices with existing suppliers." },
          { id: "C", text: "Reduce product availability to minimise inventory holding across locations." },
          { id: "D", text: "Improve demand planning, replenishment coordination and warehouse process ownership." },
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
          { id: "A", text: "Insufficient acquisition campaigns are limiting the company's ability to attract customers." },
          { id: "B", text: "A narrow product portfolio is reducing customer choice across existing locations." },
          { id: "C", text: "Fulfilment failures and fragmented complaint resolution are weakening customer trust." },
          { id: "D", text: "Expansion across too many geographic markets is stretching management resources." },
        ],
      },
      {
        id: "implication",
        question: "Which intervention should management prioritise?",
        options: [
          { id: "A", text: "Increase promotional discounts to attract customers who have stopped purchasing." },
          { id: "B", text: "Improve dispatch planning, order accuracy and cross-functional complaint ownership." },
          { id: "C", text: "Reduce customer service staffing to control costs across existing operations." },
          { id: "D", text: "Expand delivery coverage before correcting the current service problems." },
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
          { id: "A", text: "Compensation levels are the primary cause of instability across the workforce." },
          { id: "B", text: "Workforce expansion has created staffing levels beyond operational requirements." },
          { id: "C", text: "Employee preferences are increasingly misaligned with the retail working environment." },
          { id: "D", text: "Weak onboarding, management support and development are undermining employee retention." },
        ],
      },
      {
        id: "implication",
        question: "Which management response is most appropriate?",
        options: [
          { id: "A", text: "Strengthen onboarding, manager capability, workforce planning and employee development." },
          { id: "B", text: "Introduce stricter attendance controls and increase individual performance targets." },
          { id: "C", text: "Recruit replacement employees without changing existing management practices." },
          { id: "D", text: "Reduce training expenditure until employee turnover begins to stabilise." },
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
          { id: "A", text: "Temporary demand weakness is affecting an otherwise stable operating model." },
          { id: "B", text: "Insufficient product variety is limiting performance across existing stores." },
          { id: "C", text: "Operational, customer and workforce failures are reinforcing one another across departments." },
          { id: "D", text: "Limited advertising investment is restricting revenue and market performance." },
        ],
      },
      {
        id: "implication",
        question: "What should management do first?",
        options: [
          { id: "A", text: "Address departmental performance separately and review progress at year-end." },
          { id: "B", text: "Launch an expansion programme to improve revenue and market presence." },
          { id: "C", text: "Focus exclusively on cost reduction before addressing customer problems." },
          { id: "D", text: "Coordinate corrective action around critical problems with clear cross-functional accountability." },
        ],
      },
    ],
  },
};

export function getDiagnosisCase(scenarioId) {
  return DIAGNOSIS_CASES[scenarioId] || DIAGNOSIS_CASES.perfectStorm;
}
