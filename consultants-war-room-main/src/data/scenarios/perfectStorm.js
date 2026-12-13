
const perfectStorm = {
  id: "perfectStorm",

  // Internal identification only.
  // Never display this name to students during gameplay.
  internalName: "The Perfect Storm",
  category: "Integrated Business Crisis",

  overview: {
    title: "A business under pressure",
    description:
      "RetailMax India is experiencing deteriorating performance across several business functions. Senior management has appointed a consulting team to investigate the underlying problems and recommend a practical recovery strategy.",

    clientSituation:
      "The company has grown its physical retail network and developed an online sales channel. However, recent performance indicates growing pressure on profitability, customer experience, employee retention and operational execution.",

    consultingObjective:
      "Identify the most important business problems, investigate their underlying causes, prioritise interventions and recommend a practical recovery strategy."
  },

  clientProfile: {
    name: "RetailMax India",
    industry: "Retail operations and e-commerce",
    stores: 120,
    employees: 3000,
    businessModel: [
      "Physical retail stores",
      "Online shopping",
      "Home delivery"
    ]
  },

  businessMetrics: [
    {
      id: "revenueGrowth",
      label: "Revenue growth",
      previousValue: "18%",
      value: "5%",
      detail: "Revenue growth has slowed",
      status: "danger"
    },
    {
      id: "operatingExpenses",
      label: "Operating expenses",
      previousValue: "Baseline",
      value: "+22%",
      detail: "Costs have increased",
      status: "danger"
    },
    {
      id: "employeeTurnover",
      label: "Employee turnover",
      previousValue: "16%",
      value: "30%",
      detail: "Previously 16%",
      status: "danger"
    },
    {
      id: "customerSatisfaction",
      label: "Customer satisfaction",
      previousValue: "88%",
      value: "69%",
      detail: "Previously 88%",
      status: "warning"
    },
    {
      id: "deliveryDelays",
      label: "Delivery delays",
      previousValue: "Baseline",
      value: "+40%",
      detail: "Delays have increased",
      status: "danger"
    }
  ],

  evidence: {
    operational: {
      title: "Financial and operational performance",
      source: "Internal Operations Review",

      findings: [
        {
          id: "storeProductivity",
          label: "Store productivity",
          value: "32 of 120 stores are below their planned sales targets."
        },
        {
          id: "inventory",
          label: "Inventory",
          value: "Both excess inventory and stockouts are reported across product categories."
        },
        {
          id: "warehouse",
          label: "Warehouse operations",
          value: "Manual reconciliation and duplicate handling are increasing processing time."
        },
        {
          id: "procurement",
          label: "Procurement",
          value: "Emergency purchases have increased compared with the previous year."
        },
        {
          id: "expenses",
          label: "Operating expenses",
          value: "Expense growth is outpacing revenue growth."
        }
      ],

      managementObservation:
        "Regional managers are using different operating procedures, making it difficult to identify and correct recurring inefficiencies."
    },

    customer: {
      title: "Customer experience analysis",
      source: "Customer Service Review",

      complaintBreakdown: [
        {
          id: "lateDeliveries",
          label: "Late deliveries",
          percentage: 32
        },
        {
          id: "incorrectOrders",
          label: "Incorrect or incomplete orders",
          percentage: 26
        },
        {
          id: "productQuality",
          label: "Product quality concerns",
          percentage: 18
        },
        {
          id: "refundDelays",
          label: "Refund and replacement delays",
          percentage: 14
        },
        {
          id: "otherIssues",
          label: "Other service issues",
          percentage: 10
        }
      ],

      additionalFindings: [
        {
          id: "repeatPurchases",
          label: "Repeat purchase rate",
          value: "Declined from 46% to 32%."
        },
        {
          id: "complaintVolume",
          label: "Customer complaints",
          value: "Complaints have increased."
        },
        {
          id: "resolution",
          label: "Complaint resolution",
          value: "Resolution is inconsistent across service teams."
        },
        {
          id: "repeatContacts",
          label: "Repeated customer contacts",
          value: "Customers frequently contact support more than once for the same unresolved issue."
        }
      ],

      managementObservation:
        "The marketing team believes competitors' discounts are the primary reason for customer loss."
    },

    employee: {
      title: "Employee and workforce review",
      source: "Human Resources Review",

      findings: [
        {
          id: "turnover",
          label: "Annual employee turnover",
          value: "30%"
        },
        {
          id: "understaffedStores",
          label: "Understaffed stores",
          value: "26 stores"
        },
        {
          id: "training",
          label: "Training completion",
          value: "54% of frontline employees"
        },
        {
          id: "employeeFeedback",
          label: "Employee feedback",
          value: "Scheduling, career progression and manager support are recurring concerns."
        },
        {
          id: "exitAnalysis",
          label: "Exit analysis",
          value: "A significant proportion of employees leave within their first year."
        }
      ],

      additionalObservations: [
        "New employees are not receiving consistent onboarding.",
        "Store managers have different approaches to performance management.",
        "Employee scheduling is not always aligned with customer demand.",
        "Training programmes are not consistently followed up."
      ],

      managementObservation:
        "Senior leadership believes employees need stricter performance targets."
    },

    management: {
      title: "Management and organisational review",
      source: "Internal Management Review",

      findings: [
        {
          id: "decisionMaking",
          label: "Decision-making",
          value: "Departments often make decisions independently."
        },
        {
          id: "accountability",
          label: "Accountability",
          value: "Responsibility for resolving cross-functional issues is unclear."
        },
        {
          id: "technology",
          label: "Technology",
          value: "Inventory and order information is not consistently integrated."
        },
        {
          id: "measurement",
          label: "Performance measurement",
          value: "Different departments use different reporting measures."
        },
        {
          id: "changeImplementation",
          label: "Change implementation",
          value: "Previous improvement initiatives were not consistently monitored."
        }
      ],

      managementObservation:
        "Each department believes another department is responsible for the company's deteriorating performance."
    }
  },


  changeReadinessSupplement: {
    title: "Change Readiness — Additional Management Evidence",
    source: "Transformation Support Review",
    findings: [
      {
        id: "implementationSupport",
        label: "Implementation support",
        value: "An approved temporary implementation-support pool has been established to provide additional operational support during the recovery programme."
      }
    ]
  },


  strategicTension: {
    investmentAvailable: 50000000,

    currency: "INR",

    questions: [
      "Should RetailMax prioritise immediate cost reduction or invest in long-term operational improvements?",
      "Should it improve customer experience before spending more on customer acquisition?",
      "Should it invest in technology or first repair existing processes?",
      "Should it spread the budget across all four areas or concentrate on a smaller number of interventions?"
    ]
  },

  hidden: {
    rootCauses: [
      {
        id: "operations",
        area: "Operations",
        explanation:
          "Inventory imbalance and inconsistent operating processes are contributing to inefficiency."
      },
      {
        id: "customer",
        area: "Customer experience",
        explanation:
          "Fulfilment failures and weak complaint resolution are damaging customer trust."
      },
      {
        id: "workforce",
        area: "Workforce",
        explanation:
          "High turnover, inconsistent onboarding and understaffing are affecting execution."
      },
      {
        id: "management",
        area: "Management",
        explanation:
          "Fragmented accountability and weak cross-functional coordination are slowing corrective action."
      }
    ],

    referenceRecommendations: [
      {
        id: "inventoryImprovement",
        priority: 1,
        title: "Standardise inventory and replenishment processes",
        intendedOutcome:
          "Reduce stock imbalances and operational inefficiencies."
      },
      {
        id: "deliveryImprovement",
        priority: 2,
        title: "Improve delivery fulfilment and order accuracy",
        intendedOutcome:
          "Improve customer satisfaction."
      },
      {
        id: "employeeDevelopment",
        priority: 3,
        title: "Strengthen employee onboarding and store-level management",
        intendedOutcome:
          "Improve employee retention and execution."
      },
      {
        id: "accountability",
        priority: 4,
        title: "Establish cross-functional performance accountability",
        intendedOutcome:
          "Improve coordination and implementation."
      }
    ],

    acceptableAlternatives: [
      "Technology investments supported by process improvements.",
      "Targeted employee development linked to store performance.",
      "Customer retention programmes supported by measurable service improvements.",
      "Phased operational improvements with clear accountability."
    ],

    learningOutcomes: [
      "Distinguish business symptoms from underlying causes.",
      "Understand how operational problems affect customer experience.",
      "Recognise the relationship between workforce performance and business outcomes.",
      "Prioritise interventions when resources are limited.",
      "Defend strategic decisions using business evidence."
    ]
  }
};

export default perfectStorm;
