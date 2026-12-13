
export const FISHBONE_CATEGORIES = [
  { id: "PPL", name: "People & Capability" },
  { id: "PRC", name: "Processes & Workflows" },
  { id: "SYS", name: "Systems & Technology" },
  { id: "GOV", name: "Management & Governance" },
  { id: "DAT", name: "Data & Measurement" },
  { id: "EXT", name: "External Factors" },
];

const makeScenario = ({
  id,
  title,
  centralProblem,
  evidenceBrief,
  categories,
  displayOrder,
  rootCauseOptions,
  rootCauseAnswer,
  evidenceOptions,
  evidenceAnswer,
}) => {
  const allCards = Object.entries(categories).flatMap(
    ([category, cards]) =>
      cards.map(([cardId, text]) => ({
        id: cardId,
        text,
        correctCategory: category,
      }))
  );

  const cardMap = Object.fromEntries(
    allCards.map(card => [card.id, card])
  );

  return {
    id,
    title,
    centralProblem,
    evidenceBrief,
    cards: displayOrder.map(cardId => cardMap[cardId]),
    rootCauseChallenge: {
      options: rootCauseOptions,
      correctAnswer: rootCauseAnswer,
    },
    evidenceChallenge: {
      options: evidenceOptions,
      correctAnswer: evidenceAnswer,
    },
  };
};

