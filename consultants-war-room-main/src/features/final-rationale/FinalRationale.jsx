
import { useState } from "react";
import { useGame } from "../../context/GameContext";
import PageLayout from "../../components/layout/PageLayout";
import PrimaryButton from "../../components/common/PrimaryButton";
import { frameworkRegistry } from "../../data/frameworkRegistry";
import { scoreEntireGame } from "../../utils/scoring/scoringEngine";
import "./FinalRationale.css";

const BUDGET_PRIORITIES = [
  {
    id: "customerRetention",
    label: "Customer experience and retention",
  },
  {
    id: "deliveryNetwork",
    label: "Delivery network and operational reliability",
  },
  {
    id: "aiInventory",
    label: "AI inventory and technology capabilities",
  },
  {
    id: "employeeTraining",
    label: "Employee capability and change adoption",
  },
];

const NO_FRAMEWORK_SELECTED = "noFrameworkSelected";

function FinalRationale() {
  const { gameState, dispatch } = useGame();

  const savedAnswers = gameState.finalRationale?.answers || {};
  const selectedFrameworks = gameState.frameworks?.selected || [];

  const selectedFrameworkDetails = selectedFrameworks
    .map((id) =>
      frameworkRegistry.find((framework) => framework.id === id)
    )
    .filter(Boolean);

  const isLocked = (
    gameState.navigation.submittedScreens || []
  ).includes("finalRationale");

  const [leadFramework, setLeadFramework] = useState(
  savedAnswers.leadFramework ||
    (selectedFrameworkDetails.length === 0
      ? NO_FRAMEWORK_SELECTED
      : "")
);
  const [budgetPriority, setBudgetPriority] = useState(
    savedAnswers.budgetPriority || ""
  );
  const [recommendation, setRecommendation] = useState(
    savedAnswers.recommendation || ""
  );

  function saveAnswers(nextAnswers) {
    dispatch({
      type: "SAVE_FINAL_RATIONALE",
      payload: nextAnswers,
    });
  }

  function handleFrameworkChange(value) {
    if (isLocked) return;

    setLeadFramework(value);
    saveAnswers({
      leadFramework: value,
      budgetPriority,
      recommendation,
    });
  }

  function handleBudgetChange(value) {
    if (isLocked) return;

    setBudgetPriority(value);
    saveAnswers({
      leadFramework,
      budgetPriority: value,
      recommendation,
    });
  }

  function handleRecommendationChange(value) {
    if (isLocked) return;

    setRecommendation(value);
    saveAnswers({
      leadFramework,
      budgetPriority,
      recommendation: value,
    });
  }

  function handleSubmit() {
    if (
      isLocked ||
      !leadFramework ||
      !budgetPriority ||
      recommendation.trim().length < 30
    ) {
      return;
    }

    const finalAnswers = {
      leadFramework,
      budgetPriority,
      recommendation: recommendation.trim(),
    };

    // Include the latest answers directly because reducer updates
    // are not reflected in gameState until the next render.
    const finalGameState = {
      ...gameState,
      finalRationale: {
        ...gameState.finalRationale,
        answers: finalAnswers,
      },
    };

    const results = scoreEntireGame(finalGameState);

    dispatch({
  type: "SAVE_FINAL_RATIONALE",
  payload: finalAnswers,
});

dispatch({
  type: "SUBMIT_SCREEN",
  payload: "finalRationale",
});

dispatch({
  type: "SAVE_RESULTS",
  payload: results,
});

dispatch({
  type: "SET_SCREEN",
  payload: "results",
});
  }

  return (
    <PageLayout className="final-rationale-page">
      <main className="final-rationale-container">
        <header className="final-rationale-header">
          <div>
            <span className="final-rationale-eyebrow">
              FINAL MISSION · BOARDROOM RECOMMENDATION
            </span>
            <h1>Your recommendation to RetailMax</h1>
            <p>
              Bring your analysis together. Present the direction
              your team believes RetailMax should take forward.
            </p>
          </div>

          <div className="final-rationale-marks">
            <strong>15</strong>
            <span>MARKS</span>
          </div>
        </header>

        <section className="final-rationale-section">
          <div className="final-section-heading">
            <span>01</span>
            <div>
              <h2>Choose your lead framework</h2>
              <p>
                Which of the frameworks used by your team provides
                the strongest basis for your final recommendation?
              </p>
            </div>
            <strong>5 marks</strong>
          </div>
          
{selectedFrameworkDetails.length > 0 ? (
          <div className="final-framework-options">
            {selectedFrameworkDetails.map((framework) => (
              <button
                key={framework.id}
                type="button"
                className={`final-choice ${
                  leadFramework === framework.id ? "is-selected" : ""
                }`}
                onClick={() => handleFrameworkChange(framework.id)}
                disabled={isLocked}
                aria-pressed={leadFramework === framework.id}
              >
                <span>{framework.name}</span>
                <span className="final-choice-indicator">
                  {leadFramework === framework.id ? "Selected" : "Select"}
                </span>
              </button>
            ))}
          </div>
          ) : (
  <p className="final-no-framework">
    No frameworks were selected during Mission 02.
    Your final recommendation can still be submitted,
    but no framework-selection marks will be awarded.
  </p>
)}
        </section>

        <section className="final-rationale-section">
          <div className="final-section-heading">
            <span>02</span>
            <div>
              <h2>Set your investment priority</h2>
              <p>
                Which area should receive the strongest strategic
                priority in RetailMax's next phase?
              </p>
            </div>
            <strong>5 marks</strong>
          </div>

          <div className="final-budget-options">
            {BUDGET_PRIORITIES.map((priority) => (
              <button
                key={priority.id}
                type="button"
                className={`final-choice ${
                  budgetPriority === priority.id ? "is-selected" : ""
                }`}
                onClick={() => handleBudgetChange(priority.id)}
                disabled={isLocked}
                aria-pressed={budgetPriority === priority.id}
              >
                <span>{priority.label}</span>
                <span className="final-choice-indicator">
                  {budgetPriority === priority.id ? "Selected" : "Select"}
                </span>
              </button>
            ))}
          </div>
        </section>

        <section className="final-rationale-section">
          <div className="final-section-heading">
            <span>03</span>
            <div>
              <h2>Present your final recommendation</h2>
              <p>
                What should RetailMax do next, and why? Refer to
                the key business evidence, expected impact and
                implementation considerations.
              </p>
            </div>
            <strong>5 marks</strong>
          </div>

          <textarea
            value={recommendation}
            onChange={(event) =>
              handleRecommendationChange(event.target.value)
            }
            placeholder="Our recommendation is to... This addresses the key business issue because... RetailMax should implement it by..."
            maxLength={1000}
            rows={5}
            disabled={isLocked}
          />

          <span className="final-character-count">
            {recommendation.length}/1000 characters · Minimum 30 characters
          </span>
        </section>

        <footer className="final-rationale-footer">
          <span>Your recommendation will be locked after submission.</span>

          <PrimaryButton
            onClick={handleSubmit}
            disabled={
              isLocked ||
              !leadFramework ||
              !budgetPriority ||
              recommendation.trim().length < 30
            }
          >
            Submit final recommendation
          </PrimaryButton>
        </footer>
      </main>
    </PageLayout>
  );
}

export default FinalRationale;
