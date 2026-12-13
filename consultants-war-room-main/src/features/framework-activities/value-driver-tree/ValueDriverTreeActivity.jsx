
import { useGame } from "../../../context/GameContext";
import { getActiveScenarioId } from "../../../utils/scenario/getActiveScenario";
import {
  VALUE_TREE_STAGES,
  getValueTreeCase,
} from "./valueDriverTreeConfig";
import "./ValueDriverTreeActivity.css";

function ValueDriverTreeActivity({
  frameworkId = "valueDriverTree",
  answers = {},
  isLocked = false,
  onSaveAnswers,
  stage = "practical",
}) {
  const { gameState } = useGame();
  const scenarioId = getActiveScenarioId(gameState);
  const scenario = getValueTreeCase(scenarioId);

  const placements = answers.placements || {};
  const relationships = answers.relationships || {};
  const priorityDriverId = answers.priorityDriverId || "";
  const impactOptionId = answers.impactOptionId || "";

  if (!scenario) {
    return (
      <div className="act-value-tree-root" data-framework={frameworkId}>
        <p>Value Driver Tree content is not available for this scenario.</p>
      </div>
    );
  }

  const updatePlacement = (driverId, stageId) => {
    if (isLocked) return;
    onSaveAnswers?.({
      placements: { ...placements, [driverId]: stageId },
    });
  };

  const updateRelationship = (questionId, optionId) => {
    if (isLocked) return;
    onSaveAnswers?.({
      relationships: { ...relationships, [questionId]: optionId },
    });
  };

  const updatePriority = (driverId) => {
    if (isLocked) return;
    onSaveAnswers?.({ priorityDriverId: driverId });
  };

  const updateImpact = (optionId) => {
    if (isLocked) return;
    onSaveAnswers?.({ impactOptionId: optionId });
  };

  const placedCount = scenario.drivers.filter(
    (driver) =>
      VALUE_TREE_STAGES.some(
        (treeStage) => placements[driver.id] === treeStage.id
      )
  ).length;

  const relationshipCount = scenario.relationships.filter(
    (question) =>
      question.options.some(
        (option) => relationships[question.id] === option.id
      )
  ).length;

  const hasPriority = scenario.priorityOptions.some(
    (option) => option.id === priorityDriverId
  );

  const hasImpact = scenario.impactOptions.some(
    (option) => option.id === impactOptionId
  );

  const isPracticalStage = stage === "practical";
  const practicalComplete = placedCount === scenario.drivers.length;
  const questionsComplete =
    relationshipCount === scenario.relationships.length &&
    hasPriority &&
    hasImpact;

  const questionProgress =
    relationshipCount + Number(hasPriority) + Number(hasImpact);

  return (
    <div className="act-value-tree-root" data-framework={frameworkId}>
      <header className="act-value-tree-header">
        <div>
          <small>PROFITABILITY ANALYSIS</small>
          <h1>Value Driver Tree</h1>
          <p>
            Break down RetailMax's operating profit, connect the
            operational drivers to the business, and identify the
            issue that deserves immediate investigation.
          </p>
        </div>
        <span>16 MARKS</span>
      </header>

      <section className="act-value-tree-brief">
        <div>
          <small>YOUR CLIENT CHALLENGE</small>
          <h2>{scenario.title}</h2>
          <p>
            RetailMax's operating profit is influenced by revenue
            performance, cost efficiency and operational reliability.
            Use the evidence provided in each driver card to build
            the tree and identify the most important area to investigate.
          </p>
        </div>

        <div className="act-value-tree-outcome">
          <span>BUSINESS OUTCOME</span>
          <strong>{scenario.centralOutcome}</strong>
          <small>Revenue performance and operating costs</small>
        </div>
      </section>

      {isPracticalStage ? (
        <section className="act-value-tree-panel">
          <div className="act-value-tree-section-heading">
            <div>
              <small>PART 01 · BUILD THE TREE</small>
              <h2>Connect the operational drivers</h2>
              <p>
                The three main drivers are already established. Assign
                each evidence card to the area it most directly influences.
              </p>
            </div>
            <strong>{placedCount}/6 assigned</strong>
          </div>

          <div className="act-value-tree-structure">
            <div className="act-value-tree-root-node">
              <span>BUSINESS OUTCOME</span>
              <strong>{scenario.centralOutcome}</strong>
            </div>

            <div className="act-value-tree-stage-grid">
              {VALUE_TREE_STAGES.map((treeStage) => (
                <div className="act-value-tree-stage" key={treeStage.id}>
                  <div className="act-value-tree-stage-heading">
                    <span>VALUE DRIVER</span>
                    <h3>{treeStage.label}</h3>
                    <p>{treeStage.description}</p>
                  </div>

                  <div className="act-value-tree-stage-content">
                    {scenario.drivers
                      .filter(
                        (driver) =>
                          placements[driver.id] === treeStage.id
                      )
                      .map((driver) => (
                        <div
                          className="act-value-tree-placed-driver"
                          key={driver.id}
                        >
                          {driver.label}
                        </div>
                      ))}

                    {!scenario.drivers.some(
                      (driver) => placements[driver.id] === treeStage.id
                    ) && (
                      <p className="act-value-tree-empty">
                        Drivers assigned here will appear in this area.
                      </p>
                    )}
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="act-value-tree-driver-bank">
            <div className="act-value-tree-bank-heading">
              <div>
                <h3>Operational evidence cards</h3>
                <p>Choose the value driver each card belongs under.</p>
              </div>
              <span>{placedCount} of 6 placed</span>
            </div>

            <div className="act-value-tree-driver-card-grid">
              {scenario.drivers.map((driver) => (
                <article
                  className="act-value-tree-driver-card"
                  key={driver.id}
                >
                  <div>
                    <span>OPERATIONAL DRIVER</span>
                    <h4>{driver.label}</h4>
                    <p>{driver.evidence}</p>
                  </div>

                  <label>
                    <span>Connect to</span>
                    <select
                      value={placements[driver.id] || ""}
                      disabled={isLocked}
                      onChange={(event) =>
                        updatePlacement(driver.id, event.target.value)
                      }
                    >
                      <option value="">Select value driver</option>
                      {VALUE_TREE_STAGES.map((treeStage) => (
                        <option key={treeStage.id} value={treeStage.id}>
                          {treeStage.label}
                        </option>
                      ))}
                    </select>
                  </label>
                </article>
              ))}
            </div>
          </div>

          <footer className="act-value-tree-footer">
            <div>
              <strong>Practical activity progress</strong>
              <span>{placedCount} of 6 drivers assigned</span>
            </div>
            <div className="act-value-tree-progress">
              <div style={{ width: `${(placedCount / 6) * 100}%` }} />
            </div>
          </footer>

          {practicalComplete && (
            <p className="act-value-tree-completion" role="status">
              All six drivers have been assigned. You can proceed to
              the questions and analysis stage.
            </p>
          )}
        </section>
      ) : (
        <>
          <section className="act-value-tree-panel">
            <div className="act-value-tree-section-heading">
              <div>
                <small>PART 02 · UNDERSTAND THE CONNECTIONS</small>
                <h2>Trace the cause-and-effect relationships</h2>
                <p>
                  Consider how one operational driver can influence
                  another and eventually affect business performance.
                </p>
              </div>
              <strong>{relationshipCount}/2 answered</strong>
            </div>

            <div className="act-value-tree-question-list">
              {scenario.relationships.map((question, index) => (
                <fieldset
                  className="act-value-tree-question"
                  key={question.id}
                  disabled={isLocked}
                >
                  <legend>
                    <span>QUESTION 0{index + 1}</span>
                    {question.question}
                  </legend>

                  <div className="act-value-tree-options">
                    {question.options.map((option) => (
                      <label
                        className={
                          relationships[question.id] === option.id
                            ? "act-value-tree-option act-value-tree-option--selected"
                            : "act-value-tree-option"
                        }
                        key={option.id}
                      >
                        <input
                          type="radio"
                          name={question.id}
                          value={option.id}
                          checked={relationships[question.id] === option.id}
                          onChange={() =>
                            updateRelationship(question.id, option.id)
                          }
                        />
                        <span>{option.label}</span>
                      </label>
                    ))}
                  </div>
                </fieldset>
              ))}
            </div>
          </section>

          <section className="act-value-tree-panel">
            <div className="act-value-tree-section-heading">
              <div>
                <small>PART 03 · PRIORITISE</small>
                <h2>Identify the critical value driver</h2>
                <p>
                  Select the single driver you would investigate first
                  based on the scenario evidence.
                </p>
              </div>
            </div>

            <div className="act-value-tree-priority-grid">
              {scenario.priorityOptions.map((option) => (
                <label
                  className={
                    priorityDriverId === option.id
                      ? "act-value-tree-priority act-value-tree-priority--selected"
                      : "act-value-tree-priority"
                  }
                  key={option.id}
                >
                  <input
                    type="radio"
                    name="priorityDriver"
                    value={option.id}
                    checked={priorityDriverId === option.id}
                    disabled={isLocked}
                    onChange={() => updatePriority(option.id)}
                  />
                  <span>{option.label}</span>
                </label>
              ))}
            </div>
          </section>

          <section className="act-value-tree-panel">
            <div className="act-value-tree-section-heading">
              <div>
                <small>PART 04 · BUSINESS IMPLICATION</small>
                <h2>Connect the driver to the wider business</h2>
                <p>
                  Select the interpretation that best explains what may
                  happen if the priority driver is not addressed.
                </p>
              </div>
            </div>

            <div className="act-value-tree-impact-question">
              <h3>{scenario.impactQuestion}</h3>

              <div className="act-value-tree-options">
                {scenario.impactOptions.map((option) => (
                  <label
                    className={
                      impactOptionId === option.id
                        ? "act-value-tree-option act-value-tree-option--selected"
                        : "act-value-tree-option"
                    }
                    key={option.id}
                  >
                    <input
                      type="radio"
                      name="impactOption"
                      value={option.id}
                      checked={impactOptionId === option.id}
                      disabled={isLocked}
                      onChange={() => updateImpact(option.id)}
                    />
                    <span>{option.label}</span>
                  </label>
                ))}
              </div>
            </div>
          </section>

          <footer className="act-value-tree-footer">
            <div>
              <strong>Questions & analysis progress</strong>
              <span>{questionProgress} of 4 responses completed</span>
            </div>
            <div className="act-value-tree-progress">
              <div style={{ width: `${(questionProgress / 4) * 100}%` }} />
            </div>
          </footer>

          {questionsComplete && (
            <p className="act-value-tree-completion" role="status">
              All questions and analysis responses are complete. You can
              proceed to submit this stage.
            </p>
          )}
        </>
      )}
    </div>
  );
}

export default ValueDriverTreeActivity;