export const fishboneScenarios = {
  A: makeScenario({
    id: "A",
    title: "The Growth Trap",
    centralProblem: "Low sales productivity across underperforming stores.",
    evidenceBrief: [
      "Eight stores consistently underperform their sales targets.",
      "Customer footfall has remained broadly stable.",
      "Several high-demand local products are missing from the assortment.",
      "Store teams report that local product requests rarely influence range decisions.",
    ],
    categories: {
      PPL: [
        ["A01", "Sales associates have limited knowledge of products preferred by local customers."],
        ["A02", "Store managers receive inconsistent coaching on sales performance."],
      ],
      PRC: [
        ["A03", "No scheduled review of local sales mix takes place before store assortments are finalised."],
        ["A04", "Store-level replenishment is not adjusted for differences in product sell-through."],
      ],
      SYS: [
        ["A05", "The point-of-sale system cannot easily display store-level SKU trends."],
        ["A06", "Store inventory dashboards are updated with a significant reporting delay."],
      ],
      GOV: [
        ["A07", "Central merchandising approval overrides most store-level assortment recommendations."],
        ["A08", "No manager is specifically accountable for reviewing local assortment suitability."],
      ],
      DAT: [
        ["A09", "Store performance is reviewed mainly through overall sales rather than product-level results."],
        ["A10", "Customer preferences are not segmented by store location in management reports."],
      ],
      EXT: [
        ["A11", "A new competitor has increased promotional activity in selected locations."],
        ["A12", "Local seasonal demand differs from the national sales pattern."],
      ],
    },
    displayOrder: ["A03","A11","A01","A07","A05","A09","A02","A12","A04","A08","A06","A10"],
    rootCauseOptions: [
      { id: "A", text: "Inconsistent sales coaching across stores." },
      { id: "B", text: "No structured local demand review before assortments are finalised." },
      { id: "C", text: "Delayed inventory dashboard updates." },
      { id: "D", text: "Increased competitor promotional activity." },
    ],
    rootCauseAnswer: "B",
    evidenceOptions: [
      { id: "A", text: "Sales staff turnover has increased in three stores." },
      { id: "B", text: "Most underperforming stores lack products that rank highly in their local sales and customer-demand data." },
      { id: "C", text: "Competitor discounts have increased nationally." },
      { id: "D", text: "Inventory dashboard updates are delayed by one day." },
    ],
    evidenceAnswer: "B",
  }),

  B: makeScenario({
    id: "B",
    title: "The Cost Spiral",
    centralProblem: "Rising inventory and warehouse operating costs.",
    evidenceBrief: [
      "Inventory carrying costs have increased over the last two quarters.",
      "Several products remain overstocked while other products experience stockouts.",
      "Many reorder levels have remained unchanged despite shifts in demand.",
      "Warehouse handling accuracy has remained relatively stable.",
    ],
    categories: {
      PPL: [
        ["B01", "Warehouse employees receive limited training on efficient stock placement."],
        ["B02", "Peak-period overtime contributes to fatigue among warehouse teams."],
      ],
      PRC: [
        ["B03", "Reorder points are based on historical averages and are not regularly adjusted for demand changes."],
        ["B04", "Products undergo duplicate handling between receiving and picking."],
      ],
      SYS: [
        ["B05", "The warehouse system does not automatically incorporate updated supplier delivery estimates."],
        ["B06", "Handheld scanners occasionally fail to record inventory movements."],
      ],
      GOV: [
        ["B07", "Procurement and warehouse teams operate with separate cost and performance targets."],
        ["B08", "No manager is accountable for reviewing and clearing ageing inventory."],
      ],
      DAT: [
        ["B09", "Inventory ageing reports are not regularly reviewed by category managers."],
        ["B10", "Carrying-cost reports are available only after monthly financial closing."],
      ],
      EXT: [
        ["B11", "Supplier lead times fluctuate significantly."],
        ["B12", "Seasonal demand spikes create temporary pressure on inventory availability."],
      ],
    },
    displayOrder: ["B03","B11","B01","B07","B05","B09","B02","B12","B04","B08","B06","B10"],
    rootCauseOptions: [
      { id: "A", text: "Duplicate handling between warehouse activities." },
      { id: "B", text: "Fluctuating supplier lead times." },
      { id: "C", text: "Reorder points that are not updated to reflect changing demand." },
      { id: "D", text: "Separate performance targets for procurement and warehouse teams." },
    ],
    rootCauseAnswer: "C",
    evidenceOptions: [
      { id: "A", text: "A large proportion of products continue using reorder levels established over a year ago, despite substantial changes in their demand patterns." },
      { id: "B", text: "Warehouse overtime has increased during promotional periods." },
      { id: "C", text: "Supplier delivery times vary across product categories." },
      { id: "D", text: "Warehouse employees report difficulties with stock placement." },
    ],
    evidenceAnswer: "A",
  }),

  C: makeScenario({
    id: "C",
    title: "The Customer Exodus",
    centralProblem: "Declining repeat purchases due to service failures.",
    evidenceBrief: [
      "Customer complaints have increased, particularly around delayed deliveries and incorrect orders.",
      "A significant proportion of complaints are transferred between teams.",
      "Resolution times frequently exceed service targets.",
      "Customers who contact support repeatedly show lower repeat-purchase rates.",
    ],
    categories: {
      PPL: [
        ["C01", "Service agents have limited training in handling complex complaints."],
        ["C02", "Delivery partner staff receive inconsistent instructions for special handling."],
      ],
      PRC: [
        ["C03", "Complaint triage does not prioritise customers who have contacted support repeatedly."],
        ["C04", "Fulfilment and customer service teams use separate escalation procedures."],
      ],
      SYS: [
        ["C05", "The ticketing platform does not consistently preserve previous complaint updates."],
        ["C06", "Customer service tools do not automatically display current delivery status."],
      ],
      GOV: [
        ["C07", "No single employee or team owns a complaint from initial logging through final resolution."],
        ["C08", "Service targets are not consistently assigned to the teams responsible for resolving complaints."],
      ],
      DAT: [
        ["C09", "Repeat-contact reasons are not systematically analysed."],
        ["C10", "Zone-level delivery-delay data is not regularly shared with customer service managers."],
      ],
      EXT: [
        ["C11", "Delivery partner capacity becomes insufficient during peak periods."],
        ["C12", "Severe weather occasionally disrupts delivery routes."],
      ],
    },
    displayOrder: ["C07","C01","C10","C04","C06","C11","C02","C09","C03","C12","C05","C08"],
    rootCauseOptions: [
      { id: "A", text: "Limited training among customer service agents." },
      { id: "B", text: "No clear end-to-end ownership of customer complaints." },
      { id: "C", text: "Seasonal delivery partner capacity shortages." },
      { id: "D", text: "Incomplete delivery-status information." },
    ],
    rootCauseAnswer: "B",
    evidenceOptions: [
      { id: "A", text: "Delivery delays are concentrated in a small number of zones." },
      { id: "B", text: "Customer complaints increase during promotional periods." },
      { id: "C", text: "A substantial share of complaints are reassigned multiple times, with no named owner responsible for closure." },
      { id: "D", text: "Customers frequently request refunds and replacements." },
    ],
    evidenceAnswer: "C",
  }),

  D: makeScenario({
    id: "D",
    title: "The People Breakdown",
    centralProblem: "High employee attrition during the first 12 months.",
    evidenceBrief: [
      "A majority of employee exits occur during the first six months.",
      "New employees report inconsistent induction experiences across stores.",
      "Several stores do not conduct structured follow-up discussions after joining.",
      "Employees who receive regular onboarding support tend to remain longer.",
    ],
    categories: {
      PPL: [
        ["D01", "New employees receive inconsistent access to experienced peer buddies."],
        ["D02", "Store supervisors have limited skills in coaching new employees."],
      ],
      PRC: [
        ["D03", "No standard 30-, 60- and 90-day onboarding follow-up process exists."],
        ["D04", "Employee schedules are often published with very little notice."],
      ],
      SYS: [
        ["D05", "The HR system does not flag incomplete mandatory training."],
        ["D06", "The rostering system cannot reliably capture employee availability preferences."],
      ],
      GOV: [
        ["D07", "No manager is specifically accountable for monitoring first-year retention."],
        ["D08", "Promotion criteria differ considerably between store locations."],
      ],
      DAT: [
        ["D09", "Exit interviews are not systematically analysed by employee tenure."],
        ["D10", "Onboarding completion is not consistently monitored at store level."],
      ],
      EXT: [
        ["D11", "Competitors have increased wages for selected retail positions."],
        ["D12", "Local labour-market shortages make recruitment and replacement difficult."],
      ],
    },
    displayOrder: ["D03","D11","D01","D07","D05","D09","D02","D12","D04","D08","D06","D10"],
    rootCauseOptions: [
      { id: "A", text: "Limited supervisor coaching skills." },
      { id: "B", text: "Inconsistent peer buddy availability." },
      { id: "C", text: "Absence of structured onboarding follow-ups during the first 90 days." },
      { id: "D", text: "Increasing competitor wages." },
    ],
    rootCauseAnswer: "C",
    evidenceOptions: [
      { id: "A", text: "Most employees who leave do so within six months, and stores without scheduled onboarding follow-ups report higher early attrition." },
      { id: "B", text: "Competitors have increased wages for retail employees." },
      { id: "C", text: "Some employees have difficulty accessing the rostering system." },
      { id: "D", text: "Employee promotion criteria vary between stores." },
    ],
    evidenceAnswer: "A",
  }),

  E: makeScenario({
    id: "E",
    title: "The Perfect Storm",
    centralProblem: "Increasing order fulfilment failures across the business.",
    evidenceBrief: [
      "Incorrect and incomplete orders have increased across multiple locations.",
      "Failures are particularly frequent during handovers between warehouse and dispatch teams.",
      "Orders with unresolved exceptions remain unassigned for extended periods.",
      "Individual teams meet their local throughput targets, but overall order accuracy remains poor.",
    ],
    categories: {
      PPL: [
        ["E01", "Warehouse employees receive inconsistent training on order exception codes."],
        ["E02", "Dispatch teams are understaffed during peak order volumes."],
      ],
      PRC: [
        ["E03", "Order exceptions are manually re-entered when transferred between teams."],
        ["E04", "No standard escalation procedure exists for short-picked orders."],
      ],
      SYS: [
        ["E05", "Order management and warehouse systems update at different intervals."],
        ["E06", "Handheld scanning devices occasionally fail in selected distribution centres."],
      ],
      GOV: [
        ["E07", "No end-to-end owner is accountable for an order from release through dispatch."],
        ["E08", "Warehouse and dispatch teams are measured on local throughput rather than complete-order accuracy."],
      ],
      DAT: [
        ["E09", "Inventory availability dashboards are refreshed only periodically."],
        ["E10", "Order exception reasons are not recorded consistently across locations."],
      ],
      EXT: [
        ["E11", "Delivery partner capacity varies significantly by geographic zone."],
        ["E12", "Supplier inbound delays occasionally affect product availability."],
      ],
    },
    displayOrder: ["E07","E01","E10","E04","E06","E11","E02","E09","E03","E12","E05","E08"],
    rootCauseOptions: [
      { id: "A", text: "Insufficient dispatch staffing during peak periods." },
      { id: "B", text: "No end-to-end ownership of the order fulfilment process." },
      { id: "C", text: "Inconsistent scanning device performance." },
      { id: "D", text: "Supplier inbound delays." },
    ],
    rootCauseAnswer: "B",
    evidenceOptions: [
      { id: "A", text: "Several distribution centres experience scanning-device failures." },
      { id: "B", text: "Delivery partner capacity varies between geographic zones." },
      { id: "C", text: "Orders remain unassigned for extended periods during team handovers, even though individual teams meet their throughput targets." },
      { id: "D", text: "Supplier delays affect selected product categories." },
    ],
    evidenceAnswer: "C",
  }),
};

export const getFishboneScenario = scenarioId =>
  fishboneScenarios[scenarioId] || fishboneScenarios.A;
