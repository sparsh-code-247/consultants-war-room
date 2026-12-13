export const MECE_OPTIONS = [
  ["ME_ONLY","Mutually Exclusive only"],["CE_ONLY","Collectively Exhaustive only"],
  ["BOTH","Both ME and CE"],["NEITHER","Neither ME nor CE"]
];
const make = (prefix, rows) => rows.map((r,i)=>[`${prefix}-${String(i+1).padStart(2,"0")}`,r[0],r[1],r[2]]);
const rows = {
A:[
[["A1","A2"],["A3","A4"],"ME_ONLY"],[["A1","A3"],["A2","A5"],"ME_ONLY"],[["A2","A4"],["A5","A6"],"ME_ONLY"],
[["A1","A2","A3"],["A3","A4","A5","A6"],"CE_ONLY"],[["A1","A4","A5"],["A2","A3","A4","A6"],"CE_ONLY"],[["A2","A3","A5"],["A1","A2","A4","A6"],"CE_ONLY"],
[["A1","A2","A3"],["A4","A5","A6"],"BOTH"],[["A1","A4"],["A2","A3","A5","A6"],"BOTH"],[["A2","A5","A6"],["A1","A3","A4"],"BOTH"],
[["A1","A2","A3"],["A3","A4","A5"],"NEITHER"],[["A1","A4","A5"],["A2","A4","A6"],"NEITHER"],[["A2","A3","A6"],["A1","A3","A5"],"NEITHER"]],
B:[
[["B1","B2"],["B3","B4"],"ME_ONLY"],[["B1","B3"],["B2","B5"],"ME_ONLY"],[["B2","B4"],["B5","B6"],"ME_ONLY"],
[["B1","B2","B3"],["B3","B4","B5","B6"],"CE_ONLY"],[["B1","B4","B5"],["B2","B3","B4","B6"],"CE_ONLY"],[["B2","B3","B5"],["B1","B2","B4","B6"],"CE_ONLY"],
[["B1","B2","B3"],["B4","B5","B6"],"BOTH"],[["B1","B4"],["B2","B3","B5","B6"],"BOTH"],[["B2","B5","B6"],["B1","B3","B4"],"BOTH"],
[["B1","B2","B3"],["B3","B4","B5"],"NEITHER"],[["B1","B4","B5"],["B2","B4","B6"],"NEITHER"],[["B2","B3","B6"],["B1","B3","B5"],"NEITHER"]],
C:[
[["C1","C2"],["C3","C4"],"ME_ONLY"],[["C1","C3"],["C2","C5"],"ME_ONLY"],[["C2","C4"],["C5","C6"],"ME_ONLY"],
[["C1","C2","C3"],["C3","C4","C5","C6"],"CE_ONLY"],[["C1","C4","C5"],["C2","C3","C4","C6"],"CE_ONLY"],[["C2","C3","C5"],["C1","C2","C4","C6"],"CE_ONLY"],
[["C1","C2","C3"],["C4","C5","C6"],"BOTH"],[["C1","C4"],["C2","C3","C5","C6"],"BOTH"],[["C2","C5","C6"],["C1","C3","C4"],"BOTH"],
[["C1","C2","C3"],["C3","C4","C5"],"NEITHER"],[["C1","C4","C5"],["C2","C4","C6"],"NEITHER"],[["C2","C3","C6"],["C1","C3","C5"],"NEITHER"]],
D:[
[["D1","D2"],["D3","D4"],"ME_ONLY"],[["D1","D3"],["D2","D5"],"ME_ONLY"],[["D2","D4"],["D5","D6"],"ME_ONLY"],
[["D1","D2","D3"],["D3","D4","D5","D6"],"CE_ONLY"],[["D1","D4","D5"],["D2","D3","D4","D6"],"CE_ONLY"],[["D2","D3","D5"],["D1","D2","D4","D6"],"CE_ONLY"],
[["D1","D2","D3"],["D4","D5","D6"],"BOTH"],[["D1","D4"],["D2","D3","D5","D6"],"BOTH"],[["D2","D5","D6"],["D1","D3","D4"],"BOTH"],
[["D1","D2","D3"],["D3","D4","D5"],"NEITHER"],[["D1","D4","D5"],["D2","D4","D6"],"NEITHER"],[["D2","D3","D6"],["D1","D3","D5"],"NEITHER"]],
E:[
[["E1","E2"],["E3","E4"],"ME_ONLY"],[["E1","E3"],["E2","E5"],"ME_ONLY"],[["E2","E4"],["E5","E6"],"ME_ONLY"],
[["E1","E2","E3"],["E3","E4","E5","E6"],"CE_ONLY"],[["E1","E4","E5"],["E2","E3","E4","E6"],"CE_ONLY"],[["E2","E3","E5"],["E1","E2","E4","E6"],"CE_ONLY"],
[["E1","E2","E3"],["E4","E5","E6"],"BOTH"],[["E1","E4"],["E2","E3","E5","E6"],"BOTH"],[["E2","E5","E6"],["E1","E3","E4"],"BOTH"],
[["E1","E2","E3"],["E3","E4","E5"],"NEITHER"],[["E1","E4","E5"],["E2","E4","E6"],"NEITHER"],[["E2","E3","E6"],["E1","E3","E5"],"NEITHER"]]
};
const repairs = {
A:["A proposed store-performance structure excludes online conversion and assigns local assortment issues to two overlapping categories. Which correction restores MECE coverage?",[
"Leave the categories unchanged and add store expansion as a new issue.",
"Remove local assortment from one overlapping category and add online conversion to the digital-performance category.",
"Combine online conversion and local assortment into one category.",
"Remove online conversion because it is not a store-level issue."],"B"],
B:["A proposed operations structure places emergency purchasing in both warehouse control and procurement planning, while omitting one inventory-planning issue. Which repair is appropriate?",[
"Retain the duplicate and add a supplier-management category.",
"Remove replenishment planning from the structure.",
"Assign emergency purchasing to one group only and add the omitted inventory-planning issue to the appropriate group.",
"Combine warehouse control and procurement planning into one broad category."],"C"],
C:["A customer-service structure overlaps complaint ownership and resolution, while failing to account for delivery delays. Which correction is appropriate?",[
"Separate complaint ownership from resolution and add delivery delays as a distinct issue.",
"Remove complaint resolution because ownership already covers it.",
"Combine delivery delays and repeat purchases.",
"Keep the overlap and add a general customer-experience category."],"A"],
D:["A people-management structure overlaps scheduling and retention while leaving training completion outside the structure. Which correction is appropriate?",[
"Combine scheduling, retention and training into one broad category.",
"Separate scheduling from retention and include training completion in the relevant capability category.",
"Remove training completion because it is an activity.",
"Keep the overlap and add recruitment as a fifth category."],"B"],
E:["An operational structure duplicates fulfilment accountability and excludes onboarding from its coverage. Which correction is appropriate?",[
"Remove onboarding because it is a workforce matter.",
"Keep fulfilment accountability in both groups and add a separate training category.",
"Assign fulfilment accountability to one category only and include onboarding in the appropriate workforce category.",
"Combine all fulfilment and workforce issues into one category."],"C"]
};
export const MECE_CASES = Object.fromEntries(["A","B","C","D","E"].map(id=>[id,{
 name:({A:"Growth Trap",B:"Cost Spiral",C:"Customer Exodus",D:"People Breakdown",E:"Perfect Storm"})[id],
 issues:Array.from({length:6},(_,i)=>`${id}${i+1}`),
 cards:make(id,rows[id]), repair:{prompt:repairs[id][0],options:repairs[id][1],answer:repairs[id][2]}
}]));
export const MECE_EXPLANATION = "Why is it important for the consulting team to structure RetailMax's issues using MECE before moving into detailed analysis?";
export const MECE_MAX_SCORE = 18;
export function classifyGroups(x,y,universe){
 const overlap=x.some(v=>y.includes(v)), union=new Set([...x,...y]), exhaustive=universe.every(v=>union.has(v));
 return !overlap&&exhaustive?"BOTH":!overlap?"ME_ONLY":exhaustive?"CE_ONLY":"NEITHER";
}



