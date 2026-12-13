
const customerExodus = {
  id: "customerExodus",
  internalName: "The Customer Exodus",
  category: "Customer Experience",

  overview: {
    title: "Losing the customer's trust",
    description:
      "RetailMax India is experiencing declining customer satisfaction and weakening repeat purchases.",

    clientSituation:
      "Customer satisfaction has fallen as delivery failures, incorrect orders and inconsistent complaint resolution affect the shopping experience. Management is concerned that customers are moving to competing retailers.",

    consultingObjective:
      "Identify the major causes of customer dissatisfaction, evaluate service delivery failures and recommend a customer recovery strategy."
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
      value: "8%",
      detail: "Growth has slowed",
      status: "warning"
    },
    {
      id: "operatingExpenses",
      label: "Operating expenses",
      previousValue: "Baseline",
      value: "+16%",
      detail: "Costs have increased",
      status: "warning"
    },
    {
      id: "employeeTurnover",
      label: "Employee turnover",
      previousValue: "16%",
      value: "23%",
      detail: "Previously 16%",
      status: "warning"
    },
    {
      id: "customerSatisfaction",
      label: "Customer satisfaction",
      previousValue: "88%",
      value: "58%",
      detail: "Previously 88%",
      status: "danger"
    },
    {
      id: "deliveryDelays",
      label: "Delivery delays",
      previousValue: "Baseline",
      value: "+52%",
      detail: "Delays have increased",
      status: "danger"
    }
  ],

  evidence: {
    operational: {
      title: "Delivery and fulfilment performance",
      source: "Delivery Operations Review",
      findings: [
        {
          id: "deliveryZones",
          label: "Delivery zones",
          value: "31% of delayed orders originate from a small group of delivery zones."
        },
        {
          id: "orderAccuracy",
          label: "Order accuracy",
          value: "Incorrect or incomplete orders are increasing."
        },
        {
          id: "dispatch",
          label: "Dispatch operations",
          value: "Dispatch schedules are not consistently aligned with order volumes."
        },
        {
          id: "handover",
          label: "Delivery handovers",
          value: "Responsibility for order handovers varies across delivery partners."
        },
        {
          id: "tracking",
          label: "Order tracking",
          value: "Order status information is not consistently updated across systems."
        }
      ],
      managementObservation:
        "Operations management believes that adding more delivery partners will solve the delays."
    },

    customer: {
      title: "Customer satisfaction and retention review",
      source: "Customer Experience Review",
      complaintBreakdown: [
        { id: "lateDelivery", label: "Late deliveries", percentage: 32 },
        { id: "incorrectOrders", label: "Incorrect or incomplete orders", percentage: 26 },
        { id: "productQuality", label: "Product quality concerns", percentage: 18 },
        { id: "refundDelays", label: "Refund and replacement delays", percentage: 14 },
        { id: "otherIssues", label: "Other service issues", percentage: 10 }
      ],
      additionalFindings: [
        {
          id: "repeatPurchases",
          label: "Repeat purchase rate",
          value: "Declined from 46% to 32%."
        },
        {
          id: "complaintResolution",
          label: "Complaint resolution",
          value: "29% of recorded complaints are not resolved within the stated service target."
        },
        {
          id: "repeatContacts",
          label: "Repeated customer contacts",
          value: "Customers frequently contact support more than once for the same unresolved issue."
        },
        {
          id: "customerTrust",
          label: "Customer trust",
          value: "Customer feedback increasingly refers to unreliable service."
        }
      ],
      managementObservation:
        "The marketing team believes competitors' lower prices are the primary reason for customer loss."
    },

    employee: {
      title: "Frontline service review",
      source: "Human Resources and Customer Service Review",
      findings: [
        {
          id: "turnover",
          label: "Annual employee turnover",
          value: "23%"
        },
        {
          id: "training",
          label: "Service training",
          value: "61% of frontline employees completed the latest customer service training."
        },
        {
          id: "staffing",
          label: "Service staffing",
          value: "Customer support teams report workload peaks during delivery disruption periods."
        },
        {
          id: "authority",
          label: "Complaint authority",
          value: "Employees have inconsistent authority to resolve customer complaints."
        },
        {
          id: "coordination",
          label: "Team coordination",
          value: "Store, delivery and customer support teams do not consistently share issue updates."
        }
      ],
      additionalObservations: [
        "Employees sometimes need multiple approvals to resolve complaints.",
        "Customer service training differs across teams.",
        "Delivery-related complaints create additional workload for support staff.",
        "Frontline employees have limited visibility into order status."
      ],
      managementObservation:
        "Customer service management believes that additional support staff will reduce complaint volumes."
    },

    management: {
      title: "Customer service governance review",
      source: "Internal Management Review",
      findings: [
        {
          id: "serviceStandards",
          label: "Service standards",
          value: "Service targets are not consistently applied across channels."
        },
        {
          id: "ownership",
          label: "Issue ownership",
          value: "Responsibility for resolving delivery-related complaints is divided between teams."
        },
        {
          id: "data",
          label: "Customer information",
          value: "Customer service and delivery teams do not always access the same order information."
        },
        {
          id: "measurement",
          label: "Performance measurement",
          value: "Departments use different measures of service performance."
        },
        {
          id: "feedback",
          label: "Customer feedback",
          value: "Recurring complaint patterns are not consistently converted into operational improvements."
        }
      ],
      managementObservation:
        "Management has not established a single owner responsible for end-to-end customer experience."
    }
  },


  changeReadinessSupplement: {
    title: "Change Readiness — Additional Management Evidence",
    source: "Customer Recovery Programme Review",
    findings: [
      {
        id: "executiveSponsor",
        label: "Executive sponsorship",
        value: "An executive sponsor has been appointed to oversee the customer recovery programme."
      },
      {
        id: "recoveryTargets",
        label: "Recovery targets",
        value: "Management has formally adopted customer satisfaction and complaint-resolution targets for the recovery programme."
      }
    ]
  },


  strategicTension: {
    investmentAvailable: 50000000,
    currency: "INR",
    questions: [
      "Should RetailMax spend on customer acquisition or repair the existing customer experience?",
      "Should it add delivery capacity or improve existing delivery-zone performance?",
      "Should it invest in customer support technology or strengthen complaint resolution processes?",
      "Which service improvements are most likely to restore customer trust and repeat purchases?"
    ]
  },

  hidden: {
    rootCauses: [
      {
        id: "deliveryBottlenecks",
        area: "Delivery operations",
        explanation:
          "Concentrated delivery-zone bottlenecks and inconsistent dispatch planning are contributing to delays."
      },
      {
        id: "orderAccuracy",
        area: "Order fulfilment",
        explanation:
          "Weak fulfilment checks are contributing to incorrect and incomplete orders."
      },
      {
        id: "complaintResolution",
        area: "Customer service",
        explanation:
          "Inconsistent resolution authority and fragmented issue ownership are delaying complaint resolution."
      },
      {
        id: "crossFunctionalCoordination",
        area: "Management",
        explanation:
          "Delivery, store and customer support teams do not share consistent information or accountability."
      }
    ],

    referenceRecommendations: [
      {
        id: "delivery",
        priority: 1,
        title: "Improve delivery-zone planning and fulfilment",
        intendedOutcome:
          "Reduce delivery delays and improve reliability."
      },
      {
        id: "accuracy",
        priority: 2,
        title: "Strengthen order accuracy controls",
        intendedOutcome:
          "Reduce incorrect and incomplete orders."
      },
      {
        id: "serviceRecovery",
        priority: 3,
        title: "Redesign complaint resolution and service recovery",
        intendedOutcome:
          "Improve complaint resolution and customer trust."
      },
      {
        id: "ownership",
        priority: 4,
        title: "Establish end-to-end customer experience accountability",
        intendedOutcome:
          "Improve coordination across stores, delivery and support teams."
      }
    ],

    acceptableAlternatives: [
      "Pilot delivery improvements in the most affected zones.",
      "Introduce order verification before dispatch.",
      "Give frontline employees defined authority to resolve complaints.",
      "Use customer feedback trends to prioritise operational improvements."
    ],

    learningOutcomes: [
      "Interpret customer complaint patterns.",
      "Connect fulfilment problems with customer retention.",
      "Distinguish customer acquisition from customer recovery.",
      "Evaluate service process improvements.",
      "Understand cross-functional customer experience management."
    ]
  }
};

export default customerExodus;
