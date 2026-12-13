
import { useGame } from "../../../context/GameContext";
import { getActiveScenarioId } from "../../../utils/scenario/getActiveScenario";
import { getParetoCase } from "./paretoConfig";
import "./ParetoActivity.css";

const LETTERS = ["A", "B", "C", "D", "E", "F"];

const VALID_RANKS = ["1", "2", "3", "4", "5", "6"];

export default function ParetoActivity({
  answers = {},
  isLocked = false,
  stage = "practical",
  onSaveAnswers,
}) {
  const { gameState } = useGame();

  const scenarioId = getActiveScenarioId(gameState);
  const scenario = getParetoCase(scenarioId);

  if (!scenario) {
    return (
      <main className="pareto-activity">
        <p>No Pareto activity is available for the selected case.</p>
      </main>
    );
  }

  const ranks = answers.ranks || {};
  const cumulative = answers.cumulative || {};

  const priorityAnswer = answers.priorityAnswer ?? "";
  const interpretationAnswer = answers.interpretationAnswer ?? "";

  const totalImpact = scenario.items.reduce(
    (total, item) => total + item.value,
    0
  );

  // Display categories in the participant's ranked order.
  // Higher estimated impact is used to break ties.
  const rankedItems = [...scenario.items].sort((a, b) => {
    const rankA = VALID_RANKS.includes(String(ranks[a.id]))
      ? Number(ranks[a.id])
      : 99;

    const rankB = VALID_RANKS.includes(String(ranks[b.id]))
      ? Number(ranks[b.id])
      : 99;

    if (rankA !== rankB) {
      return rankA - rankB;
    }

    return b.value - a.value;
  });

  // Save partial responses through the shared activity system.
  const save = (partialAnswers) => {
    if (isLocked || !onSaveAnswers) return;

    onSaveAnswers(partialAnswers);
  };

  const updateRank = (itemId, value) => {
    if (value !== "" && !VALID_RANKS.includes(value)) return;

    save({
      ranks: {
        ...ranks,
        [itemId]: value,
      },
    });
  };

  const updateCumulative = (itemId, value) => {
    if (value !== "") {
      const numericValue = Number(value);

      if (
        !Number.isFinite(numericValue) ||
        numericValue < 0 ||
        numericValue > 100
      ) {
        return;
      }
    }

    save({
      cumulative: {
        ...cumulative,
        [itemId]: value,
      },
    });
  };

  const updateQuestion = (key, value) => {
    save({
      [key]: value,
    });
  };

  // Practical stage completion.
  const rankingComplete = scenario.items.every(
    (item) =>
      VALID_RANKS.includes(String(ranks[item.id]))
  );

  const cumulativeComplete = scenario.items.every(
    (item) => {
      const value = cumulative[item.id];

      return (
        value !== undefined &&
        value !== "" &&
        Number.isFinite(Number(value)) &&
        Number(value) >= 0 &&
        Number(value) <= 100
      );
    }
  );

  const practicalComplete =
    rankingComplete && cumulativeComplete;

  // Theory stage completion.
  const questionsComplete =
    priorityAnswer !== "" &&
    interpretationAnswer !== "" &&
    Number.isInteger(Number(priorityAnswer)) &&
    Number.isInteger(Number(interpretationAnswer)) &&
    Number(priorityAnswer) >= 0 &&
    Number(priorityAnswer) < scenario.priorityOptions.length &&
    Number(interpretationAnswer) >= 0 &&
    Number(interpretationAnswer) <
      scenario.interpretationOptions.length;

  const rankedCount = scenario.items.filter(
    (item) => VALID_RANKS.includes(String(ranks[item.id]))
  ).length;

  const cumulativeCount = scenario.items.filter(
    (item) => {
      const value = cumulative[item.id];

      return (
        value !== undefined &&
        value !== "" &&
        Number.isFinite(Number(value)) &&
        Number(value) >= 0 &&
        Number(value) <= 100
      );
    }
  ).length;

  const practicalProgress = rankedCount + cumulativeCount;

  return (
    <main className="pareto-activity">
      <header className="pareto-head">
        <div>
          <small>MISSION 02 · PRIORITISATION</small>
          <h1>Pareto Analysis</h1>
          <p>
            Analyse the estimated impact of the issue categories
            and identify where management should focus first.
          </p>
        </div>

        <b>16 MARKS</b>
      </header>

      <section className="pareto-exhibit">
        <div>
          <span>
            SIMULATION EXHIBIT · {scenario.title.toUpperCase()}
          </span>

          <h2>{scenario.metric}</h2>

          <p>
            Management estimates for one quarter · ₹ lakh · Total: ₹
            {totalImpact} lakh
          </p>
        </div>

        <small>
          These figures are illustrative management estimates created
          for this simulation. They are not audited historical results.
        </small>
      </section>

      {stage === "practical" ? (
        <>
          {/* PART 1 — RANKING */}
          <section className="pareto-panel">
            <div className="pareto-title">
              <div>
                <h2>1. Rank the categories</h2>
                <p>
                  Assign rank 1 to the highest estimated impact and
                  rank 6 to the lowest. Equal values may share the
                  same rank.
                </p>
              </div>

              <b>6 marks</b>
            </div>

            <div className="pareto-table-wrap">
              <table className="pareto-table">
                <thead>
                  <tr>
                    <th>Issue category</th>
                    <th>Estimated impact</th>
                    <th>Your rank</th>
                  </tr>
                </thead>

                <tbody>
                  {scenario.items.map((item) => (
                    <tr key={item.id}>
                      <td>
                        <strong>{item.id}</strong>
                        <span>{item.label}</span>
                      </td>

                      <td>₹{item.value} lakh</td>

                      <td>
                        <select
                          aria-label={`Rank for ${item.id}: ${item.label}`}
                          value={ranks[item.id] ?? ""}
                          disabled={isLocked}
                          onChange={(event) =>
                            updateRank(item.id, event.target.value)
                          }
                        >
                          <option value="">Select rank</option>

                          {[1, 2, 3, 4, 5, 6].map((rank) => (
                            <option key={rank} value={rank}>
                              {rank}
                            </option>
                          ))}
                        </select>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            <p className="pareto-note">
              Tied categories may share a rank. Use the same rank
              for categories with equal estimated impact.
            </p>
          </section>

          {/* PART 2 — CUMULATIVE IMPACT */}
          <section className="pareto-panel">
            <div className="pareto-title">
              <div>
                <h2>2. Calculate cumulative impact</h2>
                <p>
                  Enter the cumulative percentage after each category,
                  following your ranked order.
                </p>
              </div>

              <b>6 marks</b>
            </div>

            <div className="pareto-cumulative">
              {rankedItems.map((item, index) => (
                <label key={item.id}>
                  <span>
                    <b>
                      Rank {ranks[item.id] || "—"} · {item.id}
                    </b>

                    {item.label}

                    <small>
                      ₹{item.value} lakh · Cumulative impact · Position{" "}
                      {index + 1}
                    </small>
                  </span>

                  <div>
                    <input
                      type="number"
                      min="0"
                      max="100"
                      step="0.1"
                      aria-label={`Cumulative impact for ${item.id}`}
                      disabled={isLocked}
                      value={cumulative[item.id] ?? ""}
                      onChange={(event) =>
                        updateCumulative(item.id, event.target.value)
                      }
                      placeholder="0.0"
                    />

                    <em>%</em>
                  </div>
                </label>
              ))}
            </div>

            <p className="pareto-note">
              Round percentages to one decimal place. The final
              cumulative percentage should reach 100%.
            </p>
          </section>

          <footer className="pareto-footer">
            <span>
              {practicalComplete
                ? "Practical activity completed. Your responses are saved."
                : `Complete the rankings and cumulative calculations. ${rankedCount}/6 rankings and ${cumulativeCount}/6 cumulative values entered.`}
            </span>

            {isLocked && <strong>Activity submitted</strong>}
          </footer>
        </>
      ) : (
        <>
          {/* PART 3 — PRIORITY GROUP */}
          <Question
            title="3. Identify the priority group"
            marks="2 marks"
            question="Which group should management investigate first based on the 80/20 principle and the cumulative impact?"
            options={scenario.priorityOptions}
            value={priorityAnswer}
            onChange={(value) =>
              updateQuestion("priorityAnswer", value)
            }
            disabled={isLocked}
          />

          {/* PART 4 — INTERPRETATION */}
          <Question
            title="4. Interpret the result"
            marks="2 marks"
            question="What is the most appropriate conclusion from this Pareto analysis?"
            options={scenario.interpretationOptions}
            value={interpretationAnswer}
            onChange={(value) =>
              updateQuestion("interpretationAnswer", value)
            }
            disabled={isLocked}
          />

          <footer className="pareto-footer">
            <span>
              {questionsComplete
                ? "Both questions completed. Your responses are saved."
                : "Complete both questions. Your responses are saved automatically."}
            </span>

            {isLocked && <strong>Activity submitted</strong>}
          </footer>
        </>
      )}
    </main>
  );
}

function Question({
  title,
  marks,
  question,
  options,
  value,
  onChange,
  disabled,
}) {
  return (
    <section className="pareto-panel pareto-question">
      <div className="pareto-title">
        <h2>{title}</h2>
        <b>{marks}</b>
      </div>

      <p>{question}</p>

      <div className="pareto-options">
        {options.map((option, index) => (
          <label
            className={
              String(value) === String(index) ? "selected" : ""
            }
            key={index}
          >
            <input
              type="radio"
              name={title}
              checked={String(value) === String(index)}
              disabled={disabled}
              onChange={() => onChange(String(index))}
            />

            <b>{LETTERS[index]}</b>
            <span>{option}</span>
          </label>
        ))}
      </div>
    </section>
  );
}
