
import { useGame } from "../context/GameContext";
import PageLayout from "../components/layout/PageLayout";
import { getFrameworksByIds } from "../data/frameworkRegistry";
import "./Results.css";

const SCORE_CATEGORIES = [
  {
    id: "mission1",
    title: "Client Engagement",
    mission: "MISSION 01",
    maximum: 15,
    description: "Understanding the client and establishing the engagement",
  },
  {
    id: "mission2",
    title: "Consulting Analysis",
    mission: "MISSION 02",
    maximum: 40,
    description: "Framework selection, application and final diagnosis",
  },
  {
    id: "mission3",
    title: "Boardroom Challenge",
    mission: "MISSION 03",
    maximum: 30,
    description: "Budget decisions, change management and judgement",
  },
  {
    id: "finalRecommendation",
    title: "Final Recommendation",
    mission: "FINAL SUBMISSION",
    maximum: 15,
    description: "Strategic recommendation and supporting rationale",
  },
];

function readScore(scores, category) {
  const value =
    scores?.[category.id] ??
    scores?.[category.title] ??
    scores?.[category.mission];

  if (typeof value === "number") return value;
  if (typeof value?.total === "number") return value.total;
  if (typeof value?.score === "number") return value.score;
  if (typeof value?.earned === "number") return value.earned;

  return null;
}

