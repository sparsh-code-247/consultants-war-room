
import { useState } from "react";
import { useGame } from "../../context/GameContext";
import PageLayout from "../../components/layout/PageLayout";
import PrimaryButton from "../../components/common/PrimaryButton";
import "./BoardroomBudget.css";

const INVESTMENTS = [
  {
    id: "aiInventory",
    title: "AI Inventory Management",
    description:
      "Improve demand forecasting, stock visibility and replenishment.",
  },
  {
    id: "deliveryNetwork",
    title: "Delivery Network Improvement",
    description:
      "Improve dispatch, delivery reliability and fulfilment processes.",
  },
  {
    id: "employeeTraining",
    title: "Employee Training",
    description:
      "Build workforce skills and improve operational execution.",
  },
  {
    id: "customerRetention",
    title: "Customer Retention",
    description:
      "Strengthen customer experience, service recovery and loyalty.",
  },
];

const MAX_BUDGET = 5;
const MIN_RATIONALE_LENGTH = 40;

function BoardroomBudget() {
  const { gameState, dispatch } = useGame();

  const saved = gameState.boardroom || {};

  const isLocked = (
    gameState.navigation.submittedScreens || []
  ).includes("boardroomBudget");

  const [allocations, setAllocations] = useState(
    saved.budgetAllocations || {}
  );

  const [rationale, setRationale] = useState(
    saved.rationale || ""
  );

  const [error, setError] = useState("");

  const totalAllocated = INVESTMENTS.reduce(
    (total, item) =>
      total + (Number(allocations[item.id]) || 0),
    0
  );

  const remaining = MAX_BUDGET - totalAllocated;
  const isOverBudget = totalAllocated > MAX_BUDGET;

  const isRationaleValid =
    rationale.trim().length >= MIN_RATIONALE_LENGTH;

  const canSubmit =
    !isLocked &&
    !isOverBudget &&
    isRationaleValid;

  function saveBoardroom(nextAllocations, nextRationale) {
    if (isLocked) return;

    dispatch({
      type: "SAVE_BOARDROOM",
      payload: {
        budgetAllocations: nextAllocations,
        rationale: nextRationale,
      },
    });
  }

  function updateAllocation(id, value) {
    if (isLocked) return;

    const amount =
  value === ""
    ? ""
    : Math.round((Number(value) + Number.EPSILON) * 100) / 100;

    if (
      amount !== "" &&
      (!Number.isFinite(amount) || amount < 0)
    ) {
      return;
    }

    const next = {
      ...allocations,
      [id]: amount,
    };

    const nextTotal = Math.round(
  INVESTMENTS.reduce(
    (total, item) =>
      total + (Number(next[item.id]) || 0),
    0
  ) * 100
) / 100;

    if (nextTotal > MAX_BUDGET) {
      setError(
        "Your total allocation cannot exceed ₹5 crore."
      );
      return;
    }

    setAllocations(next);
    setError("");
    saveBoardroom(next, rationale);
  }

  function updateRationale(value) {
    if (isLocked) return;

    setRationale(value);
    saveBoardroom(allocations, value);
    setError("");
  }

  function handleSubmit() {
    if (isLocked) return;

    if (isOverBudget) {
      setError(
        "Your allocation exceeds the available budget."
      );
      return;
    }

    if (!isRationaleValid) {
      setError(
        "Please provide a more detailed investment rationale (at least 40 characters)."
      );
      return;
    }

    saveBoardroom(allocations, rationale);

    dispatch({
      type: "SUBMIT_SCREEN",
      payload: "boardroomBudget",
    });

    dispatch({
      type: "SET_SCREEN",
      payload: "changeManagement",
    });
  }

  return (
    <PageLayout className="boardroom-budget-page">
      <div className="boardroom-budget">
        <header className="boardroom-heading">
          <div>
            <span className="boardroom-eyebrow">
              MISSION 3 · BOARDROOM CHALLENGE
            </span>

            <h1>Put your recovery plan to work</h1>

            <p>
              The board has approved a ₹5 crore recovery
              budget. Decide where the investment will
              create the greatest impact.
            </p>
          </div>

          <div className="budget-total-card">
            <span>Available budget</span>
            <strong>₹5.00 Cr</strong>
          </div>
        </header>

        <section className="budget-summary">
          <div>
            <span>Allocated</span>
            <strong>
              ₹{totalAllocated.toFixed(2)} Cr
            </strong>
          </div>

          <div>
            <span>Remaining</span>
            <strong>
              ₹{remaining.toFixed(2)} Cr
            </strong>
          </div>

          <div className="budget-progress-track">
            <div
              className="budget-progress-fill"
              style={{
                width: `${Math.min(
                  (totalAllocated / MAX_BUDGET) * 100,
                  100
                )}%`,
              }}
            />
          </div>
        </section>

        <section className="investment-grid">
          {INVESTMENTS.map((investment) => (
            <article
              className="investment-card"
              key={investment.id}
            >
              <div>
                <h2>{investment.title}</h2>
                <p>{investment.description}</p>
              </div>

              <label htmlFor={`allocation-${investment.id}`}>
                Investment amount
              </label>

              <div className="investment-input">
                <span>₹</span>

                <input
                  id={`allocation-${investment.id}`}
                  type="number"
                  min="0"
                  max="5"
                  step="0.01"
                  value={allocations[investment.id] ?? ""}
                  onChange={(event) =>
                    updateAllocation(
                      investment.id,
                      event.target.value
                    )
                  }
                  disabled={isLocked}
                  placeholder="0.0"
                />

                <span>Cr</span>
              </div>
            </article>
          ))}
        </section>

        <section className="budget-rationale">
          <label htmlFor="budget-rationale">
            Investment rationale
          </label>

          <p>
            Explain why you prioritised these investments,
            what trade-offs you considered, and how the plan
            can be implemented within the available budget.
            Justify any unused funds.
          </p>

          <textarea
            id="budget-rationale"
            value={rationale}
            onChange={(event) =>
              updateRationale(event.target.value)
            }
            disabled={isLocked}
            placeholder="Explain why these investments should be prioritised..."
            rows={3}
            maxLength={1000}
          />

          <span className="budget-character-count">
            {rationale.trim().length}/1000 characters ·
            Minimum 40 characters
          </span>
        </section>

        <footer className="budget-footer">
          <div>
            {error ? (
              <span className="budget-error">{error}</span>
            ) : (
              <span>
                {isRationaleValid
                  ? isOverBudget
                    ? "Your allocation exceeds the available budget."
                    : remaining === 0
                      ? "Your budget is fully allocated."
                      : `₹${remaining.toFixed(2)} Cr remains unallocated.`
                  : "Provide an investment rationale of at least 40 characters to submit."}
              </span>
            )}
          </div>

          <PrimaryButton
            onClick={handleSubmit}
            disabled={!canSubmit}
          >
            Submit allocation
          </PrimaryButton>
        </footer>
      </div>
    </PageLayout>
  );
}

export default BoardroomBudget;
