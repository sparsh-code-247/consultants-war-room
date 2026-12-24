
import { useMemo } from "react";
import { useGame } from "../../../context/GameContext";
import { getActiveScenarioId } from "../../../utils/scenario/getActiveScenario";
import { getMeceScenario } from "../../../data/frameworks/mece";
import {
  MECE_OPTIONS,
  getMeceCase,
} from "./meceConfig";
import "./MECEActivity.css";

const shuffle = (items) => {
  const shuffled = [...items];

  for (let i = shuffled.length - 1; i > 0; i -= 1) {
    const j = Math.floor(Math.random() * (i + 1));
    [shuffled[i], shuffled[j]] = [shuffled[j], shuffled[i]];
  }

  return shuffled;
};

export default function MECEActivity({
  frameworkId = "mece",
  answers = {},
  isLocked = false,
  stage = "practical",
  onSaveAnswers,
}) {
  const { gameState } = useGame();
  const scenarioId = getActiveScenarioId(gameState);
  const currentCase = getMeceCase(scenarioId);
  const referenceScenario = getMeceScenario(scenarioId);
  const issueReference = referenceScenario?.universe || [];
  const classification = answers.classification || {};
  const repairChallenge = answers.repairChallenge || "";
  const explanation = answers.explanation || "";

  const shuffledCards = useMemo(
    () => currentCase ? shuffle(currentCase.cards) : [],
    [currentCase]
  );

  if (!currentCase) {
    return (
      <main className="mece-activity" data-framework={frameworkId}>
        <p>The MECE activity could not load the selected scenario.</p>
      </main>
    );
  }

  const validCardIds = currentCase.cards.map(([id]) => id);

  const validClassificationCount = validCardIds.filter(
    (id) =>
      MECE_OPTIONS.some(([option]) => option === classification[id])
  ).length;

  const hasValidRepair = currentCase.repair.options.some(
    (_, index) =>
      String.fromCharCode(65 + index) === repairChallenge
  );

  const hasExplanation = Boolean(explanation.trim());

  const practicalComplete =
    validClassificationCount === currentCase.cards.length;

  const questionsAnswered =
    Number(hasValidRepair) + Number(hasExplanation);

  const questionsComplete =
    hasValidRepair && hasExplanation;

  const updateClassification = (cardId, value) => {
    if (isLocked) return;

    onSaveAnswers?.({
      classification: {
        ...classification,
        [cardId]: value,
      },
    });
  };

  const updateRepairChallenge = (value) => {
    if (isLocked) return;
    onSaveAnswers?.({ repairChallenge: value });
  };

  const updateExplanation = (value) => {
    if (isLocked) return;
    onSaveAnswers?.({ explanation: value });
  };

  return (
    <main className="mece-activity" data-framework={frameworkId}>
      <header className="mece-head">
        <div>
          <small>MISSION 2 · PROBLEM STRUCTURING</small>
          <h1>MECE Classification</h1>
          <p>
            {stage === "practical"
              ? `Classify each pair of groups for the ${currentCase.name} case. Check whether the groups overlap and whether they cover every issue.`
              : `Complete the follow-up questions based on your MECE analysis of the ${currentCase.name} case.`}
          </p>
        </div>

        <b>18 MARKS</b>
      </header>

      {stage === "practical" ? (
        <>
          <div className="mece-defs">
            <div>
              <b>ME</b>
              <span>
                <strong>Mutually Exclusive</strong>
                <small>No issue appears in both groups.</small>
              </span>
            </div>

            <div>
              <b>CE</b>
              <span>
                <strong>Collectively Exhaustive</strong>
                <small>Every issue in the case is covered.</small>
              </span>
            </div>
            <section className="mece-issue-reference">
  <div className="mece-issue-reference-heading">
    <div>
      <h2>Understand the six business issues</h2>
      <p>
        Review the six underlying issues in the case before
        classifying the proposed groups.
      </p>
    </div>
    <span>CASE REFERENCE · 6 ISSUES</span>
  </div>

  <div className="mece-issue-reference-grid">
    {issueReference.map((item) => (
      <article
        key={item.id}
        className="mece-issue-reference-card"
      >
        <strong>{item.id}</strong>
        <p>{item.issue}</p>
      </article>
    ))}
  </div>
</section>
          </div>

          <section className="mece-section">
            <div>
              <h2>1. Classify the groups</h2>
              <span>
                {validClassificationCount}/{currentCase.cards.length} answered
              </span>
            </div>

            <div className="mece-grid">
              {shuffledCards.map(([id, groupX, groupY]) => (
                <article className="mece-card" key={id}>
                  <header>
                    <b>{id}</b>
                    <small>CLASSIFICATION</small>
                  </header>

                  <div className="mece-pair">
                    <div>
                      <small>GROUP X</small>
                      <b>{groupX.join(", ")}</b>
                    </div>

                    <div>
                      <small>GROUP Y</small>
                      <b>{groupY.join(", ")}</b>
                    </div>
                  </div>

                  <label htmlFor={`mece-${id}`}>
                    Choose classification
                  </label>

                  <select
                    id={`mece-${id}`}
                    disabled={isLocked}
                    value={classification[id] || ""}
                    onChange={(event) =>
                      updateClassification(id, event.target.value)
                    }
                  >
                    <option value="">Select answer</option>

                    {MECE_OPTIONS.map(([value, label]) => (
                      <option key={value} value={value}>
                        {label}
                      </option>
                    ))}
                  </select>
                </article>
              ))}
            </div>

<section className="mece-issue-reference">
  <div className="mece-issue-reference-heading">
    <div>
      <h2>Understand the six business issues</h2>
      <p>
        Review the six issues in the case before classifying
        the proposed groups. Use these descriptions as your
        reference throughout the activity.
      </p>
    </div>

    <span>CASE REFERENCE · 6 ISSUES</span>
  </div>

  <div className="mece-issue-reference-grid">
    {issueReference.map((item) => (
      <article key={item.id} className="mece-issue-reference-card">
        <strong>{item.id}</strong>
        <p>{item.issue}</p>
      </article>
    ))}
  </div>
</section>

            <div className="mece-footer">
              <span>
                {validClassificationCount} of 12 classifications completed
              </span>
            </div>

            {practicalComplete && (
              <p className="mece-good" role="status">
                All 12 group pairs have been classified. You can proceed
                to the follow-up questions.
              </p>
            )}
          </section>
        </>
      ) : (
        <>
          <section className="mece-panel">
            <h2>1. Repair the structure</h2>
            <p>{currentCase.repair.prompt}</p>

            {currentCase.repair.options.map((option, index) => {
              const value = String.fromCharCode(65 + index);

              return (
                <label
                  className={`mece-option ${
                    repairChallenge === value ? "chosen" : ""
                  }`}
                  key={value}
                >
                  <input
                    type="radio"
                    name="mece-repair"
                    value={value}
                    checked={repairChallenge === value}
                    disabled={isLocked}
                    onChange={() => updateRepairChallenge(value)}
                  />

                  <b>{value}</b>
                  <span>{option}</span>
                </label>
              );
            })}

            {hasValidRepair && (
              <p className="mece-good">
                Repair challenge response recorded.
              </p>
            )}
          </section>

          <section className="mece-panel">
            <h2>2. Consultant explanation</h2>

            <p>
              Why is it important for the consulting team to structure
              the issues in the {currentCase.name} case using MECE before
              moving into detailed analysis?
            </p>

            <textarea
              rows={4}
              maxLength={250}
              disabled={isLocked}
              value={explanation}
              onChange={(event) =>
                updateExplanation(event.target.value)
              }
              placeholder="Explain ME and CE, and why they matter for the case."
            />

            <small className="mece-muted">
              Explain both principles and connect them to the case.
              {` ${explanation.length}/250 characters.`}
            </small>

            {hasExplanation && (
              <p className="mece-good">
                Your explanation has been recorded.
              </p>
            )}
          </section>

          <div className="mece-footer">
            <span>
              {questionsAnswered}/2 follow-up responses completed
            </span>
            {isLocked && <span>Responses locked</span>}
          </div>

          {questionsComplete && (
            <p className="mece-good" role="status">
              Both follow-up responses are complete. You can proceed
              to submit this stage.
            </p>
          )}
        </>
      )}
    </main>
  );
}
