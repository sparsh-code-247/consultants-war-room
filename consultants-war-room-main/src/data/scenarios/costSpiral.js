
const costSpiral = {
  id: "costSpiral",
  internalName: "The Cost Spiral",
  category: "Operational Efficiency",

  overview: {
    title: "When costs outpace performance",
    description:
      "RetailMax India is experiencing increasing operating costs despite maintaining positive revenue growth.",

    clientSituation:
      "The company's operating expenses are rising faster than revenue. Inventory mismatches, emergency procurement and inconsistent warehouse processes are putting pressure on profitability.",

    consultingObjective:
      "Identify the major operational cost drivers, evaluate process inefficiencies and recommend improvements that protect profitability."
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
      value: "11%",
      detail: "Growth has slowed",
      status: "warning"
    },
    {
      id: "operatingExpenses",
      label: "Operating expenses",
      previousValue: "Baseline",
      value: "+31%",
      detail: "Costs have increased",
      status: "danger"
    },
    {
      id: "employeeTurnover",
      label: "Employee turnover",
      previousValue: "16%",
      value: "21%",
      detail: "Previously 16%",
      status: "warning"
    },
    {
      id: "customerSatisfaction",
      label: "Customer satisfaction",
      previousValue: "88%",
      value: "76%",
      detail: "Previously 88%",
      status: "warning"
    },
    {
      id: "deliveryDelays",
      label: "Delivery delays",
      previousValue: "Baseline",
      value: "+28%",
      detail: "Delays have increased",
      status: "danger"
    }
  ],

  evidence: {
    operational: {
      title: "Inventory and operational cost review",
      source: "Internal Operations Audit",
      findings: [
        {
          id: "stockouts",
          label: "Product availability",
          value: "18% of selected high-demand products experience stockouts."
        },
        {
          id: "slowInventory",
          label: "Slow-moving inventory",
          value: "Slow-moving inventory has increased across several product categories."
        },
        {
          id: "warehouse",
          label: "Warehouse processing",
          value: "Duplicate handling and manual reconciliation are increasing processing time."
        },
        {
          id: "procurement",
          label: "Emergency procurement",
          value: "Emergency purchases have increased by 27% compared with the previous year."
        },
        {
          id: "replenishment",
          label: "Store replenishment",
          value: "Replenishment schedules are inconsistent across regions."
        }
      ],
      managementObservation:
        "Management believes suppliers are charging too much and that procurement negotiations should be the immediate priority."
    },

    customer: {
      title: "Customer service and fulfilment review",
      source: "Customer Service Review",
      complaintBreakdown: [
        { id: "availability", label: "Product unavailability", percentage: 34 },
        { id: "lateDelivery", label: "Late deliveries", percentage: 24 },
        { id: "orderIssues", label: "Order issues", percentage: 18 },
        { id: "productRange", label: "Product range concerns", percentage: 14 },
        { id: "otherIssues", label: "Other issues", percentage: 10 }
      ],
      additionalFindings: [
        {
          id: "substitutions",
          label: "Product substitutions",
          value: "Substitutions have increased for selected high-demand products."
        },
        {
          id: "availability",
          label: "Availability complaints",
          value: "Customers frequently report products being unavailable after ordering."
        },
        {
          id: "repeatPurchases",
          label: "Repeat purchases",
          value: "Repeat purchase rate has declined from 46% to 40%."
        },
        {
          id: "delivery",
          label: "Delivery reliability",
          value: "Delivery performance varies across operating regions."
        }
      ],
      managementObservation:
        "The customer team believes that additional discounts will compensate for product availability problems."
    },

    employee: {
      title: "Warehouse and workforce review",
      source: "Human Resources and Operations Review",
      findings: [
        {
          id: "turnover",
          label: "Annual employee turnover",
          value: "21%"
        },
        {
          id: "training",
          label: "Process training",
          value: "62% of warehouse and frontline employees completed the latest process training."
        },
        {
          id: "manualProcesses",
          label: "Manual processes",
          value: "Several inventory and reconciliation activities still depend on manual entry."
        },
        {
          id: "workload",
          label: "Workload",
          value: "Warehouse teams report workload peaks during emergency replenishment periods."
        },
        {
          id: "procedures",
          label: "Standard procedures",
          value: "Operating procedures differ across warehouse locations."
        }
      ],
      additionalObservations: [
        "Employees repeat inventory checks when system records are inconsistent.",
        "Warehouse workload varies significantly by day.",
        "Training on inventory systems is inconsistent.",
        "Manual workarounds are common during peak periods."
      ],
      managementObservation:
        "Operations leadership believes additional warehouse staff will solve the rising processing costs."
    },

    management: {
      title: "Cost management review",
      source: "Internal Management Review",
      findings: [
        {
          id: "forecasting",
          label: "Demand forecasting",
          value: "Demand forecasts are not consistently used in replenishment decisions."
        },
        {
          id: "systems",
          label: "Information systems",
          value: "Inventory information is maintained across systems that do not always update consistently."
        },
        {
          id: "procurement",
          label: "Procurement controls",
          value: "Emergency purchasing decisions are often made without consolidated regional visibility."
        },
        {
          id: "measurement",
          label: "Cost measurement",
          value: "Regional teams use different methods to report warehouse and inventory costs."
        },
        {
          id: "accountability",
          label: "Accountability",
          value: "Responsibility for inventory accuracy is divided between procurement, warehouses and stores."
        }
      ],
      managementObservation:
        "Department heads disagree about whether procurement, warehouse operations or store management is responsible for the increase in costs."
    }
  },


  changeReadinessSupplement: {
    title: "Change Readiness — Additional Management Evidence",
    source: "Operations Steering Committee Review",
    findings: [
      {
        id: "sharedPriority",
        label: "Shared improvement priority",
        value: "Senior management has formally identified inventory accuracy and warehouse standardisation as shared cost-improvement priorities."
      },
      {
        id: "steeringGroup",
        label: "Cross-functional coordination",
        value: "A cross-functional steering group has been established to review progress across procurement, warehouse operations and stores."
      }
    ]
  },


  strategicTension: {
    investmentAvailable: 50000000,
    currency: "INR",
    questions: [
      "Should RetailMax invest in automation or improve existing processes first?",
      "Should it reduce inventory levels or improve demand forecasting?",
      "Should it increase warehouse staffing or redesign warehouse workflows?",
      "Which cost improvements can deliver sustainable savings without damaging customer service?"
    ]
  },

  hidden: {
    rootCauses: [
      {
        id: "inventoryImbalance",
        area: "Inventory management",
        explanation:
          "Poor demand planning is contributing to both stockouts and excess inventory."
      },
      {
        id: "warehouseProcesses",
        area: "Warehouse operations",
        explanation:
          "Duplicate handling and manual reconciliation are increasing processing costs."
      },
      {
        id: "emergencyProcurement",
        area: "Procurement",
        explanation:
          "Weak replenishment planning is contributing to frequent emergency purchasing."
      },
      {
        id: "accountability",
        area: "Management",
        explanation:
          "Fragmented ownership is making inventory and operating cost improvements difficult to coordinate."
      }
    ],

    referenceRecommendations: [
      {
        id: "forecasting",
        priority: 1,
        title: "Improve demand forecasting and inventory controls",
        intendedOutcome:
          "Reduce stock imbalances and emergency procurement."
      },
      {
        id: "warehouse",
        priority: 2,
        title: "Standardise warehouse and replenishment workflows",
        intendedOutcome:
          "Reduce duplicate handling and processing time."
      },
      {
        id: "systems",
        priority: 3,
        title: "Improve inventory information integration",
        intendedOutcome:
          "Increase visibility and inventory accuracy."
      },
      {
        id: "accountability",
        priority: 4,
        title: "Introduce cross-functional cost accountability",
        intendedOutcome:
          "Improve coordination between procurement, warehouses and stores."
      }
    ],

    acceptableAlternatives: [
      "Pilot inventory automation after process standardisation.",
      "Introduce regional demand forecasting.",
      "Redesign replenishment schedules based on product movement.",
      "Use warehouse productivity measures to monitor cost improvements."
    ],

    learningOutcomes: [
      "Identify operational cost drivers.",
      "Distinguish symptoms from process inefficiencies.",
      "Understand the relationship between inventory and profitability.",
      "Evaluate automation against process redesign.",
      "Develop sustainable cost reduction recommendations."
    ]
  }
};

export default costSpiral;
