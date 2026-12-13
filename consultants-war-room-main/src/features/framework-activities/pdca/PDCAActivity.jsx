
import { useGame } from "../../../context/GameContext";
import { getActiveScenarioId } from "../../../utils/scenario/getActiveScenario";
import { getPdcaCase } from "./pdcaConfig";
import "./PDCAActivity.css";

const ORDER_OPTIONS = Array.from({ length: 8 }, (_, index) => ({
  value: String(index + 1),
  label: `Step ${index + 1}`,
}));

export default function PDCAActivity({
  frameworkId = "pdca",
  answers = {},
  isLocked = false,
  onSaveAnswers,
  stage = "practical",
}) {
  const { gameState } = useGame();

  const scenarioId = getActiveScenarioId(gameState);
  const scenario = getPdcaCase(scenarioId);

  const classifications = answers.classifications || {};
  const sequence = Array.isArray(answers.sequence)
    ? answers.sequence
    : [];
  const decision = answers.decision || "";

  if (!scenario) {
    return (
      <section className="pdca-activity">
        <p className="pdca-empty">
          The active scenario could not be loaded. Please return to the
          framework workspace.
        </p>
      </section>
    );
  }

  const validCardIds = new Set(scenario.cards.map((card) => card.id));

  const classifiedCount = scenario.cards.filter(
    (card) =>
      scenario.phases.some(
        (phase) => phase.id === classifications[card.id]
      )
  ).length;

  const validSequence = sequence.filter(
    (id) => validCardIds.has(id)
  );

  const uniqueSequence = new Set(validSequence);

  const sequenceCount = uniqueSequence.size;
  const sequenceComplete =
    sequence.length === scenario.cards.length &&
    validSequence.length === scenario.cards.length &&
    uniqueSequence.size === scenario.cards.length;

  const classificationComplete =
    classifiedCount === scenario.cards.length;

  const practicalComplete =
    classificationComplete && sequenceComplete;

  const decisionComplete = scenario.decisionOptions.some(
    (option) => option.id === decision
  );

  const selectedSequence = new Set(validSequence);

  const saveClassification = (cardId, phase) => {
    if (isLocked || !onSaveAnswers) return;

    onSaveAnswers({
      classifications: {
        ...classifications,
        [cardId]: phase,
      },
    });
  };

  const saveSequence = (position, cardId) => {
    if (isLocked || !onSaveAnswers) return;

    const nextSequence = [...sequence];

    if (
      cardId &&
      nextSequence.some(
        (selectedCard, index) =>
          selectedCard === cardId && index !== position
      )
    ) {
      return;
    }

    nextSequence[position] = cardId || "";

    onSaveAnswers({
      sequence: nextSequence,
    });
  };

  const saveDecision = (optionId) => {
    if (isLocked || !onSaveAnswers) return;

    onSaveAnswers({
      decision: optionId,
    });
  };

  return (
    <section
      className="pdca-activity"
      data-framework-id={frameworkId}
    >
      <header className="pdca-header">
        <div>
          <span className="pdca-eyebrow">
            Framework application
          </span>

          <h2>PDCA Cycle</h2>

          <p>
            Apply the Plan–Do–Check–Act cycle to the assigned business
            situation.
          </p>
        </div>

        <span className="pdca-mark-label">18 MARKS</span>
      </header>

      {stage === "practical" ? (
        <>
          <section className="pdca-panel">
            <div className="pdca-section-heading">
              <div>
                <span className="pdca-step">
                  01 · Classification
                </span>

                <h3>Identify the PDCA phase</h3>

                <p>
                  Assign each activity to the phase where it belongs.
                  Use the phase descriptions as a reference.
                </p>
              </div>

              <span className="pdca-progress-label">
                {classifiedCount}/{scenario.cards.length} classified
              </span>
            </div>

            <div className="pdca-phase-guide">
              {scenario.phases.map((phase) => (
                <div className="pdca-phase-card" key={phase.id}>
                  <strong>{phase.label}</strong>
                  <span>{phase.description}</span>
                </div>
              ))}
            </div>

            <div className="pdca-card-list">
              {scenario.cards.map((card, index) => (
                <div
                  className="pdca-classification-row"
                  key={card.id}
                >
                  <span className="pdca-item-number">
                    {index + 1}
                  </span>

                  <p>{card.text}</p>

                  <select
                    aria-label={`PDCA phase for activity ${index + 1}`}
                    value={classifications[card.id] || ""}
                    disabled={isLocked}
                    onChange={(event) =>
                      saveClassification(card.id, event.target.value)
                    }
                  >
                    <option value="">Select phase</option>

                    {scenario.phases.map((phase) => (
                      <option key={phase.id} value={phase.id}>
                        {phase.label}
                      </option>
                    ))}
                  </select>
                </div>
              ))}
            </div>

            <p className="pdca-note">
              {classificationComplete
                ? "All eight activities have been classified."
                : `${scenario.cards.length - classifiedCount} activities still need classification.`}
            </p>
          </section>

          <section className="pdca-panel">
            <div className="pdca-section-heading">
              <div>
                <span className="pdca-step">
                  02 · Process sequence
                </span>

                <h3>Arrange the improvement cycle</h3>

                <p>
                  Place the activities in the order they should occur,
                  starting with the first step and ending with the final
                  improvement action.
                </p>
              </div>

              <span className="pdca-progress-label">
                {sequenceCount}/{scenario.cards.length} arranged
              </span>
            </div>

            <div className="pdca-sequence-list">
              {ORDER_OPTIONS.map((option, index) => (
                <div className="pdca-sequence-row" key={option.value}>
                  <span className="pdca-sequence-number">
                    {option.value}
                  </span>

                  <label
                    htmlFor={`${frameworkId}-sequence-${option.value}`}
                  >
                    {option.label}
                  </label>

                  <select
                    id={`${frameworkId}-sequence-${option.value}`}
                    value={sequence[index] || ""}
                    disabled={isLocked}
                    onChange={(event) =>
                      saveSequence(index, event.target.value)
                    }
                  >
                    <option value="">Choose an activity</option>

                    {scenario.cards.map((card) => (
                      <option
                        key={card.id}
                        value={card.id}
                        disabled={
                          selectedSequence.has(card.id) &&
                          sequence[index] !== card.id
                        }
                      >
                        {card.text}
                      </option>
                    ))}
                  </select>
                </div>
              ))}
            </div>

            <p className="pdca-note">
              {sequenceComplete
                ? "All eight activities have been arranged without repetition."
                : "Arrange all eight activities. Each activity can be used only once."}
            </p>

            <p className="pdca-note">
              {practicalComplete
                ? "The practical activity is complete. Your responses are saved automatically."
                : "Complete both classification and sequencing before submitting this stage."}
            </p>
          </section>
        </>
      ) : (
        <section className="pdca-panel">
          <div className="pdca-section-heading">
            <div>
              <span className="pdca-step">
                03 · Questions & analysis
              </span>

              <h3>Evaluate the pilot outcome</h3>

              <p>{scenario.decisionPrompt}</p>
            </div>
          </div>

          <div className="pdca-result-card">
            <div>
              <span>Actual reduction</span>

              <strong>
                {scenario.pilotResult.actualReduction}
                {scenario.pilotResult.unit || "%"}
              </strong>
            </div>

            <div>
              <span>Target reduction</span>

              <strong>
                {scenario.pilotResult.targetReduction}
                {scenario.pilotResult.unit || "%"}
              </strong>
            </div>
          </div>

          {scenario.pilotResult.metric && (
            <p>
              <strong>Performance measure:</strong>{" "}
              {scenario.pilotResult.metric}
            </p>
          )}

          {scenario.pilotResult.sourceNote && (
            <p>{scenario.pilotResult.sourceNote}</p>
          )}

          <div className="pdca-decision-options">
            {scenario.decisionOptions.map((option) => (
              <label
                className={`pdca-decision-option ${
                  decision === option.id ? "selected" : ""
                }`}
                key={option.id}
              >
                <input
                  type="radio"
                  name={`${frameworkId}-decision`}
                  value={option.id}
                  checked={decision === option.id}
                  disabled={isLocked}
                  onChange={() => saveDecision(option.id)}
                />

                <span className="pdca-option-letter">
                  {option.id}
                </span>

                <span>{option.text}</span>
              </label>
            ))}
          </div>

          <p className="pdca-note">
            {decisionComplete
              ? "A management decision has been selected. Your response is saved automatically."
              : "Select the most appropriate management response to complete this stage."}
          </p>
        </section>
      )}
    </section>
  );
}