function Results() {
  const { gameState } = useGame();

  const results = gameState.results || {};
  const scores = results.scores || {};
  const selectedFrameworks = getFrameworksByIds(
    gameState.frameworks?.selected || []
  );

  const categoryScores = SCORE_CATEGORIES.map((category) => ({
    ...category,
    score: readScore(scores, category),
  }));

  const hasCalculatedResults =
    Object.keys(scores).length > 0 ||
    typeof results.totalScore === "number" && results.totalScore > 0;

  const totalScore = hasCalculatedResults
    ? Number(results.totalScore || 0)
    : null;

  const performanceBand =
  results.performanceBand ||
  (hasCalculatedResults ? "Evaluation complete" : "Awaiting evaluation");

  const frameworkFeedback =
    results.frameworkFeedback || results.frameworksFeedback || {};
    const improvementAreas = results.improvementAreas || [];
    const surpriseEventReview =
  scores?.mission3?.breakdown?.surpriseEvent || null;

  return (
    <PageLayout className="results-page">
      <main className="results-container">
        <header className="results-header">
          <div>
            <span className="results-eyebrow">THE CONSULTANT'S WAR ROOM</span>
            <h1>Engagement <em>completed.</em></h1>
            <p>
              Your team's performance across the RetailMax consulting
              challenge.
            </p>
          </div>

          <div className="results-team">
            <span>TEAM</span>
            <strong>{gameState.session?.teamName || "Your Team"}</strong>
            <small>
              {gameState.session?.scenarioId
                ? `CASE ${String(gameState.session.scenarioId).toUpperCase()}`
                : "RETAILMAX CASE"}
            </small>
          </div>
        </header>

        <section className="results-overview">
          <div className="results-total-card">
            <div className="results-total-top">
              <span className="results-eyebrow">FINAL PERFORMANCE</span>
              <span className="results-status">FINAL SCORECARD</span>
            </div>

            <div className="results-total-score">
              <strong>
                {totalScore === null ? "—" : totalScore}
              </strong>
              <span>/ 100</span>
            </div>

            <div className="results-total-divider" />

            <div className="results-band-row">
              <span>Performance band</span>
              <strong>{performanceBand}</strong>
            </div>
          </div>

          <div className="results-summary-card">
            <span className="results-eyebrow">YOUR ENGAGEMENT</span>
            <h2>Four stages.<br />One consulting outcome.</h2>
            <p>
              The scorecard brings together client engagement,
              analytical thinking, boardroom judgement and the
              final recommendation.
            </p>

            <div className="results-summary-stats">
              <div>
                <strong>04</strong>
                <span>Score categories</span>
              </div>
              <div>
                <strong>{selectedFrameworks.length}</strong>
                <span>Frameworks selected</span>
              </div>
            </div>
          </div>
        </section>

        <section className="results-score-section">
          <div className="results-section-heading">
            <div>
              <span className="results-eyebrow">PERFORMANCE BREAKDOWN</span>
              <h2>Scorecard</h2>
            </div>
            <span className="results-max-score">TOTAL · 100 POINTS</span>
          </div>

          <div className="results-score-grid">
            {categoryScores.map((category, index) => {
              const percentage =
                category.score === null
                  ? 0
                  : Math.max(
                      0,
                      Math.min(100, (category.score / category.maximum) * 100)
                    );

              return (
                <article className="results-score-card" key={category.id}>
                  <div className="results-score-card-top">
                    <span>{category.mission}</span>
                    <span>{String(index + 1).padStart(2, "0")}</span>
                  </div>

                  <h3>{category.title}</h3>
                  <p>{category.description}</p>

                  <div className="results-score-value">
                    <strong>
                      {category.score === null ? "—" : category.score}
                    </strong>
                    <span>/ {category.maximum}</span>
                  </div>

                  <div
                    className="results-score-track"
                    role="progressbar"
                    aria-label={`${category.title} score`}
                    aria-valuemin={0}
                    aria-valuemax={category.maximum}
                    aria-valuenow={category.score ?? 0}
                  >
                    <span style={{ width: `${percentage}%` }} />
                  </div>
                </article>
              );
            })}
          </div>
        </section>

{improvementAreas.length > 0 && (
  <section className="results-improvement-section">
    <div className="results-section-heading">
      <div>
        <span className="results-eyebrow">DEVELOPMENT PRIORITIES</span>
        <h2>Areas for Improvement</h2>
      </div>
      <span className="results-max-score">
        {improvementAreas.length} PRIORITIES
      </span>
    </div>

    <div className="results-improvement-list">
      {improvementAreas.map((area, index) => (
        <article className="results-improvement-item" key={area.id}>
          <div className="results-improvement-rank">
            {String(index + 1).padStart(2, "0")}
          </div>

          <div className="results-improvement-info">
            <h3>{area.title}</h3>
            <p>
              This component scored below the 60% performance
              threshold and needs further attention.
            </p>
          </div>

          <div className="results-improvement-score">
  <strong>{area.percentage}%</strong>
  <small>
    {area.score}/{area.maximum} marks
  </small>
</div>
        </article>
      ))}
    </div>
  </section>
)}

{surpriseEventReview?.reviewRequired && (
  <section className="results-review-section">
    <div className="results-section-heading">
      <div>
        <span className="results-eyebrow">FACILITATOR ATTENTION</span>
        <h2>Surprise Event Review</h2>
      </div>
      <span className="results-review-status">
        REVIEW REQUIRED
      </span>
    </div>

    <div className="results-review-card">
      <p>
        The team selected a decision outside the automatically
        approved answers. Review the business justification
        before finalising the Surprise Event assessment.
      </p>

      <div className="results-review-detail">
        <span>Submitted decision</span>
        <strong>
          {surpriseEventReview.submittedDecision}
        </strong>
      </div>

      <div className="results-review-rationale">
        <span>Team's justification</span>
        <p>
          {surpriseEventReview.submittedRationale}
        </p>
      </div>

      <div className="results-review-detail">
        <span>Automatically awarded marks</span>
        <strong>
          {surpriseEventReview.total}/5
        </strong>
      </div>
    </div>
  </section>
)}

        <section className="results-framework-section">
          <div className="results-section-heading">
            <div>
              <span className="results-eyebrow">CONSULTING TOOLKIT</span>
              <h2>Framework performance</h2>
            </div>
            <span className="results-max-score">
              {selectedFrameworks.length} SELECTED
            </span>
          </div>

          {selectedFrameworks.length > 0 ? (
            <div className="results-framework-list">
              {selectedFrameworks.map((framework) => {
                const feedback = Array.isArray(frameworkFeedback)
  ? frameworkFeedback.find(
      (item) => item.frameworkId === framework.id
    )
  : frameworkFeedback[framework.id];

                return (
                  <article
                    className="results-framework-item"
                    key={framework.id}
                  >
                    <div className="results-framework-name">
                      <span>{framework.name}</span>
                      <small>{framework.fullName}</small>
                    </div>

                    <div className="results-framework-feedback">
                    {feedback?.feedback ||
                    feedback?.summary ||
                    framework.description ||
                    "Framework activity completed."}
                   </div>

                    <div className="results-framework-score">
                      {typeof feedback?.percentage === "number"
                        ? `${Math.round(feedback.percentage)}%`
                        : typeof feedback?.score === "number" &&
                            typeof feedback?.maxScore === "number"
                          ? `${feedback.score}/${feedback.maxScore}`
                          : "Pending"}
                    </div>
                  </article>
                );
              })}
            </div>
          ) : (
            <p className="results-empty">
              No framework selections are available for this session.
            </p>
          )}
        </section>

        <footer className="results-footer">
          <div>
            <span className="results-eyebrow">THE FINAL TAKEAWAY</span>
            <p>
              Consulting is not just about choosing frameworks.
              It is about using evidence, making sound decisions and
              communicating recommendations with confidence.
            </p>
          </div>
          <span className="results-footer-mark">RETAILMAX · END OF ENGAGEMENT</span>
        </footer>
      </main>
    </PageLayout>
  );
}

export default Results;
    