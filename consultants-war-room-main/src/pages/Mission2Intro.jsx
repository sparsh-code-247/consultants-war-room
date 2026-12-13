
import { useGame } from "../context/GameContext";
import PageLayout from "../components/layout/PageLayout";
import PrimaryButton from "../components/common/PrimaryButton";
import StatusBadge from "../components/common/StatusBadge";
import "./Mission2Intro.css";

const frameworks = [
  ["MECE", "Structure the problem"],
  ["Fishbone", "Identify root causes"],
  ["Pareto", "Prioritise key issues"],
  ["Ansoff", "Evaluate growth options"],
  ["Business Model Canvas", "Examine the business model"],
  ["PDCA", "Improve performance"],
  ["RACI", "Clarify accountability"],
  ["Value Driver Tree", "Trace business outcomes"],
  ["SCQA", "Structure the narrative"],
  ["Change Readiness", "Assess readiness"],
];

const scoreBreakdown = [
  { label: "Framework relevance", points: 8 },
  { label: "Framework complementarity", points: 4 },
  { label: "Framework application", points: 24 },
  { label: "Final diagnosis", points: 4 },
];

function Mission2Intro() {
  const { dispatch } = useGame();

  function beginFrameworkSelection() {
    dispatch({
      type: "SET_SCREEN",
      payload: "frameworkSelection",
    });
  }

  return (
    <PageLayout
      className="mission2-intro-page"
      footer={false}
    >
      <main className="mission2-screen">
        <section className="mission2-main">
          <div className="mission2-heading">
            <StatusBadge status="info">
              MISSION 02 · CONSULTING ANALYSIS
            </StatusBadge>

            <p className="mission2-eyebrow">THE RETAILMAX CHALLENGE</p>

            <h1>
              Think like a
              <br />
              <em>consultant.</em>
            </h1>

            <p className="mission2-description">
              RetailMax's challenges are connected. Your task is to
              choose the right consulting tools, investigate the
              evidence and build a defensible diagnosis.
            </p>
          </div>

          <div className="mission2-objective">
            <div>
              <span className="mission2-label">YOUR OBJECTIVE</span>
              <h2>
                Select the right tools.
                <br />
                Build the right diagnosis.
              </h2>
            </div>

            <div className="mission2-objective-stats">
              <div>
                <strong>10</strong>
                <span>Frameworks</span>
              </div>
              <div>
                <strong>2–3</strong>
                <span>To select</span>
              </div>
              <div>
                <strong>40</strong>
                <span>Total points</span>
              </div>
            </div>
          </div>

          <div className="mission2-process">
            <article>
              <span className="mission2-step">01</span>
              <div>
                <h3>Choose your frameworks</h3>
                <p>
                  Select two or three tools that fit the client's
                  situation and complement one another.
                </p>
                <span className="mission2-duration">01:00 · Selection</span>
              </div>
            </article>

            <article>
              <span className="mission2-step">02</span>
              <div>
                <h3>Apply and diagnose</h3>
                <p>
                  Work through the activities and use the available
                  evidence to identify the underlying problem.
                </p>
                <span className="mission2-duration">10:00 · Analysis</span>
              </div>
            </article>
          </div>

          <div className="mission2-action">
            <div>
              <h3>Ready to begin?</h3>
              <p>Your framework selection will shape your analysis.</p>
            </div>

            <PrimaryButton onClick={beginFrameworkSelection}>
              Enter Framework Library
            </PrimaryButton>
          </div>
        </section>

        <aside className="mission2-sidebar">
          <div className="mission2-library-heading">
            <span className="mission2-label">AVAILABLE TOOLKIT</span>
            <h2>10 frameworks.<br />One business challenge.</h2>
          </div>

          <div className="mission2-framework-list">
            {frameworks.map(([name, description], index) => (
              <div className="mission2-framework-item" key={name}>
                <span>{String(index + 1).padStart(2, "0")}</span>
                <div>
                  <strong>{name}</strong>
                  <small>{description}</small>
                </div>
              </div>
            ))}
          </div>

          <div className="mission2-scorecard">
            <div className="mission2-scorecard-heading">
              <span className="mission2-label">MISSION SCORE</span>
              <strong>40 <small>POINTS</small></strong>
            </div>

            {scoreBreakdown.map((item) => (
              <div className="mission2-score-row" key={item.label}>
                <span>{item.label}</span>
                <strong>{item.points}</strong>
              </div>
            ))}
          </div>
        </aside>
      </main>
    </PageLayout>
  );
}

export default Mission2Intro;
