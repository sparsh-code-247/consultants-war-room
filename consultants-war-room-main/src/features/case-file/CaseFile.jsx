
import { useGame } from "../../context/GameContext";
import PageLayout from "../../components/layout/PageLayout";
import PrimaryButton from "../../components/common/PrimaryButton";
import { getActiveScenario } from "../../utils/scenario/getActiveScenario";
import "./CaseFile.css";

function CaseFile() {
  const { gameState, dispatch } = useGame();
  const scenario = getActiveScenario(gameState);

  const client = scenario.clientProfile;
  const metrics = scenario.businessMetrics;
  const situation = scenario.overview.clientSituation;

  function returnToSimulation() {
    dispatch({
      type: "BACK_TO_SIMULATION",
    });
  }

  return (
    <PageLayout className="case-file-page">
      <main className="case-file-container">
        <header className="case-file-header">
          <div>
            <span className="case-file-eyebrow">
              CLIENT REFERENCE
            </span>
            <h1>Case File</h1>
            <p>
              The client background, business context and engagement
              objectives for your consulting assignment.
            </p>
          </div>

          <span className="case-file-confidential">
            CONFIDENTIAL
          </span>
        </header>

        <section className="case-file-profile">
          <div className="case-file-section-label">
            CLIENT PROFILE
          </div>

          <div className="case-file-profile-content">
            <div>
              <h2>{client.name}</h2>
              <p>{client.industry}</p>
            </div>

            <div className="case-file-profile-stats">
              <div>
                <strong>{client.stores}</strong>
                <span>Stores</span>
              </div>

              <div>
                <strong>
                  {client.employees.toLocaleString("en-IN")}
                </strong>
                <span>Employees</span>
              </div>
            </div>
          </div>
        </section>

        <section className="case-file-situation">
          <div className="case-file-section-label">
            BUSINESS SITUATION
          </div>

          <h2>What is happening?</h2>
          <p>{situation}</p>
        </section>

        <section className="case-file-performance">
          <div className="case-file-section-label">
            PERFORMANCE SNAPSHOT
          </div>

          <div className="case-file-performance-heading">
            <h2>Key business indicators</h2>
            <span>{metrics.length} indicators</span>
          </div>

          <div className="case-file-metrics">
            {metrics.map((metric) => (
              <article
                className="case-file-metric"
                key={metric.id || metric.label}
              >
                <span className="case-file-metric-label">
                  {metric.label}
                </span>

                <strong>{metric.value}</strong>

                <span className="case-file-metric-detail">
                  {metric.detail}
                </span>

                {metric.previousValue &&
                  metric.previousValue !== "Baseline" && (
                    <span className="case-file-previous">
                      Previously {metric.previousValue}
                    </span>
                  )}
              </article>
            ))}
          </div>
        </section>

        <footer className="case-file-footer">
          <p>
            Use this case context alongside the Evidence Dossier
            when developing and defending your recommendations.
          </p>

          <PrimaryButton onClick={returnToSimulation}>
            Return to Simulation
          </PrimaryButton>
        </footer>
      </main>
    </PageLayout>
  );
}

export default CaseFile;
