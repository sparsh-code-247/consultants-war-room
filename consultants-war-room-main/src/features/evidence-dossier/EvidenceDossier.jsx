
import { useState } from "react";
import { useGame } from "../../context/GameContext";
import PageLayout from "../../components/layout/PageLayout";
import PrimaryButton from "../../components/common/PrimaryButton";
import StatusBadge from "../../components/common/StatusBadge";
import { getActiveScenario } from "../../utils/scenario/getActiveScenario";
import "./EvidenceDossier.css";

const EVIDENCE_SECTIONS = [
  { id: "operational", label: "Operations", number: "01" },
  { id: "customer", label: "Customer", number: "02" },
  { id: "employee", label: "Workforce", number: "03" },
  { id: "management", label: "Management", number: "04" },
];

function EvidenceCard({ label, value }) {
  return (
    <article className="dossier-evidence-card">
      <span>{label}</span>
      <p>{value}</p>
    </article>
  );
}

function EvidenceDossier() {
  const { gameState, dispatch } = useGame();
  const [activeIndex, setActiveIndex] = useState(0);

  const scenario = getActiveScenario(gameState);
  const evidence = scenario?.evidence;
  const activeSection = EVIDENCE_SECTIONS[activeIndex];

  const isReferenceMode = Boolean(
    gameState.navigation?.referenceReturnScreen
  );

  if (!evidence) {
    return (
      <PageLayout className="evidence-dossier-page">
        <main className="dossier-workspace">
          <h1>Evidence unavailable</h1>
          <p>The evidence for this scenario could not be loaded.</p>

          {isReferenceMode && (
            <button
              type="button"
              className="dossier-secondary-button"
              onClick={() =>
                dispatch({ type: "BACK_TO_SIMULATION" })
              }
            >
              Return to Simulation
            </button>
          )}
        </main>
      </PageLayout>
    );
  }

  const sectionData = evidence[activeSection.id];

  function returnToSimulation() {
    if (isReferenceMode) {
      dispatch({
        type: "BACK_TO_SIMULATION",
      });
      return;
    }

    dispatch({
      type: "SET_SCREEN",
      payload: "mission1",
    });
  }

  function nextSection() {
    setActiveIndex((current) =>
      Math.min(current + 1, EVIDENCE_SECTIONS.length - 1)
    );
  }

  function previousSection() {
    setActiveIndex((current) =>
      Math.max(current - 1, 0)
    );
  }

  return (
    <PageLayout className="evidence-dossier-page">
      <main className="dossier-workspace">
        <header className="dossier-header">
          <div>
            <StatusBadge status="info">
              Client investigation
            </StatusBadge>

            <h1>Evidence Dossier</h1>

            <p>
              Review the four evidence categories before establishing
              your consulting approach.
            </p>

            {isReferenceMode && (
              <button
                type="button"
                className="dossier-secondary-button"
                onClick={returnToSimulation}
              >
                ← Return to Simulation
              </button>
            )}
          </div>

          <aside className="dossier-client-card">
            <span>CONFIDENTIAL CLIENT MATERIAL</span>

            <strong>{scenario.clientProfile.name}</strong>

            <p>{scenario.clientProfile.industry}</p>

            <div className="dossier-client-stats">
              <div>
                <strong>{scenario.clientProfile.stores}</strong>
                <span>Stores</span>
              </div>

              <div>
                <strong>
                  {scenario.clientProfile.employees.toLocaleString("en-IN")}
                </strong>
                <span>Employees</span>
              </div>
            </div>
          </aside>
        </header>

        <nav
          className="dossier-progress"
          aria-label="Evidence categories"
        >
          {EVIDENCE_SECTIONS.map((section, index) => (
            <button
              key={section.id}
              type="button"
              className={index === activeIndex ? "active" : ""}
              onClick={() => setActiveIndex(index)}
              aria-current={
                index === activeIndex ? "step" : undefined
              }
            >
              <span>{section.number}</span>
              {section.label}
            </button>
          ))}
        </nav>

        <section className="dossier-slide" key={activeSection.id}>
          <div className="dossier-slide-heading">
            <div>
              <span>{`EVIDENCE ${activeSection.number} / 04`}</span>
              <h2>{sectionData.title}</h2>
              <p>Source: {sectionData.source}</p>
            </div>

            <span className="dossier-slide-counter">
              {activeIndex + 1} of 4
            </span>
          </div>

          {activeSection.id === "operational" && (
            <>
              <div className="dossier-card-grid">
                {sectionData.findings.map((item) => (
                  <EvidenceCard
                    key={item.id}
                    label={item.label}
                    value={item.value}
                  />
                ))}
              </div>

              <div className="dossier-management-observation">
                <strong>Management observation</strong>
                <p>{sectionData.managementObservation}</p>
              </div>
            </>
          )}

          {activeSection.id === "customer" && (
            <>
              <div className="dossier-complaint-grid">
                {sectionData.complaintBreakdown.map((item) => (
                  <article
                    key={item.id}
                    className="dossier-complaint-card"
                  >
                    <span>{item.label}</span>
                    <strong>{item.percentage}%</strong>

                    <div className="dossier-bar">
                      <div
                        style={{
                          width: `${item.percentage}%`,
                        }}
                      />
                    </div>
                  </article>
                ))}
              </div>

              <div className="dossier-card-grid">
                {sectionData.additionalFindings.map((item) => (
                  <EvidenceCard
                    key={item.id}
                    label={item.label}
                    value={item.value}
                  />
                ))}
              </div>

              <div className="dossier-management-observation">
                <strong>Management observation</strong>
                <p>{sectionData.managementObservation}</p>
              </div>
            </>
          )}

          {activeSection.id === "employee" && (
            <>
              <div className="dossier-card-grid">
                {sectionData.findings.map((item) => (
                  <EvidenceCard
                    key={item.id}
                    label={item.label}
                    value={item.value}
                  />
                ))}
              </div>

              <div className="dossier-observation-list">
                <h3>Additional observations</h3>

                <ul>
                  {sectionData.additionalObservations.map(
                    (item, index) => (
                      <li key={index}>{item}</li>
                    )
                  )}
                </ul>
              </div>

              <div className="dossier-management-observation">
                <strong>Management observation</strong>
                <p>{sectionData.managementObservation}</p>
              </div>
            </>
          )}

          {activeSection.id === "management" && (
            <>
              <div className="dossier-card-grid">
                {sectionData.findings.map((item) => (
                  <EvidenceCard
                    key={item.id}
                    label={item.label}
                    value={item.value}
                  />
                ))}
              </div>

              <div className="dossier-management-observation">
                <strong>Management observation</strong>
                <p>{sectionData.managementObservation}</p>
              </div>
            </>
          )}
        </section>

        <footer className="dossier-controls">
          <button
            type="button"
            className="dossier-secondary-button"
            onClick={previousSection}
            disabled={activeIndex === 0}
          >
            ← Previous
          </button>

          {activeIndex < EVIDENCE_SECTIONS.length - 1 ? (
            <PrimaryButton onClick={nextSection}>
              Next Evidence Category
            </PrimaryButton>
          ) : (
            <PrimaryButton onClick={returnToSimulation}>
              {isReferenceMode
                ? "Return to Simulation"
                : "Continue to Mission 1"}
            </PrimaryButton>
          )}
        </footer>
      </main>
    </PageLayout>
  );
}

export default EvidenceDossier;
