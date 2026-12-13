
import { useEffect, useState } from "react";
import { useGame } from "../../context/GameContext";
import PageLayout from "../../components/layout/PageLayout";
import PrimaryButton from "../../components/common/PrimaryButton";
import "./SurpriseEvent.css";

const EVENTS = {
  budgetShock: {
    title: "The Budget Shock",
    category: "FINANCIAL DISRUPTION",
    situation:
      "RetailMax's transformation budget has unexpectedly been reduced from ₹5 crore to ₹3 crore. Several initiatives are already underway, and leadership expects the team to preserve the programme's most important outcomes.",
    question: "How should your team respond?",
    options: [
      {
        id: "A",
        text: "Continue the existing plan and request additional funding once the initial results become visible.",
      },
      {
        id: "B",
        text: "Reassess the initiatives, protect the highest-value priorities and phase or defer lower-impact investments.",
      },
      {
        id: "C",
        text: "Reduce every initiative's budget by the same proportion to distribute the impact evenly.",
      },
      {
        id: "D",
        text: "Pause all ongoing initiatives until leadership confirms the final budget allocation.",
      },
    ],
  },

  competitiveThreat: {
    title: "The Competitive Threat",
    category: "MARKET DISRUPTION",
    situation:
      "A major competitor has entered RetailMax's key markets with prices approximately 20% lower. The sales team is concerned about losing customers and is demanding an immediate price reduction across the business.",
    question: "What should your team recommend?",
    options: [
      {
        id: "A",
        text: "Match the competitor's prices across all product categories to prevent further customer losses.",
      },
      {
        id: "B",
        text: "Increase promotional spending immediately while keeping the current pricing structure unchanged.",
      },
      {
        id: "C",
        text: "Wait for the next quarterly results before making any changes to the competitive strategy.",
      },
      {
        id: "D",
        text: "Assess customer segments, margins and the competitor's offer before designing a targeted response.",
      },
    ],
  },

  employeeCrisis: {
    title: "The Employee Crisis",
    category: "PEOPLE DISRUPTION",
    situation:
      "Following changes to warehouse processes and the introduction of new technology, employees across several locations express dissatisfaction. Around 50% of warehouse employees threaten to resign unless their concerns are addressed.",
    question: "What should your team prioritise?",
    options: [
      {
        id: "A",
        text: "Engage employees and local managers, identify the reasons behind the resistance and develop a retention and operational continuity plan.",
      },
      {
        id: "B",
        text: "Accelerate recruitment so that replacement employees can be brought in before resignations take effect.",
      },
      {
        id: "C",
        text: "Offer a temporary financial incentive to employees who agree to remain until implementation is complete.",
      },
      {
        id: "D",
        text: "Delay all technology changes until employees are willing to accept the new operating model.",
      },
    ],
  },

  clientConflict: {
    title: "The Leadership Deadlock",
    category: "STAKEHOLDER DISRUPTION",
    situation:
      "Your team presents its recommendations to the CEO. The CEO rejects the proposed direction, arguing that the expected benefits are too uncertain and that the business cannot afford further disruption.",
    question: "How should your team handle the disagreement?",
    options: [
      {
        id: "A",
        text: "Defend the original recommendation and ask the CEO to approve it based on the analysis already completed.",
      },
      {
        id: "B",
        text: "Withdraw the recommendation and prepare a new direction that fully reflects the CEO's preference.",
      },
      {
        id: "C",
        text: "Understand the CEO's concerns, revisit the evidence and present alternative options with their trade-offs.",
      },
      {
        id: "D",
        text: "Escalate the disagreement to other senior leaders so that the recommendation can receive independent approval.",
      },
    ],
  },
};

const EVENT_IDS = Object.keys(EVENTS);

function getAssignedEventId(sessionId, teamName) {
  const seed = String(sessionId || teamName || "retailmax-team");

  let hash = 0;

  for (let index = 0; index < seed.length; index += 1) {
    hash = (hash * 31 + seed.charCodeAt(index)) >>> 0;
  }

  return EVENT_IDS[hash % EVENT_IDS.length];
}

function SurpriseEvent() {
  const { gameState, dispatch } = useGame();

  const savedEventId = gameState.challenges?.surpriseEventId;
  const eventId =
    savedEventId ||
    getAssignedEventId(
      gameState.session?.sessionId,
      gameState.session?.teamName
    );

  const event = EVENTS[eventId] || EVENTS.budgetShock;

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

  useEffect(() => {
    if (!savedEventId) {
      dispatch({
        type: "ASSIGN_SURPRISE_EVENT",
        payload: eventId,
      });
    }
  }, [savedEventId, eventId, dispatch]);

  function saveAnswers(nextDecision, nextRationale) {
    dispatch({
      type: "SAVE_SURPRISE_EVENT",
      payload: {
        decision: nextDecision,
        rationale: nextRationale,
      },
    });
  }

  function handleDecisionChange(optionId) {
    if (isLocked) return;

    setDecision(optionId);
    saveAnswers(optionId, rationale);
  }

  function handleRationaleChange(value) {
    if (isLocked) return;

    setRationale(value);
    saveAnswers(decision, value);
  }

  function handleSubmit() {
    if (isLocked || !decision || !rationale.trim()) return;

    saveAnswers(decision, rationale);

    dispatch({
      type: "SUBMIT_SCREEN",
      payload: "surpriseEvent",
    });

    dispatch({
      type: "SET_SCREEN",
      payload: "finalRationale",
    });
  }

  return (
    <PageLayout className="surprise-event-page">
      <main className="surprise-event-container">
        <header className="surprise-event-header">
          <div>
            <span className="surprise-event-eyebrow">
              MISSION 3 · SURPRISE EVENT
            </span>
            <h1>An unexpected development</h1>
            <p>
              The situation has changed. Your team must respond
              quickly while protecting RetailMax's business priorities.
            </p>
          </div>

          <div className="surprise-event-mark">
            <strong>05</strong>
            <span>MARKS</span>
          </div>
        </header>

        <section className="surprise-event-card">
          <span className="surprise-event-category">
            {event.category}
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
                  onClick={() => handleDecisionChange(option.id)}
                  disabled={isLocked}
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
            Briefly explain why your team chose this response
          </label>

          <textarea
            id="surprise-event-rationale"
            value={rationale}
            onChange={(event) =>
              handleRationaleChange(event.target.value)
            }
            placeholder="Explain the key business consideration behind your decision..."
            maxLength={500}
            rows={3}
            disabled={isLocked}
          />

          <span>{rationale.length}/500 characters</span>
        </section>

        <footer className="surprise-event-footer">
          <span>05 marks · Decision and rationale</span>

          <PrimaryButton
            onClick={handleSubmit}
            disabled={isLocked || !decision || !rationale.trim()}
          >
            Submit response
          </PrimaryButton>
        </footer>
      </main>
    </PageLayout>
  );
}

export default SurpriseEvent;
