
import { useEffect, useState } from "react";
import { useGame } from "../../context/GameContext";
import PageLayout from "../../components/layout/PageLayout";
import PrimaryButton from "../../components/common/PrimaryButton";
import { useTimer } from "../../hooks/useTimer";
import "./SurpriseEvent.css";


const EVENTS = {
  budgetShock: {
    title: "Budget Shock",
    situation:
      "RetailMax's approved transformation budget has suddenly been reduced from ₹5 crore to ₹3 crore. Your team must reconsider its investment priorities without losing sight of the most important business outcomes.",
    question: "How should your team respond?",
    options: [
      {
        id: "A",
        text: "Maintain the existing plan and request additional funding to cover the shortfall.",
      },
      {
        id: "B",
        text: "Protect high-value initiatives and phase or defer lower-impact activities.",
      },
      {
        id: "C",
        text: "Reduce the allocated budget for every initiative by the same proportion.",
      },
      {
        id: "D",
        text: "Pause the transformation until the original approved budget is restored.",
      },
    ],
  },

  competitiveThreat: {
    title: "Competitive Threat",
    situation:
      "A major competitor has entered the market with prices approximately 20% lower than RetailMax's. The leadership team wants an immediate response to protect market share.",
    question: "What should your team recommend?",
    options: [
      {
        id: "A",
        text: "Match competitor prices across all products to protect existing market share.",
      },
      {
        id: "B",
        text: "Increase promotional spending while maintaining the current pricing structure.",
      },
      {
        id: "C",
        text: "Wait for quarterly results before deciding whether a competitive response is needed.",
      },
      {
        id: "D",
        text: "Assess customer segments and margins before developing a targeted pricing response.",
      },
    ],
  },

  employeeCrisis: {
    title: "Employee Crisis",
    situation:
      "Approximately 50% of RetailMax's warehouse employees have threatened to resign. They are concerned about the proposed technology changes and their impact on existing roles.",
    question: "How should your team address the situation?",
    options: [
      {
        id: "A",
        text: "Engage employees, understand concerns and develop a retention and continuity plan.",
      },
      {
        id: "B",
        text: "Accelerate recruitment to replace employees who may leave the organisation.",
      },
      {
        id: "C",
        text: "Offer temporary financial incentives to encourage employees to remain.",
      },
      {
        id: "D",
        text: "Delay technology changes until employees become comfortable with the proposal.",
      },
    ],
  },

  clientConflict: {
    title: "The Leadership Deadlock",
    situation:
      "The CEO has rejected your team's recommendation, arguing that its benefits are uncertain and the operational disruption is unaffordable. The team must decide how to handle the disagreement.",
    question: "What should your team do next?",
    options: [
      {
        id: "A",
        text: "Defend the original recommendation and request approval for immediate implementation.",
      },
      {
        id: "B",
        text: "Withdraw the recommendation and adopt the CEO's preferred approach.",
      },
      {
        id: "C",
        text: "Review the evidence and present alternative approaches with their respective trade-offs.",
      },
      {
        id: "D",
        text: "Escalate the disagreement to other senior leaders for an immediate decision.",
      },
    ],
  },
};


const EVENT_IDS = Object.keys(EVENTS);

