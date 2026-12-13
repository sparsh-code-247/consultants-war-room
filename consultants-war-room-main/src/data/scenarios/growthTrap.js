const growthTrap = {
  id: "growthTrap",
  internalName: "The Growth Trap",
  category: "Growth and Strategy",

  overview: {
    title: "Growth without direction",
    description:
      "RetailMax India is struggling to convert its retail presence and online traffic into sustainable revenue growth.",

    clientSituation:
      "The company has a large store network and an expanding online presence. However, revenue growth has weakened, and management is considering further expansion despite inconsistent performance across existing locations.",

    consultingObjective:
      "Evaluate the company's growth strategy, identify underperforming business areas and recommend a sustainable path to growth."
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
      detail: "Growth has slowed",
      status: "danger"
    },
    {
      id: "operatingExpenses",
      label: "Operating expenses",
      previousValue: "Baseline",
      value: "+12%",
      detail: "Costs have increased",
      status: "warning"
    },
    {
      id: "employeeTurnover",
      label: "Employee turnover",
      previousValue: "16%",
      value: "19%",
      detail: "Previously 16%",
      status: "warning"
    },
    {
      id: "customerSatisfaction",
      label: "Customer satisfaction",
      previousValue: "88%",
      value: "79%",
      detail: "Previously 88%",
      status: "warning"
    },
    {
      id: "deliveryDelays",
      label: "Delivery delays",
      previousValue: "Baseline",
      value: "+14%",
      detail: "Delays have increased",
      status: "warning"
    }
  ],

  evidence: {
    operational: {
      title: "Store and business performance",
      source: "Internal Business Performance Review",
      findings: [
        {
          id: "storeProductivity",
          label: "Store productivity",
          value: "35% of stores generate 62% of total store revenue."
        },
        {
          id: "expansion",
          label: "Expansion proposals",
          value: "18 new store proposals are under consideration, while 11 existing stores have not met revenue targets."
        },
        {
          id: "onlineConversion",
          label: "Online conversion",
          value: "Online traffic has increased by 24%, but online conversion has increased by only 3%."
        },
        {
          id: "productPerformance",
          label: "Product performance",
          value: "A small group of product categories generates most sales, while several categories show declining sales productivity."
        },
        {
          id: "salesPlanning",
          label: "Sales planning",
          value: "Store-level sales targets are not consistently linked to local demand patterns."
        }
      ],
      managementObservation:
        "Management believes that opening more stores and expanding the product range will restore revenue growth."
    },

    customer: {
      title: "Customer and channel analysis",
      source: "Customer and Digital Channel Review",
      complaintBreakdown: [
        { id: "productAvailability", label: "Product availability", percentage: 30 },
        { id: "onlineExperience", label: "Online shopping experience", percentage: 25 },
        { id: "pricingConcerns", label: "Pricing concerns", percentage: 20 },
        { id: "productRange", label: "Product range concerns", percentage: 15 },
        { id: "otherIssues", label: "Other issues", percentage: 10 }
      ],
      additionalFindings: [
        {
          id: "onlineTraffic",
          label: "Online traffic",
          value: "Website traffic has increased by 24%."
        },
        {
          id: "conversion",
          label: "Conversion",
          value: "Online conversion has improved by only 3%."
        },
        {
          id: "repeatPurchases",
          label: "Repeat purchases",
          value: "Repeat purchase rate has declined from 46% to 39%."
        },
        {
          id: "localDemand",
          label: "Local demand",
          value: "Customer demand varies considerably across store locations."
        }
      ],
      managementObservation:
        "The marketing team believes that increasing promotional spending will generate the growth required."
    },

    employee: {
      title: "Workforce and sales capability review",
      source: "Human Resources Review",
      findings: [
        {
          id: "turnover",
          label: "Annual employee turnover",
          value: "19%"
        },
        {
          id: "training",
          label: "Sales training",
          value: "68% of frontline employees completed the latest sales training."
        },
        {
          id: "targets",
          label: "Performance targets",
          value: "Store sales targets are not consistently adjusted for location-specific demand."
        },
        {
          id: "skills",
          label: "Employee capability",
          value: "Digital product knowledge varies across stores."
        },
        {
          id: "management",
          label: "Store management",
          value: "Managers report difficulty balancing sales targets and daily operations."
        }
      ],
      additionalObservations: [
        "Sales training differs across regions.",
        "Digital product knowledge is inconsistent.",
        "Store managers have limited visibility into local demand trends.",
        "Performance reviews focus heavily on revenue targets."
      ],
      managementObservation:
        "Senior leadership believes that stronger sales targets will improve store performance."
    },

    management: {
      title: "Growth and expansion review",
      source: "Strategic Management Review",
      findings: [
        {
          id: "expansionPlanning",
          label: "Expansion planning",
          value: "New store proposals do not consistently include a detailed assessment of existing store productivity."
        },
        {
          id: "channelStrategy",
          label: "Channel strategy",
          value: "Online and physical retail teams use separate sales planning processes."
        },
        {
          id: "productStrategy",
          label: "Product strategy",
          value: "Product assortment decisions are not consistently linked to local customer demand."
        },
        {
          id: "performanceMeasurement",
          label: "Performance measurement",
          value: "Management reviews revenue growth more frequently than store-level profitability."
        },
        {
          id: "accountability",
          label: "Accountability",
          value: "Responsibility for improving online conversion is divided across multiple teams."
        }
      ],
      managementObservation:
        "The board is considering expansion but has not agreed on whether existing business operations are ready to support it."
    }
  },


  changeReadinessSupplement: {
    title: "Change Readiness — Additional Management Evidence",
    source: "Management Programme Review",
    findings: [
      {
        id: "pilotFunding",
        label: "Pilot funding",
        value: "Finance has ring-fenced funding from the available investment budget for an initial store-productivity and digital-conversion pilot."
      },
      {
        id: "implementationCapacity",
        label: "Implementation capacity",
        value: "A cross-functional implementation team has been assigned protected time to coordinate the initial improvement pilot."
      }
    ]
  },


  strategicTension: {
    investmentAvailable: 50000000,
    currency: "INR",
    questions: [
      "Should RetailMax expand into new locations or improve existing-store productivity?",
      "Should it invest in customer acquisition or improve online conversion?",
      "Should it increase its product range or focus on higher-performing categories?",
      "How can the company achieve sustainable growth without increasing operational pressure?"
    ]
  },

  hidden: {
    rootCauses: [
      {
        id: "storeProductivity",
        area: "Store performance",
        explanation:
          "Uneven store productivity and insufficient location-specific planning are limiting growth."
      },
      {
        id: "digitalConversion",
        area: "Digital channel",
        explanation:
          "Online traffic is growing without a corresponding improvement in conversion."
      },
      {
        id: "productAssortment",
        area: "Product strategy",
        explanation:
          "Product assortment decisions are not sufficiently aligned with local demand."
      },
      {
        id: "expansionGovernance",
        area: "Growth governance",
        explanation:
          "Expansion decisions are being considered without adequate evaluation of existing store performance."
      }
    ],

    referenceRecommendations: [
      {
        id: "storeImprovement",
        priority: 1,
        title: "Improve existing-store productivity",
        intendedOutcome:
          "Improve sales performance and utilisation of the existing store network."
      },
      {
        id: "digitalConversion",
        priority: 2,
        title: "Strengthen online conversion",
        intendedOutcome:
          "Convert existing digital traffic into higher sales."
      },
      {
        id: "productOptimisation",
        priority: 3,
        title: "Optimise product assortment",
        intendedOutcome:
          "Align product availability with customer demand."
      },
      {
        id: "expansionScreening",
        priority: 4,
        title: "Introduce evidence-based expansion criteria",
        intendedOutcome:
          "Reduce the risk of expanding into underperforming markets."
      }
    ],

    acceptableAlternatives: [
      "Pilot expansion in carefully selected markets.",
      "Improve digital conversion before increasing advertising expenditure.",
      "Introduce local demand-based assortment planning.",
      "Use store-level profitability to prioritise investment."
    ],

    learningOutcomes: [
      "Distinguish revenue growth from sustainable growth.",
      "Evaluate expansion decisions using business evidence.",
      "Identify opportunities in existing business operations.",
      "Understand digital conversion and store productivity.",
      "Balance growth ambitions against operational capability."
    ]
  }
};

export default growthTrap;
