
import { useGame } from "../../context/GameContext";
import PageLayout from "../../components/layout/PageLayout";
import PrimaryButton from "../../components/common/PrimaryButton";
import StatusBadge from "../../components/common/StatusBadge";
import {
  frameworkRegistry,
  frameworkStages,
  isValidFrameworkSelection,
} from "../../data/frameworkRegistry";
import { useTimer } from "../../hooks/useTimer";
import "./FrameworkSelection.css";

function FrameworkSelection() {
  const { gameState, dispatch } = useGame();

  const selectedFrameworks = gameState.frameworks.selected || [];

  const timerData = useTimer("frameworkSelection", 60);

  const isSubmitted = (
    gameState.navigation.submittedScreens || []
  ).includes("frameworkSelection");

  const isTimeUp =
    timerData.isExpired ||
    gameState.timer?.timeUpBlock === "frameworkSelection";

  const isSelectionComplete =
    isValidFrameworkSelection(selectedFrameworks);

  function toggleFramework(frameworkId) {
    if (isSubmitted || isTimeUp) return;

    const isSelected = selectedFrameworks.includes(frameworkId);

    if (isSelected) {
      dispatch({
        type: "SELECT_FRAMEWORKS",
        payload: selectedFrameworks.filter(
          (id) => id !== frameworkId
        ),
      });
      return;
    }

    const framework = frameworkRegistry.find(
      (item) => item.id === frameworkId
    );

    if (!framework) return;

    const alreadySelectedInStage = selectedFrameworks.some(
      (id) =>
        frameworkRegistry.find((item) => item.id === id)?.stageId ===
        framework.stageId
    );

    if (alreadySelectedInStage) return;

    dispatch({
      type: "SELECT_FRAMEWORKS",
      payload: [...selectedFrameworks, frameworkId],
    });
  }

  function continueManually() {
    if (
      !isSelectionComplete ||
      isSubmitted ||
      isTimeUp
    ) {
      return;
    }

    dispatch({
      type: "SUBMIT_SCREEN",
      payload: "frameworkSelection",
    });

    dispatch({
      type: "SET_SCREEN",
      payload: "frameworkActivities",
    });
  }

  function continueAfterTimeout() {
    if (!isTimeUp || isSubmitted) return;

    dispatch({
      type: "SUBMIT_SCREEN",
      payload: "frameworkSelection",
    });

    dispatch({
      type: "SET_SCREEN",
      payload: isSelectionComplete
        ? "frameworkActivities"
        : "finalDiagnosis",
    });
  }

  function getStageSelection(stageId) {
    return selectedFrameworks.some(
      (id) =>
        frameworkRegistry.find((item) => item.id === id)?.stageId ===
        stageId
    );
  }

  return (
    <PageLayout className="framework-selection-page">
      <main className="framework-selection-container">
        <header className="framework-selection-hero">
          <div>
            <StatusBadge status="info">
              MISSION 02 · FRAMEWORK SELECTION
            </StatusBadge>

            <h1>
              Choose your
              <br />
              <em>consulting toolkit.</em>
            </h1>

            <p>
              RetailMax has several interconnected business challenges.
              Select one framework from each stage to structure the
              problem, diagnose its causes and develop an implementation
              approach.
            </p>
          </div>

          <aside className="framework-selection-summary">
            <span>YOUR SELECTION</span>

            <strong>
              {selectedFrameworks.length}
              <small> / 3</small>
            </strong>

            <p>
              {isSelectionComplete
                ? "All three stages are covered."
                : `${frameworkStages.filter(
                    (stage) => getStageSelection(stage.id)
                  ).length} of 3 stages completed.`}
            </p>

            <div className="framework-selection-progress">
              <span
                style={{
                  width: `${
                    (frameworkStages.filter((stage) =>
                      getStageSelection(stage.id)
                    ).length /
                      3) *
                    100
                  }%`,
                }}
              />
            </div>
          </aside>
        </header>

        <section className="framework-selection-instructions">
          <div>
            <span className="framework-eyebrow">
              MAKE YOUR DECISION
            </span>

            <h2>Select one framework from each stage</h2>

            <p>
              Choose the framework that best fits each stage of the
              consulting process. You must select exactly three
              frameworks in total.
            </p>
          </div>

          <div
            className={`framework-selection-time ${
              timerData.isWarning && !isTimeUp ? "warning" : ""
            }`}
          >
            <strong>{timerData.formattedTime}</strong>
            <span>Selection time remaining</span>
          </div>
        </section>

        {!isTimeUp && timerData.isWarning && (
          <div className="fs-timer-warning">
            <strong>Time is running out!</strong>
            <span>
              You have 30 seconds or less to finalise your selection.
            </span>
          </div>
        )}

        {isTimeUp && (
          <div className="fs-timer-expired">
            <strong>Time's Up!</strong>
            <span>
              Your framework selection has been locked.
              {isSelectionComplete
                ? " All three stages are covered. You will proceed to the Framework Activities."
                : " Your selection is incomplete. You will skip the Framework Activities and proceed directly to Final Diagnosis. Framework application marks will not be awarded."}
            </span>

            <div style={{ marginTop: "16px" }}>
              <PrimaryButton onClick={continueAfterTimeout}>
                Continue
              </PrimaryButton>
            </div>
          </div>
        )}

        {frameworkStages.map((stage) => {
          const stageFrameworks = frameworkRegistry.filter(
            (framework) => framework.stageId === stage.id
          );

          const stageHasSelection = getStageSelection(stage.id);

          return (
            <section
              className="framework-selection-stage"
              key={stage.id}
            >
              <div className="framework-selection-stage-heading">
                <div>
                  <span className="framework-eyebrow">
                    STAGE {stage.order}
                  </span>

                  <h2>{stage.title}</h2>
                  <p>{stage.description}</p>
                </div>

                <span
                  className={`framework-stage-status ${
                    stageHasSelection ? "complete" : ""
                  }`}
                >
                  {stageHasSelection ? "Selected" : "Choose one"}
                </span>
              </div>

              <div className="framework-selection-grid">
                {stageFrameworks.map((framework) => {
                  const isSelected = selectedFrameworks.includes(
                    framework.id
                  );

                  const stageAlreadySelected =
                    stageHasSelection && !isSelected;

                  return (
                    <button
                      type="button"
                      key={framework.id}
                      className={`framework-choice-card ${
                        isSelected ? "selected" : ""
                      }`}
                      onClick={() =>
                        toggleFramework(framework.id)
                      }
                      aria-pressed={isSelected}
                      disabled={
                        isSubmitted ||
                        isTimeUp ||
                        stageAlreadySelected
                      }
                    >
                      <div className="framework-choice-top">
                        <span className="framework-choice-number">
                          {String(
                            frameworkRegistry.findIndex(
                              (item) => item.id === framework.id
                            ) + 1
                          ).padStart(2, "0")}
                        </span>

                        <span className="framework-choice-indicator">
                          {isSelected ? "Selected" : "Select"}
                        </span>
                      </div>

                      <h3>{framework.name}</h3>

                      <span className="framework-choice-fullname">
                        {framework.fullName}
                      </span>

                      <p>{framework.description}</p>
                    </button>
                  );
                })}
              </div>
            </section>
          );
        })}

        <footer className="framework-selection-footer">
          <div>
            <strong>
              {isSelectionComplete
                ? "Your consulting toolkit is complete."
                : "Complete all three stages."}
            </strong>

            <p>
              {isSubmitted || isTimeUp
                ? "Your selection can no longer be changed."
                : "You can change your choice within a stage until you continue."}
            </p>
          </div>

          {!isTimeUp && (
            <PrimaryButton
              onClick={continueManually}
              disabled={!isSelectionComplete || isSubmitted}
            >
              Continue to Activities
            </PrimaryButton>
          )}
        </footer>
      </main>
    </PageLayout>
  );
}

export default FrameworkSelection;
