
import { useGame } from "../../context/GameContext";
import PageLayout from "../../components/layout/PageLayout";
import PrimaryButton from "../../components/common/PrimaryButton";
import StatusBadge from "../../components/common/StatusBadge";
import { frameworkRegistry } from "../../data/frameworkRegistry";
import { useTimer } from "../../hooks/useTimer";
import "./FrameworkSelection.css";

function FrameworkSelection() {
  const { gameState, dispatch } = useGame();

  const selectedFrameworks = gameState.frameworks.selected || [];
  const selectionLimit = 3;

  const timerData = useTimer("frameworkSelection", 60);

  const isSubmitted = (
    gameState.navigation.submittedScreens || []
  ).includes("frameworkSelection");

  const isTimeUp =
    timerData.isExpired ||
    gameState.timer?.timeUpBlock === "frameworkSelection";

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

    if (selectedFrameworks.length >= selectionLimit) return;

    dispatch({
      type: "SELECT_FRAMEWORKS",
      payload: [...selectedFrameworks, frameworkId],
    });
  }

  function continueManually() {
    if (
      selectedFrameworks.length < 2 ||
      selectedFrameworks.length > 3 ||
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

  const nextScreen =
    selectedFrameworks.length >= 2
      ? "frameworkActivities"
      : "finalDiagnosis";

  dispatch({
    type: "SET_SCREEN",
    payload: nextScreen,
  });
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
              Select the frameworks your team believes will help investigate
              the evidence and build a strong diagnosis.
            </p>
          </div>

          <aside className="framework-selection-summary">
            <span>YOUR SELECTION</span>

            <strong>
              {selectedFrameworks.length}
              <small> / 3</small>
            </strong>

            <p>
              {selectedFrameworks.length < 2
                ? "Choose at least two frameworks."
                : selectedFrameworks.length === 2
                  ? "You can select one more framework."
                  : "Your selection is complete."}
            </p>

            <div className="framework-selection-progress">
              <span
                style={{
                  width: `${(selectedFrameworks.length / 3) * 100}%`,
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

            <h2>Select 2–3 frameworks</h2>

            <p>
              Consider relevance to the client's situation and how the
              frameworks can complement one another.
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
              {selectedFrameworks.length < 2
                ? " You selected fewer than two frameworks. You will proceed directly to Final Diagnosis."
                : " Your saved selection will be used for the Activities."}
            </span>

            <div style={{ marginTop: "16px" }}>
              <PrimaryButton onClick={continueAfterTimeout}>
                Continue
              </PrimaryButton>
            </div>
          </div>
        )}

        <section className="framework-selection-grid">
          {frameworkRegistry.map((framework, index) => {
            const isSelected = selectedFrameworks.includes(
              framework.id
            );

            const isLimitReached =
              selectedFrameworks.length >= selectionLimit;

            return (
              <button
                type="button"
                key={framework.id}
                className={`framework-choice-card ${
                  isSelected ? "selected" : ""
                }`}
                onClick={() => toggleFramework(framework.id)}
                aria-pressed={isSelected}
                disabled={
                  isSubmitted ||
                  isTimeUp ||
                  (!isSelected && isLimitReached)
                }
              >
                <div className="framework-choice-top">
                  <span className="framework-choice-number">
                    {String(index + 1).padStart(2, "0")}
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
        </section>

        <footer className="framework-selection-footer">
          <div>
            <strong>
              {selectedFrameworks.length === 0
                ? "Your toolkit is waiting."
                : `${selectedFrameworks.length} framework${
                    selectedFrameworks.length === 1 ? "" : "s"
                  } selected`}
            </strong>

            <p>
              {isSubmitted || isTimeUp
                ? "Your selection can no longer be changed."
                : "Your choices are saved as you make them. You can change them until you continue."}
            </p>
          </div>

          {!isTimeUp && (
            <PrimaryButton
              onClick={continueManually}
              disabled={
                selectedFrameworks.length < 2 ||
                isSubmitted ||
                timerData.isExpired
              }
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
