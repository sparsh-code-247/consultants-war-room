
import { useCallback, useEffect, useState } from "react";
import { useGame } from "../../context/GameContext";
import PageLayout from "../../components/layout/PageLayout";
import PrimaryButton from "../../components/common/PrimaryButton";
import { useTimer } from "../../hooks/useTimer";
import "./Ethics.css";

const OPTIONS = [
  {
    id: "A",
    text: "Accept the bonus and report the transformation as successful, since the project has already made substantial progress.",
  },
  {
    id: "B",
    text: "Decline the offer and report only verified findings, clearly distinguishing achieved results from outcomes that are still unconfirmed.",
  },
  {
    id: "C",
    text: "Leave the unverified results out of the report and focus only on the improvements that can already be demonstrated.",
  },
  {
    id: "D",
    text: "Adjust the performance indicators to reflect the intended outcomes, provided the management team believes those outcomes are achievable.",
  },
];

function Ethics() {
  const { gameState, dispatch } = useGame();

  const savedAnswers =
    gameState.challenges?.ethicalDilemma?.answers || {};

  const isLocked = (
    gameState.navigation.submittedScreens || []
  ).includes("ethics");

  const [decision, setDecision] = useState(
    savedAnswers.decision || ""
  );

  const [justification, setJustification] = useState(
    savedAnswers.justification || ""
  );

  const [showTimeUp, setShowTimeUp] = useState(false);

  const {
    formattedTime,
    isWarning,
    isExpired,
  } = useTimer("ethics", 60);

  function saveAnswers(nextDecision, nextJustification) {
    dispatch({
      type: "SAVE_ETHICS",
      payload: {
        decision: nextDecision,
        justification: nextJustification,
      },
    });
  }

  function handleDecisionChange(optionId) {
    if (isLocked) return;

    setDecision(optionId);
    saveAnswers(optionId, justification);
  }

  function handleJustificationChange(value) {
    if (isLocked) return;

    setJustification(value);
    saveAnswers(decision, value);
  }

  const handleSubmit = useCallback(() => {
    if (isLocked) return;

    dispatch({
      type: "SAVE_ETHICS",
      payload: {
        decision,
        justification,
      },
    });

    dispatch({
      type: "SUBMIT_SCREEN",
      payload: "ethics",
    });

    dispatch({
      type: "SET_SCREEN",
      payload: "surpriseEvent",
    });
  }, [isLocked, decision, justification, dispatch]);

  useEffect(() => {
  if (isExpired && !isLocked) {
    setShowTimeUp(true);
  }
}, [isExpired, isLocked]);

  return (
    <PageLayout className="ethics-page">
      <main className="ethics-container">
        {showTimeUp && (
  <div className="ethics-timeup-overlay" role="dialog" aria-modal="true">
    <div className="ethics-timeup-card">
      <span className="ethics-eyebrow">TIME EXPIRED</span>
      <h2>Your time is up</h2>
      <p>
        Your current responses have been saved. Continue to the
        next challenge to complete Mission 3.
      </p>
      <PrimaryButton onClick={handleSubmit}>
        Continue to Surprise Event
      </PrimaryButton>
    </div>
  </div>
)}
        <header className="ethics-header">
          <div>
            <span className="ethics-eyebrow">
              MISSION 3 · ETHICS CHALLENGE
            </span>
            <h1>The decision behind the numbers</h1>
            <p>
              Your team has been asked to present RetailMax's
              transformation results to senior leadership.
              However, the results have not yet been verified.
            </p>
          </div>

          <div className={`ethics-timer ${isWarning ? "is-warning" : ""}`}>
            <span>TIME REMAINING</span>
            <strong>{formattedTime}</strong>
          </div>
        </header>

        <section className="ethics-scenario">
          <span className="ethics-section-label">
            THE SITUATION
          </span>

          <p>
            Just before the presentation, the CEO privately offers
            your team a bonus if you report the transformation as
            successful. The available results are incomplete and
            have not been independently verified.
          </p>

          <p>
            You must decide how to respond and explain the
            professional principle behind your decision.
          </p>
        </section>

        <section className="ethics-decision">
          <h2>What should your team do?</h2>

          <div className="ethics-options">
            {OPTIONS.map((option) => {
              const selected = decision === option.id;

              return (
                <button
                  key={option.id}
                  type="button"
                  className={`ethics-option ${selected ? "is-selected" : ""}`}
                  onClick={() => handleDecisionChange(option.id)}
                  disabled={isLocked || showTimeUp}
                  aria-pressed={selected}
                >
                  <span className="ethics-option-letter">
                    {option.id}
                  </span>
                  <span>{option.text}</span>
                </button>
              );
            })}
          </div>
        </section>

        <section className="ethics-justification">
          <label htmlFor="ethics-justification">
            Explain the professional principle behind your decision
          </label>

          <textarea
            id="ethics-justification"
            value={justification}
            onChange={(event) =>
              handleJustificationChange(event.target.value)
            }
            placeholder="Briefly explain why this is the appropriate professional response..."
            maxLength={500}
            rows={3}
            disabled={isLocked || showTimeUp}
          />

          <span className="ethics-character-count">
            {justification.length}/500 characters
          </span>
        </section>

        <footer className="ethics-footer">
          <span>Decision and justification are saved automatically.</span>

          <PrimaryButton
            onClick={handleSubmit}
            disabled={isLocked || !decision || !justification.trim()}
          >
            Submit response
          </PrimaryButton>
        </footer>
      </main>
    </PageLayout>
  );
}

export default Ethics;
