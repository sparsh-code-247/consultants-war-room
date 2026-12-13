
const peopleBreakdown = {
  id: "peopleBreakdown",
  internalName: "The People Breakdown",
  category: "Workforce and Organisational Performance",

  overview: {
    title: "When the workforce loses momentum",
    description:
      "RetailMax India is experiencing increasing employee turnover and inconsistent store-level execution.",

    clientSituation:
      "Experienced employees are leaving the organisation, several stores are operating below planned staffing levels, and employee development is inconsistent. Management is considering stricter performance targets, but the underlying workforce problems remain unclear.",

    consultingObjective:
      "Identify the organisational and workforce factors affecting performance and recommend interventions that improve employee retention and business execution."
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
      value: "9%",
      detail: "Growth has slowed",
      status: "warning"
    },
    {
      id: "operatingExpenses",
      label: "Operating expenses",
      previousValue: "Baseline",
      value: "+19%",
      detail: "Costs have increased",
      status: "warning"
    },
    {
      id: "employeeTurnover",
      label: "Employee turnover",
      previousValue: "16%",
      value: "34%",
      detail: "Previously 16%",
      status: "danger"
    },
    {
      id: "customerSatisfaction",
      label: "Customer satisfaction",
      previousValue: "88%",
      value: "73%",
      detail: "Previously 88%",
      status: "warning"
    },
    {
      id: "deliveryDelays",
      label: "Delivery delays",
      previousValue: "Baseline",
      value: "+24%",
      detail: "Delays have increased",
      status: "warning"
    }
  ],

  evidence: {
    operational: {
      title: "Store staffing and operational performance",
      source: "Store Operations Review",
      findings: [
        {
          id: "understaffedStores",
          label: "Store staffing",
          value: "26 stores regularly operate below their planned staffing levels."
        },
        {
          id: "storeExecution",
          label: "Store execution",
          value: "Store-level operating standards are applied inconsistently."
        },
        {
          id: "serviceCapacity",
          label: "Service capacity",
          value: "Some stores experience service delays during peak customer periods."
        },
        {
          id: "scheduling",
          label: "Employee scheduling",
          value: "Employee schedules are not always aligned with customer demand."
        },
        {
          id: "supervision",
          label: "Store supervision",
          value: "Managers report difficulty maintaining consistent daily execution."
        }
      ],
      managementObservation:
        "Operations leadership believes stricter store-level performance targets will improve execution."
    },

    customer: {
      title: "Customer service performance review",
      source: "Customer Experience Review",
      complaintBreakdown: [
        { id: "serviceDelays", label: "Service delays", percentage: 30 },
        { id: "productAssistance", label: "Insufficient product assistance", percentage: 24 },
        { id: "orderIssues", label: "Order fulfilment issues", percentage: 20 },
        { id: "complaintHandling", label: "Complaint handling", percentage: 16 },
        { id: "otherIssues", label: "Other issues", percentage: 10 }
      ],
      additionalFindings: [
        {
          id: "satisfaction",
          label: "Customer satisfaction",
          value: "Customer satisfaction has declined from 88% to 73%."
        },
        {
          id: "serviceConsistency",
          label: "Service consistency",
          value: "Customer service quality varies across store locations."
        },
        {
          id: "staffAvailability",
          label: "Staff availability",
          value: "Customers report difficulty receiving assistance during peak periods."
        },
        {
          id: "repeatPurchases",
          label: "Repeat purchases",
          value: "Repeat purchase rate has declined from 46% to 38%."
        }
      ],
      managementObservation:
        "Management believes additional promotional campaigns can maintain customer engagement despite service inconsistencies."
    },

    employee: {
      title: "Employee retention and development review",
      source: "Human Resources Review",
      findings: [
        {
          id: "turnover",
          label: "Annual employee turnover",
          value: "34%"
        },
        {
          id: "earlyExits",
          label: "Early employee exits",
          value: "61% of recorded exits occur within the first 12 months of employment."
        },
        {
          id: "understaffing",
          label: "Understaffed stores",
          value: "26 stores regularly operate below planned staffing levels."
        },
        {
          id: "training",
          label: "Training completion",
          value: "54% of frontline employees completed the latest service training programme."
        },
        {
          id: "employeeFeedback",
          label: "Employee feedback",
          value: "Unpredictable schedules, limited career progression and inconsistent manager support are recurring concerns."
        }
      ],
      additionalObservations: [
        "New employees do not receive consistent onboarding.",
        "Career development opportunities are not clearly communicated.",
        "Employee scheduling is inconsistent across stores.",
        "Manager feedback and performance reviews vary between locations."
      ],
      managementObservation:
        "Senior leadership believes employees need stricter performance targets and closer monitoring."
    },

    management: {
      title: "Leadership and organisational review",
      source: "Internal Management Review",
      findings: [
        {
          id: "managementPractices",
          label: "Management practices",
          value: "Store managers use different approaches to performance management."
        },
        {
          id: "onboarding",
          label: "Onboarding",
          value: "There is no consistently implemented onboarding process across all stores."
        },
        {
          id: "careerDevelopment",
          label: "Career development",
          value: "Employee progression pathways are not clearly defined."
        },
        {
          id: "accountability",
          label: "Accountability",
          value: "Responsibility for employee development is divided between regional managers and human resources."
        },
        {
          id: "performanceMeasurement",
          label: "Performance measurement",
          value: "Management reviews focus heavily on sales outcomes rather than employee development and operational capability."
        }
      ],
      managementObservation:
        "Senior management has not established a consistent workforce development and retention strategy."
    }
  },


  changeReadinessSupplement: {
    title: "Change Readiness — Additional Management Evidence",
    source: "Workforce Retention Programme Review",
    findings: [
      {
        id: "retentionProgramme",
        label: "Leadership sponsorship",
        value: "Senior leadership has approved a workforce-retention programme and assigned an executive sponsor."
      },
      {
        id: "retentionReviews",
        label: "Management reviews",
        value: "Regular management reviews have been established to monitor employee retention and development."
      }
    ]
  },


  strategicTension: {
    investmentAvailable: 50000000,
    currency: "INR",
    questions: [
      "Should RetailMax increase performance pressure or invest in employee capability and retention?",
      "Should it prioritise recruitment or improve the experience of existing employees?",
      "Should it standardise management practices or allow store-level flexibility?",
      "How can workforce improvements produce measurable business outcomes?"
    ]
  },

  hidden: {
    rootCauses: [
      {
        id: "onboarding",
        area: "Employee onboarding",
        explanation:
          "Inconsistent onboarding is contributing to early employee exits."
      },
      {
        id: "managementPractices",
        area: "Management",
        explanation:
          "Inconsistent manager support and performance management are affecting employee experience."
      },
      {
        id: "workforcePlanning",
        area: "Workforce planning",
        explanation:
          "Staffing and scheduling are not consistently aligned with operational demand."
      },
      {
        id: "development",
        area: "Employee development",
        explanation:
          "Limited career progression and inconsistent training are weakening employee retention."
      }
    ],

    referenceRecommendations: [
      {
        id: "onboarding",
        priority: 1,
        title: "Introduce a structured onboarding programme",
        intendedOutcome:
          "Improve early employee experience and reduce early exits."
      },
      {
        id: "management",
        priority: 2,
        title: "Strengthen store manager capability",
        intendedOutcome:
          "Improve leadership consistency and employee support."
      },
      {
        id: "workforcePlanning",
        priority: 3,
        title: "Improve workforce planning and scheduling",
        intendedOutcome:
          "Align staffing with customer demand and operational requirements."
      },
      {
        id: "development",
        priority: 4,
        title: "Establish employee development pathways",
        intendedOutcome:
          "Improve employee capability, engagement and retention."
      }
    ],

    acceptableAlternatives: [
      "Pilot structured onboarding in high-turnover stores.",
      "Introduce manager training and coaching.",
      "Create transparent internal career progression opportunities.",
      "Link workforce planning to store demand patterns.",
      "Measure employee development alongside sales performance."
    ],

    learningOutcomes: [
      "Distinguish workforce symptoms from organisational root causes.",
      "Understand the relationship between employee experience and customer service.",
      "Evaluate retention against recruitment strategies.",
      "Identify management and development interventions.",
      "Connect workforce capability with business performance."
    ]
  }
};

export default peopleBreakdown;