function SurpriseEvent() {
  const { gameState, dispatch } = useGame();

  const eventId = gameState.challenges?.surpriseEventId;

  const savedAnswers =
    gameState.challenges?.surpriseEventAnswers || {};

  const isLocked = (
    gameState.navigation.submittedScreens || []
  ).includes("surpriseEvent");

  const [decision, setDecision] = useState(
    savedAnswers.decision || ""
  );

  const [rationale, setRationale] = useState(
    savedAnswers.rationale || ""
  );

  const [showTimeUp, setShowTimeUp] = useState(false);

  const {
    formattedTime,
    isWarning,
    isExpired,
  } = useTimer("surpriseEvent", 60);

  useEffect(() => {
    if (!eventId) {
      const selectedEvent =
        EVENT_IDS[Math.floor(Math.random() * EVENT_IDS.length)];

      dispatch({
        type: "ASSIGN_SURPRISE_EVENT",
        payload: selectedEvent,
      });
    }
  }, [eventId, dispatch]);

  useEffect(() => {
    if (isExpired && !isLocked) {
      setShowTimeUp(true);
    }
  }, [isExpired, isLocked]);

  const event = EVENTS[eventId];

  function saveAnswers(nextDecision, nextRationale) {
    if (isLocked || isExpired) return;

    dispatch({
      type: "SAVE_SURPRISE_EVENT",
      payload: {
        decision: nextDecision,
        rationale: nextRationale,
      },
    });
  }

  function handleDecisionChange(optionId) {
    if (isLocked || isExpired) return;

    setDecision(optionId);
    saveAnswers(optionId, rationale);
  }

  function handleRationaleChange(value) {
    if (isLocked || isExpired) return;

    setRationale(value);
    saveAnswers(decision, value);
  }

  function handleSubmit() {
    if (isLocked) return;

    if (!isExpired) {
      dispatch({
        type: "SAVE_SURPRISE_EVENT",
        payload: {
          decision,
          rationale,
        },
      });
    }

    dispatch({
      type: "SUBMIT_SCREEN",
      payload: "surpriseEvent",
    });

    dispatch({
      type: "SET_SCREEN",
      payload: "finalRationale",
    });
  }

  if (!event) {
    return (
      <PageLayout className="surprise-event-page">
        <main className="surprise-event-container">
          <p>Preparing your unexpected challenge...</p>
        </main>
      </PageLayout>
    );
  }

  return (
    <PageLayout className="surprise-event-page">
      <main className="surprise-event-container">
        <header className="surprise-event-header">
          <div>
            <span className="surprise-event-eyebrow">
              MISSION 03 · UNEXPECTED CHALLENGE
            </span>

            <h1>An unexpected development</h1>

            <p>
              The situation has changed. Your team must respond
              quickly, make a defensible decision and explain
              how it will protect RetailMax's interests.
            </p>
          </div>

          <div
            className={`surprise-event-mark ${
              isWarning ? "is-warning" : ""
            }`}
          >
            <strong>{formattedTime}</strong>
            <span>TIME LEFT</span>
          </div>
        </header>

        <section className="surprise-event-card">
          <span className="surprise-event-category">
            NEW DEVELOPMENT
          </span>

          <h2>{event.title}</h2>

          <p>{event.situation}</p>
        </section>

        <section className="surprise-event-decision">
          <h2>{event.question}</h2>

          <div className="surprise-event-options">
            {event.options.map((option) => {
              const selected = decision === option.id;

              return (
                <button
                  key={option.id}
                  type="button"
                  className={`surprise-event-option ${
                    selected ? "is-selected" : ""
                  }`}
                  onClick={() =>
                    handleDecisionChange(option.id)
                  }
                  disabled={isLocked || isExpired}
                  aria-pressed={selected}
                >
                  <span className="surprise-event-option-letter">
                    {option.id}
                  </span>

                  <span>{option.text}</span>
                </button>
              );
            })}
          </div>
        </section>

        <section className="surprise-event-rationale">
          <label htmlFor="surprise-event-rationale">
            Explain your decision and how it addresses the
            interests of the relevant stakeholders.
          </label>

          <textarea
            id="surprise-event-rationale"
            value={rationale}
            onChange={(event) =>
              handleRationaleChange(event.target.value)
            }
            placeholder="Explain your reasoning, the evidence supporting your decision and how you will manage its impact..."
            maxLength={700}
            rows={4}
            disabled={isLocked || isExpired}
          />

          <span>{rationale.length}/700 characters</span>
        </section>

        <footer className="surprise-event-footer">
          <span>
            Decision and rationale are saved automatically.
          </span>

          <PrimaryButton
            onClick={handleSubmit}
            disabled={
              isLocked ||
              isExpired ||
              !decision ||
              !rationale.trim()
            }
          >
            Submit response
          </PrimaryButton>
        </footer>

        {showTimeUp && !isLocked && (
          <div className="surprise-event-timeout-backdrop">
            <section
              className="surprise-event-timeout"
              role="dialog"
              aria-modal="true"
              aria-labelledby="surprise-event-timeout-title"
            >
              <span className="surprise-event-category">
                TIME EXPIRED
              </span>

              <h2 id="surprise-event-timeout-title">
                Your response time is over
              </h2>

              <p>
                Your saved response will be submitted as it
                currently stands. Any unanswered sections
                will receive no marks.
              </p>

              <PrimaryButton onClick={handleSubmit}>
                Continue
              </PrimaryButton>
            </section>
          </div>
        )}
      </main>
    </PageLayout>
  );
}

export default SurpriseEvent;
