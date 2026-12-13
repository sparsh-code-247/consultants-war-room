
import { useGame } from "../../../context/GameContext";
import { getActiveScenarioId } from "../../../utils/scenario/getActiveScenario";
import {
  READINESS_STATUSES,
  READINESS_DIMENSIONS,
  getChangeReadinessCase,
} from "./changeReadinessConfig";
import "./ChangeReadinessActivity.css";

export default function ChangeReadinessActivity({
  answers = {},
  isLocked = false,
  onSaveAnswers,
  stage = "practical",
}) {
  const { gameState } = useGame();
  const scenarioId = getActiveScenarioId(gameState);
  const scenario = getChangeReadinessCase(scenarioId);

  const validDimensionIds = READINESS_DIMENSIONS.map(
    (dimension) => dimension.id
  );
  const validStatusIds = READINESS_STATUSES.map(
    (status) => status.id
  );

  const classifications = answers.classifications || {};

  const priorityGaps = Array.isArray(answers.priorityGaps)
    ? [...new Set(
        answers.priorityGaps.filter((id) =>
          validDimensionIds.includes(id)
        )
      )].slice(0, 2)
    : [];

  const interventions = answers.interventions || {};

  if (!scenario) {
    return (
      <section className="change-readiness-activity">
        <p className="cr-empty">
          No scenario is currently available.
        </p>
      </section>
    );
  }

  const classifiedCount = READINESS_DIMENSIONS.filter(
    (dimension) =>
      validStatusIds.includes(classifications[dimension.id])
  ).length;

  const interventionCount = priorityGaps.filter((gapId) => {
    const selectedId = interventions[gapId];

    return scenario.interventionOptions.some(
      (option) => option.id === selectedId
    );
  }).length;

  const updateClassification = (dimensionId, value) => {
    if (isLocked || !onSaveAnswers) return;
    if (!validDimensionIds.includes(dimensionId)) return;
    if (value && !validStatusIds.includes(value)) return;

    onSaveAnswers({
      classifications: {
        ...classifications,
        [dimensionId]: value,
      },
    });
  };

  const togglePriorityGap = (dimensionId) => {
    if (isLocked || !onSaveAnswers) return;
    if (!validDimensionIds.includes(dimensionId)) return;

    let nextGaps;

    if (priorityGaps.includes(dimensionId)) {
      nextGaps = priorityGaps.filter(
        (id) => id !== dimensionId
      );
    } else {
      if (priorityGaps.length >= 2) return;
      nextGaps = [...priorityGaps, dimensionId];
    }

    const nextInterventions = { ...interventions };
    delete nextInterventions[dimensionId];

    onSaveAnswers({
      priorityGaps: nextGaps,
      interventions: nextInterventions,
    });
  };

  const updateIntervention = (gapId, optionId) => {
    if (isLocked || !onSaveAnswers) return;
    if (!priorityGaps.includes(gapId)) return;

    const isValidOption = scenario.interventionOptions.some(
      (option) => option.id === optionId
    );

    if (optionId && !isValidOption) return;

    onSaveAnswers({
      interventions: {
        ...interventions,
        [gapId]: optionId,
      },
    });
  };

  return (
    <section className="change-readiness-activity">
      <header className="cr-header">
        <div>
          <span className="cr-eyebrow">CONSULTING TOOLKIT</span>
          <h2>Assess organisational readiness</h2>
          <p>
            Evaluate the organisation's ability to implement change,
            identify its most important gaps and select suitable
            interventions.
          </p>
        </div>

        <span className="cr-case-label">{scenario.title}</span>
      </header>

      {stage === "practical" ? (
        <>
          <section className="cr-stage">
            <div className="cr-stage-heading">
              <span className="cr-stage-number">01</span>
              <div>
                <h3>Classify readiness indicators</h3>
                <p>
                  Assess each indicator based on the available case evidence.
                  Decide whether the organisation is ready, has a readiness
                  gap, or requires further assessment in each dimension.
                </p>
              </div>
            </div>

            <div className="cr-indicator-list">
              {READINESS_DIMENSIONS.map((dimension) => {
                const indicator = scenario.indicators.find(
                  (item) => item.dimension === dimension.id
                );

                return (
                  <article
                    className="cr-indicator"
                    key={dimension.id}
                  >
                    <div className="cr-indicator-content">
                      <span className="cr-dimension-label">
                        {dimension.label}
                      </span>
                      <p>
                        {indicator?.evidence ||
                          "No evidence available for this dimension."}
                      </p>
                    </div>

                    <label className="cr-select-field">
                      <span>Assessment</span>
                      <select
                        value={
                          validStatusIds.includes(
                            classifications[dimension.id]
                          )
                            ? classifications[dimension.id]
                            : ""
                        }
                        disabled={isLocked}
                        onChange={(event) =>
                          updateClassification(
                            dimension.id,
                            event.target.value
                          )
                        }
                      >
                        <option value="">Select assessment</option>
                        {READINESS_STATUSES.map((status) => (
                          <option
                            key={status.id}
                            value={status.id}
                          >
                            {status.label}
                          </option>
                        ))}
                      </select>
                    </label>
                  </article>
                );
              })}
            </div>
          </section>

          <footer className="cr-progress">
            <span>{classifiedCount} / 6 indicators assessed</span>
            <span>Practical activity</span>
            <span>6 marks available</span>
          </footer>
        </>
      ) : (
        <>
          <section className="cr-stage">
            <div className="cr-stage-heading">
              <span className="cr-stage-number">02</span>
              <div>
                <h3>Identify the priority gaps</h3>
                <p>
                  Select exactly two dimensions that require the most
                  urgent management attention based on the case evidence.
                </p>
              </div>
            </div>

            <div className="cr-gap-grid">
              {READINESS_DIMENSIONS.map((dimension) => {
                const selected = priorityGaps.includes(
                  dimension.id
                );

                return (
                  <label
                    className={`cr-gap-option ${
                      selected ? "is-selected" : ""
                    }`}
                    key={dimension.id}
                  >
                    <input
                      type="checkbox"
                      checked={selected}
                      disabled={
                        isLocked ||
                        (!selected && priorityGaps.length >= 2)
                      }
                      onChange={() =>
                        togglePriorityGap(dimension.id)
                      }
                    />
                    <span>{dimension.label}</span>
                  </label>
                );
              })}
            </div>

            <p className="cr-selection-count">
              {priorityGaps.length} of 2 priority gaps selected
            </p>
          </section>

          <section className="cr-stage">
            <div className="cr-stage-heading">
              <span className="cr-stage-number">03</span>
              <div>
                <h3>Choose the interventions</h3>
                <p>
                  Select one intervention for each priority gap. Match
                  the intervention to the specific readiness dimension
                  you have selected.
                </p>
              </div>
            </div>

            {priorityGaps.length === 0 ? (
              <p className="cr-guidance">
                Select your two priority gaps above to choose interventions.
              </p>
            ) : (
              <div className="cr-intervention-list">
                {priorityGaps.map((gapId) => {
                  const dimension = READINESS_DIMENSIONS.find(
                    (item) => item.id === gapId
                  );

                  const selectedOption = scenario.interventionOptions.find(
                    (option) => option.id === interventions[gapId]
                  );

                  return (
                    <label
                      className="cr-intervention"
                      key={gapId}
                    >
                      <span>{dimension?.label}</span>

                      <select
                        value={selectedOption?.id || ""}
                        disabled={isLocked}
                        onChange={(event) =>
                          updateIntervention(
                            gapId,
                            event.target.value
                          )
                        }
                      >
                        <option value="">
                          Select an intervention
                        </option>

                        {scenario.interventionOptions.map((option) => (
                          <option
                            key={option.id}
                            value={option.id}
                          >
                            {option.label}
                          </option>
                        ))}
                      </select>
                    </label>
                  );
                })}
              </div>
            )}
          </section>

          <footer className="cr-progress">
            <span>
              {priorityGaps.length} / 2 priority gaps
            </span>
            <span>
              {interventionCount} / 2 interventions selected
            </span>
            <span>Questions & analysis · 10 marks available</span>
          </footer>
        </>
      )}
    </section>
  );
}
  