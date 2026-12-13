import { useGame } from "../../context/GameContext";
import PageLayout from "../../components/layout/PageLayout";
import PrimaryButton from "../../components/common/PrimaryButton";
import StatusBadge from "../../components/common/StatusBadge";
import "./ClientBriefing.css";
import { getActiveScenario } from "../../utils/scenario/getActiveScenario";

function ClientBriefing() {
  const { gameState, dispatch } = useGame();

  const teamName = gameState.session.teamName || "Your consulting team";
  const scenario = getActiveScenario(gameState);

  const businessMetrics = scenario.businessMetrics;
  const clientProfile = scenario.clientProfile;
  const clientSituation = scenario.overview.clientSituation;

  function beginMission() {
    dispatch({
      type: "SET_SCREEN",
      payload: "evidenceDossier",
    });
  }

  return (
    <PageLayout className="client-briefing-page">
      <main className="briefing-container">
        <section className="briefing-intro">
          <div className="briefing-intro-copy">
            <StatusBadge status="info">Client engagement</StatusBadge>

            <h1>
              The business is
              <br />
              <em>at a crossroads.</em>
            </h1>

            <p>
              Welcome, {teamName}. {clientSituation}
            </p>
          </div>

          <div className="briefing-client-panel">
            <span className="client-panel-label">YOUR CLIENT</span>
            <h2>{clientProfile.name}</h2>
            <p>{clientProfile.industry}</p>

            <div className="client-panel-stats">
              <div>
                <strong>{clientProfile.stores}</strong>
                <span>Stores</span>
              </div>
              <div>
                <strong>
                  {clientProfile.employees.toLocaleString("en-IN")}
                </strong>
                <span>Employees</span>
              </div>
            </div>
          </div>
        </section>

        <section className="briefing-performance">
          <div className="briefing-section-heading">
            <div>
              <span className="briefing-section-label">THE SITUATION</span>
              <h2>Five signals. One business problem.</h2>
            </div>
            <p>Current performance indicators</p>
          </div>

          <div className="performance-grid">
            {businessMetrics.map((metric) => (
              <article className="performance-card" key={metric.label}>
                <span className="performance-label">{metric.label}</span>
                <strong className="performance-value">{metric.value}</strong>
                <span className="performance-detail">{metric.detail}</span>
              </article>
            ))}
          </div>
        </section>

        <section className="briefing-challenge">
          <div className="challenge-copy">
            <span className="briefing-section-label">YOUR ENGAGEMENT</span>
            <h2>What would you do if you were the consultant?</h2>
            <p>
              Diagnose the underlying business issues, select the
              right consulting frameworks, make strategic decisions
              and present recommendations that address the client's
              challenges.
            </p>
          </div>

          <div className="challenge-deliverables">
            <h3>Your team will need to</h3>

            <div className="deliverable-item">
              <span>01</span>
              <p>Understand the client and establish your approach.</p>
            </div>

            <div className="deliverable-item">
              <span>02</span>
              <p>Select frameworks and diagnose the business problems.</p>
            </div>

            <div className="deliverable-item">
              <span>03</span>
              <p>Allocate resources and defend your decisions.</p>
            </div>
          </div>
        </section>

        <section className="briefing-bottom">
          <div>
            <h2>Ready to investigate?</h2>
            <p>Review the client evidence before beginning your engagement.</p>
          </div>

          <PrimaryButton onClick={beginMission}>
            Open Evidence Dossier
          </PrimaryButton>
        </section>
      </main>
    </PageLayout>
  );
}

export default ClientBriefing;
