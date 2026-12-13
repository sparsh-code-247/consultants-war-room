
export const frameworkRegistry = [
  {
    id: "mece",
    name: "MECE",
    fullName: "Mutually Exclusive, Collectively Exhaustive",
    description:
      "Structures a complex problem into distinct, non-overlapping categories that cover the full issue.",
    relevanceRating: 4,
    functions: ["problemStructuring"],
  },
  {
    id: "fishbone",
    name: "Fishbone Analysis",
    fullName: "Cause-and-Effect Analysis",
    description:
      "Identifies and organises possible root causes behind a business problem.",
    relevanceRating: 4,
    functions: ["causeAnalysis"],
  },
  {
    id: "pareto",
    name: "Pareto Analysis",
    fullName: "80/20 Prioritisation",
    description:
      "Identifies the few major factors responsible for the largest share of an observed problem.",
    relevanceRating: 4,
    functions: ["prioritisation"],
  },
  {
    id: "valueDriverTree",
    name: "Value Driver Tree",
    fullName: "Value Driver Analysis",
    description:
      "Breaks high-level business outcomes into measurable drivers and underlying operational factors.",
    relevanceRating: 3.5,
    functions: ["causeAnalysis", "prioritisation"],
  },
  {
    id: "bmc",
    name: "Business Model Canvas",
    fullName: "Business Model Canvas",
    description:
      "Examines how the organisation creates, delivers and captures value across its business model.",
    relevanceRating: 3,
    functions: ["problemStructuring"],
  },
  {
    id: "scqa",
    name: "SCQA",
    fullName: "Situation, Complication, Question, Answer",
    description:
      "Structures a business narrative to explain the situation, define the complication and communicate a response.",
    relevanceRating: 2,
    functions: ["problemStructuring"],
  },
  {
    id: "changeReadiness",
    name: "Change Readiness",
    fullName: "Organisational Change Readiness",
    description:
      "Assesses whether people, processes and leadership are prepared to implement a proposed change.",
    relevanceRating: 2,
    functions: ["causeAnalysis"],
  },
  {
    id: "pdca",
    name: "PDCA",
    fullName: "Plan, Do, Check, Act",
    description:
      "Uses a continuous improvement cycle to test, evaluate and refine operational solutions.",
    relevanceRating: 1.5,
    functions: ["causeAnalysis", "prioritisation"],
  },
  {
    id: "raci",
    name: "RACI",
    fullName: "Responsible, Accountable, Consulted, Informed",
    description:
      "Clarifies responsibilities and accountability for decisions and execution.",
    relevanceRating: 1,
    functions: [],
  },
  {
    id: "ansoff",
    name: "Ansoff Matrix",
    fullName: "Product-Market Growth Matrix",
    description:
      "Evaluates strategic growth options based on existing and new products and markets.",
    relevanceRating: 1,
    functions: ["prioritisation"],
  },
];

export const frameworkIds = frameworkRegistry.map(
  (framework) => framework.id
);

export const getFrameworkById = (id) =>
  frameworkRegistry.find((framework) => framework.id === id);

export const getFrameworksByIds = (ids = []) =>
  ids.map(getFrameworkById).filter(Boolean);
