
import { useGame } from "../../../context/GameContext";
import { getActiveScenarioId } from "../../../utils/scenario/getActiveScenario";
import { getRaciCase } from "./raciConfig";
import "./RACIActivity.css";

export default function RACIActivity({
  frameworkId = "raci",
  answers = {},
  isLocked = false,
  onSaveAnswers,
  stage = "practical",
}) {
  const { gameState } = useGame();

  const scenarioId = getActiveScenarioId(gameState);
  const scenario = getRaciCase(scenarioId);

  const matrix = answers.matrix || {};
  const accountability = answers.accountability || "";
  const explanation = answers.explanation || "";

  if (!scenario) {
    return (
      <section className="raci-activity">
        <p className="raci-empty">
          The active scenario could not be loaded. Please return to the
          framework workspace.
        </p>
      </section>
    );
  }

  const saveMatrixCell = (taskId, roleId, value) => {
    if (isLocked || !onSaveAnswers) return;

    onSaveAnswers({
      matrix: {
        ...matrix,
        [taskId]: {
          ...(matrix[taskId] || {}),
          [roleId]: value,
        },
      },
    });
  };

  const saveAccountability = (optionId) => {
    if (isLocked || !onSaveAnswers) return;

    onSaveAnswers({ accountability: optionId });
  };

  const saveExplanation = (value) => {
    if (isLocked || !onSaveAnswers) return;

    onSaveAnswers({ explanation: value });
  };

  const isValidCode = (value) =>
    scenario.codes.some((code) => code.id === value);

  const assignedCells = scenario.tasks.reduce(
    (total, task) =>
      total +
      scenario.roles.filter((role) =>
        isValidCode(matrix[task.id]?.[role.id])
      ).length,
    0
  );

  const hasAccountability = scenario.accountabilityOptions.some(
    (option) => option.id === accountability
  );

  const hasExplanation = Boolean(String(explanation).trim());

  const practicalComplete =
    assignedCells === scenario.tasks.length * scenario.roles.length;

  const questionsComplete =
    hasAccountability && hasExplanation;

  const currentProgress =
    stage === "practical"
      ? `${assignedCells}/${scenario.tasks.length * scenario.roles.length} assignments`
      : `${Number(hasAccountability) + Number(hasExplanation)}/2 responses`;

  return (
    <section className="raci-activity">
      <header className="raci-header">
        <div>
          <span className="raci-eyebrow">Framework application</span>
          <h2>RACI Matrix</h2>
          <p>
            Clarify ownership and responsibilities across the implementation
            team by assigning a role to each activity.
          </p>
        </div>

        <span className="raci-mark-label">18 MARKS</span>
      </header>

      <section className="raci-panel">
        <div className="raci-context">
          <span className="raci-step">Assigned case</span>
          <h3>{scenario.title}</h3>
          <p>{scenario.context}</p>
        </div>
      </section>

      {stage === "practical" ? (
        <section className="raci-panel">
          <div className="raci-section-heading">
            <div>
              <span className="raci-step">
                01 · Practical activity
              </span>
              <h3>Build the responsibility matrix</h3>
              <p>
                Assign a responsibility to each role for every project
                task. Each task should have one Accountable owner.
              </p>
            </div>

            <span className="raci-progress-label">
              {currentProgress}
            </span>
          </div>

          <div className="raci-legend">
            {scenario.codes.map((code) => (
              <div className="raci-legend-item" key={code.id}>
                <strong>
                  {code.id} – {code.label}
                </strong>
                <span>{code.description}</span>
              </div>
            ))}
          </div>

          <div className="raci-table-wrap">
            <table className="raci-table">
              <thead>
                <tr>
                  <th scope="col">Project task</th>

                  {scenario.roles.map((role) => (
                    <th scope="col" key={role.id}>
                      {role.label}
                    </th>
                  ))}
                </tr>
              </thead>

              <tbody>
                {scenario.tasks.map((task) => (
                  <tr key={task.id}>
                    <th scope="row">{task.label}</th>

                    {scenario.roles.map((role) => (
                      <td key={role.id}>
                        <select
                          aria-label={`${role.label} responsibility for ${task.label}`}
                          value={matrix[task.id]?.[role.id] || ""}
                          disabled={isLocked}
                          onChange={(event) =>
                            saveMatrixCell(
                              task.id,
                              role.id,
                              event.target.value
                            )
                          }
                        >
                          <option value="">—</option>

                          {scenario.codes.map((code) => (
                            <option key={code.id} value={code.id}>
                              {code.id}
                            </option>
                          ))}
                        </select>
                      </td>
                    ))}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          <p className="raci-note">
            Every task should have one clearly identified Accountable
            owner. More than one person may be Responsible where
            appropriate.
          </p>

          {practicalComplete && (
            <p className="raci-note" role="status">
              All matrix assignments are complete. You can proceed to
              the accountability challenge.
            </p>
          )}
        </section>
      ) : (
        <>
          <section className="raci-panel">
            <div className="raci-section-heading">
              <div>
                <span className="raci-step">
                  02 · Accountability challenge
                </span>
                <h3>Test ownership clarity</h3>
                <p>{scenario.accountabilityPrompt}</p>
              </div>

              <span className="raci-progress-label">
                {currentProgress}
              </span>
            </div>

            <div className="raci-options">
              {scenario.accountabilityOptions.map((option) => (
                <label
                  className={`raci-option ${
                    accountability === option.id ? "selected" : ""
                  }`}
                  key={option.id}
                >
                  <input
                    type="radio"
                    name={`${frameworkId}-accountability`}
                    value={option.id}
                    checked={accountability === option.id}
                    disabled={isLocked}
                    onChange={() => saveAccountability(option.id)}
                  />

                  <span className="raci-option-letter">
                    {option.id}
                  </span>

                  <span>{option.text}</span>
                </label>
              ))}
            </div>
          </section>

          <section className="raci-panel">
            <div className="raci-section-heading">
              <div>
                <span className="raci-step">
                  03 · Management explanation
                </span>
                <h3>Explain your approach</h3>
                <p>{scenario.explanationPrompt}</p>
              </div>
            </div>

            <textarea
              className="raci-explanation"
              value={explanation}
              disabled={isLocked}
              onChange={(event) =>
                saveExplanation(event.target.value)
              }
              placeholder="Explain how accountability and responsibility differ, and why clear ownership matters..."
              rows={5}
            />

            {hasExplanation && (
              <p className="raci-note" role="status">
                Your explanation has been saved.
              </p>
            )}

            {questionsComplete && (
              <p className="raci-note" role="status">
                Both questions are complete. You can proceed to submit
                this stage.
              </p>
            )}
          </section>
        </>
      )}
    </section>
  );
}
