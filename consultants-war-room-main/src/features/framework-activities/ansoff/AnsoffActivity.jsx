
import { useGame } from "../../../context/GameContext";
import { getActiveScenarioId } from "../../../utils/scenario/getActiveScenario";
import {
  ANSOFF_QUADRANTS,
  ANSOFF_RISK_LEVELS,
  getAnsoffCase,
} from "./ansoffConfig";
import "./AnsoffActivity.css";

function AnsoffActivity({
  frameworkId = "ansoff",
  answers = {},
  isLocked = false,
  stage = "practical",
  onSaveAnswers,
}) {
  const { gameState } = useGame();
  const scenarioId = getActiveScenarioId(gameState);
  const scenario = getAnsoffCase(scenarioId);

  const quadrantMatches = answers.quadrantMatches || {};
  const riskRanking = answers.riskRanking || {};

  if (!scenario) {
    return (
      <section className="ansoff-activity">
        <p>Unable to load the Ansoff activity for this case.</p>
      </section>
    );
  }

  const completedClassifications = scenario.initiatives.filter(
    (initiative) =>
      quadrantMatches[initiative.id] !== undefined &&
      quadrantMatches[initiative.id] !== ""
  ).length;

  const completedRiskRankings = ANSOFF_QUADRANTS.filter(
    (quadrant) =>
      riskRanking[quadrant.id] !== undefined &&
      riskRanking[quadrant.id] !== ""
  ).length;

  const submittedRanks = ANSOFF_QUADRANTS.map(
    (quadrant) => String(riskRanking[quadrant.id] || "")
  );

  const allRanksPresent = submittedRanks.every(
    (rank) => ["1", "2", "3", "4"].includes(rank)
  );

  const allRanksUnique =
    new Set(submittedRanks).size === ANSOFF_QUADRANTS.length;

  const practicalComplete =
    completedClassifications === scenario.initiatives.length;

  const questionsComplete =
    allRanksPresent && allRanksUnique;

  const handleQuadrantChange = (initiativeId, quadrantId) => {
    if (isLocked) return;

    onSaveAnswers?.({
      quadrantMatches: {
        ...quadrantMatches,
        [initiativeId]: quadrantId,
      },
    });
  };

  const handleRiskChange = (quadrantId, rank) => {
    if (isLocked) return;

    onSaveAnswers?.({
      riskRanking: {
        ...riskRanking,
        [quadrantId]: rank,
      },
    });
  };

  return (
    <section className="ansoff-activity" data-framework-id={frameworkId}>
      <header className="ansoff-header">
        <div>
          <span className="ansoff-eyebrow">
            STRATEGIC GROWTH ANALYSIS
          </span>
          <h1>Ansoff Matrix</h1>
          <p>
            Apply the Ansoff Matrix to RetailMax's growth opportunities
            and evaluate the strategic risks involved.
          </p>
        </div>

        <span className="ansoff-mark-label">16 MARKS</span>
      </header>

      {stage === "practical" ? (
        <section className="ansoff-panel">
          <div className="ansoff-section-heading">
            <div>
              <span className="ansoff-step">01</span>
              <h2>Classify the growth initiatives</h2>
              <p>
                Match each initiative with the Ansoff Matrix quadrant
                that best describes its growth strategy.
              </p>
            </div>

            <span className="ansoff-progress-label">
              {completedClassifications}/4
            </span>
          </div>

          <div className="ansoff-quadrant-reference">
            {ANSOFF_QUADRANTS.map((quadrant) => (
              <div className="ansoff-quadrant-card" key={quadrant.id}>
                <strong>{quadrant.label}</strong>
                <span>{quadrant.description}</span>
              </div>
            ))}
          </div>

          <div className="ansoff-initiative-list">
            {scenario.initiatives.map((initiative, index) => (
              <div className="ansoff-initiative-row" key={initiative.id}>
                <div className="ansoff-initiative-description">
                  <span className="ansoff-initiative-number">
                    {String(index + 1).padStart(2, "0")}
                  </span>
                  <p>{initiative.text}</p>
                </div>

                <select
                  aria-label={`Select quadrant for initiative ${index + 1}`}
                  value={quadrantMatches[initiative.id] || ""}
                  onChange={(event) =>
                    handleQuadrantChange(
                      initiative.id,
                      event.target.value
                    )
                  }
                  disabled={isLocked}
                >
                  <option value="">Select quadrant</option>

                  {ANSOFF_QUADRANTS.map((quadrant) => (
                    <option key={quadrant.id} value={quadrant.id}>
                      {quadrant.label}
                    </option>
                  ))}
                </select>
              </div>
            ))}
          </div>

          <p className="ansoff-note">
            {practicalComplete
              ? "All four initiatives have been classified. Your responses are saved automatically."
              : `Complete all four classifications. ${4 - completedClassifications} remaining.`}
          </p>
        </section>
      ) : (
        <section className="ansoff-panel">
          <div className="ansoff-section-heading">
            <div>
              <span className="ansoff-step">02</span>
              <h2>Assess strategic risk</h2>
              <p>
                Rank the four Ansoff growth strategies from lowest
                to highest risk. Use every rank exactly once.
              </p>
            </div>

            <span className="ansoff-progress-label">
              {completedRiskRankings}/4
            </span>
          </div>

          <div className="ansoff-risk-scale">
            <span>1 — Lowest risk</span>
            <span>4 — Highest risk</span>
          </div>

          <div className="ansoff-risk-list">
            {ANSOFF_QUADRANTS.map((quadrant) => {
              const usedByOthers = ANSOFF_QUADRANTS
                .filter((item) => item.id !== quadrant.id)
                .map((item) => String(riskRanking[item.id] || ""))
                .filter(Boolean);

              return (
                <div className="ansoff-risk-row" key={quadrant.id}>
                  <div>
                    <strong>{quadrant.label}</strong>
                    <span>{quadrant.description}</span>
                  </div>

                  <select
                    aria-label={`Risk ranking for ${quadrant.label}`}
                    value={riskRanking[quadrant.id] || ""}
                    onChange={(event) =>
                      handleRiskChange(
                        quadrant.id,
                        event.target.value
                      )
                    }
                    disabled={isLocked}
                  >
                    <option value="">Select rank</option>

                    {ANSOFF_RISK_LEVELS.map((level) => (
                      <option
                        key={level.value}
                        value={level.value}
                        disabled={usedByOthers.includes(level.value)}
                      >
                        {level.label}
                      </option>
                    ))}
                  </select>
                </div>
              );
            })}
          </div>

          <p className="ansoff-note">
            {questionsComplete
              ? "All four strategies have unique risk rankings. Your responses are saved automatically."
              : "Assign a unique rank to every strategy. Each rank from 1 to 4 must be used exactly once."}
          </p>

          <p className="ansoff-note">
            Consider the uncertainty, investment requirements and
            complexity involved in pursuing each growth direction.
          </p>
        </section>
      )}
    </section>
  );
}

export default AnsoffActivity;