export const activityConfig = {
  id: "mece",
  activityTitle: "MECE Classification",

  intro:
    "Structure RetailMax's business issues using the Mutually Exclusive and Collectively Exhaustive framework.",

  instructions:
    "Classify all 12 group pairs, complete the structure repair challenge, and provide a short explanation of the MECE principles.",

  rawMaxScore: MECE_MAX_SCORE,

  getProgress(answers = {}, scenarioId = "growthTrap", stage) {
    const scenario = getMeceCase(scenarioId);

    if (!scenario) {
      return {
        answered: 0,
        total: stage === "questions" ? 2 : stage === "practical" ? 12 : 14,
        completed: false,
      };
    }

    const classification = answers.classification || {};

    const validClassificationCount = scenario.cards.filter(
      ([cardId]) =>
        MECE_OPTIONS.some(
          ([option]) => classification[cardId] === option
        )
    ).length;

    const hasValidRepair = scenario.repair.options.some(
      (_, index) =>
        String.fromCharCode(65 + index) === answers.repairChallenge
    );

    const hasExplanation = Boolean(
      String(answers.explanation || "").trim()
    );

    const practicalComplete =
      validClassificationCount === scenario.cards.length;

    const questionsAnswered =
      Number(hasValidRepair) + Number(hasExplanation);

    const questionsComplete =
      hasValidRepair && hasExplanation;

    if (stage === "practical") {
      return {
        answered: validClassificationCount,
        total: scenario.cards.length,
        completed: practicalComplete,
      };
    }

    if (stage === "questions") {
      return {
        answered: questionsAnswered,
        total: 2,
        completed: questionsComplete,
      };
    }

    return {
      answered: validClassificationCount + questionsAnswered,
      total: scenario.cards.length + 2,
      completed: practicalComplete && questionsComplete,
    };
  },
};


// Maps the five game scenario IDs to their MECE case keys.
const MECE_SCENARIO_KEYS = {
  growthTrap: "A",
  costSpiral: "B",
  customerExodus: "C",
  peopleBreakdown: "D",
  perfectStorm: "E",
};

export function getMeceScenarioKey(scenarioId = "perfectStorm") {
  const id = String(scenarioId);

  if (MECE_CASES[id]) {
    return id;
  }

  return MECE_SCENARIO_KEYS[id] || null;
}

export function getMeceCase(scenarioId = "perfectStorm") {
  const scenarioKey = getMeceScenarioKey(scenarioId);

  return scenarioKey ? MECE_CASES[scenarioKey] : null;
}

