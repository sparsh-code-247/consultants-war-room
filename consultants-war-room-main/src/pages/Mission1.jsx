import { useState } from "react";
import { useGame } from "../context/GameContext";
import PageLayout from "../components/layout/PageLayout";
import PrimaryButton from "../components/common/PrimaryButton";
import StatusBadge from "../components/common/StatusBadge";
import { useTimer } from "../hooks/useTimer";
import "./Mission1.css";

const specialisations = [
  {
    id: "strategy",
    title: "Strategy Consultant",
    description:
      "Focuses on growth, competitive positioning, strategic direction and long-term business performance.",
  },
  {
    id: "operations",
    title: "Operations Consultant",
    description:
      "Focuses on process efficiency, inventory, supply chain, cost control and operational performance.",
  },
  {
    id: "people",
    title: "People & Organisation Consultant",
    description:
      "Focuses on workforce effectiveness, organisational structure, employee experience and change.",
  },
  {
    id: "finance",
    title: "Financial Consultant",
    description:
      "Focuses on financial performance, profitability, investment priorities and resource allocation.",
  },
];


const clientManagementQuestions = [
  {
    id: "clientCommunication",
    title: "The client wants immediate answers",
    scenario:
      "The RetailMax leadership team expects your team to identify the exact cause of declining performance during the first meeting. However, you have only reviewed the initial information.",
    question: "How should you respond?",
    options: [
      {
        id: "promise",
        label: "Commit to a final explanation before reviewing the available evidence.",
        description: "Provide immediate certainty despite the limited information.",
      },
      {
        id: "evidence",
        label: "Share preliminary findings and identify what still requires validation.",
        description: "Communicate transparently without overstating conclusions.",
      },
      {
        id: "delay",
        label: "Withhold all observations until the complete analysis is finished.",
        description: "Avoid discussing findings before the investigation concludes.",
      },
    ],
  },
  {
    id: "scopeConflict",
    title: "The engagement starts expanding",
    scenario:
      "The client begins requesting additional analysis on new business areas that were not part of the original engagement. Your team is already working against a tight deadline.",
    question: "What is the most appropriate action?",
    options: [
      {
        id: "accept",
        label: "Include every new request without changing the existing engagement plan.",
        description: "Accommodate the client without revisiting agreed deliverables.",
      },
      {
        id: "reject",
        label: "Decline all additional requests and continue with the agreed scope.",
        description: "Protect the existing timeline without reviewing new priorities.",
      },
      {
        id: "clarify",
        label: "Assess the requests and agree on changes to scope and resources.",
        description: "Discuss their value and implications for delivery.",
      },
    ],
  },
  {
    id: "dataRequest",
    title: "The client challenges your findings",
    scenario:
      "A senior RetailMax manager disagrees with an early observation from your team and asks you to remove it from the presentation. The evidence supporting the observation has not yet been fully validated.",
    question: "How should your team handle this?",
    options: [
      {
        id: "remove",
        label: "Remove the observation without conducting further validation.",
        description: "Avoid disagreement by excluding the disputed finding.",
      },
      {
        id: "defend",
        label: "Present the observation as final despite incomplete supporting evidence.",
        description: "Maintain the original position without further review.",
      },
      {
        id: "validate",
        label: "Recheck the evidence and communicate the verified findings transparently.",
        description: "Separate confirmed facts from assumptions and revise if needed.",
      },
    ],
  },
];


const engagementOptions = [
  {
    id: "diagnostic",
    title: "Diagnostic engagement",
    description:
      "Investigate the underlying causes of the performance issues before recommending major changes.",
  },
  {
    id: "implementation",
    title: "Implementation engagement",
    description:
      "Begin implementing solutions immediately across the business.",
  },
  {
    id: "advisory",
    title: "Advisory engagement",
    description:
      "Provide periodic recommendations to leadership without conducting a structured diagnosis.",
  },
  {
    id: "audit",
    title: "Audit-style engagement",
    description:
      "Review existing performance and document the areas where the business is falling short.",
  },
];

function Mission1() {
  const { gameState, dispatch } = useGame();
  const savedAnswers = gameState.mission1 || {};

  const timerData = useTimer("mission1", 180);

  const isSubmitted =
    Boolean(savedAnswers.submitted) ||
    (gameState.navigation.submittedScreens || []).includes("mission1");

  const isTimeUp =
    timerData.isExpired ||
    gameState.timer?.timeUpBlock === "mission1";

  const isLocked = isSubmitted || isTimeUp;

  const [specialisation, setSpecialisation] = useState(
    savedAnswers.specialisation || ""
  );

  const [clientManagement, setClientManagement] = useState(
    savedAnswers.clientManagement || {}
  );

  const [engagementSetup, setEngagementSetup] = useState(
    savedAnswers.engagementSetup || ""
  );

  const [activeSection, setActiveSection] = useState(0);
  const [error, setError] = useState("");

  const sections = [
    "Specialisation",
    "Client Management",
    "Engagement Setup",
  ];

  function saveAnswers(updatedAnswers = {}) {
    if (isLocked) return;

    dispatch({
      type: "UPDATE_MISSION1",
      payload: {
        specialisation,
        clientManagement,
        engagementSetup,
        ...updatedAnswers,
      },
    });
  }

  function chooseSpecialisation(value) {
    if (isLocked) return;
    setSpecialisation(value);
    setError("");
    saveAnswers({ specialisation: value });
  }

  function chooseClientAnswer(questionId, value) {
    if (isLocked) return;

    const updatedClientManagement = {
      ...clientManagement,
      [questionId]: value,
    };

    setClientManagement(updatedClientManagement);
    setError("");

    saveAnswers({
      clientManagement: updatedClientManagement,
    });
  }

  function chooseEngagement(value) {
    if (isLocked) return;
    setEngagementSetup(value);
    setError("");
    saveAnswers({ engagementSetup: value });
  }

  function sectionComplete(sectionIndex) {
    if (sectionIndex === 0) {
      return Boolean(specialisation);
    }

    if (sectionIndex === 1) {
      return clientManagementQuestions.every((question) =>
        Boolean(clientManagement[question.id])
      );
    }

    return Boolean(engagementSetup);
  }

  function goToSection(index) {
    if (isLocked) return;

    if (index > activeSection && !sectionComplete(activeSection)) {
      setError("Please complete this section before continuing.");
      return;
    }

    setError("");
    setActiveSection(index);
  }

  function submitMission() {
    if (isLocked) return;

    const allComplete =
      Boolean(specialisation) &&
      clientManagementQuestions.every((question) =>
        Boolean(clientManagement[question.id])
      ) &&
      Boolean(engagementSetup);

    if (!allComplete) {
      setError("Complete all three sections before submitting your engagement.");
      return;
    }

    dispatch({
      type: "UPDATE_MISSION1",
      payload: {
        specialisation,
        clientManagement,
        engagementSetup,
        submitted: true,
      },
    });

    dispatch({
      type: "SUBMIT_SCREEN",
      payload: "mission1",
    });

    dispatch({
      type: "SET_SCREEN",
      payload: "mission2Intro",
    });
  }

  function continueAfterTimeout() {
    dispatch({
      type: "SET_SCREEN",
      payload: "mission2Intro",
    });
  }

  function goBack() {
    if (isLocked) return;

    dispatch({
      type: "SET_SCREEN",
      payload: "evidenceDossier",
    });
  }

  const timerStyle = {
    padding: "14px 18px",
    marginBottom: "22px",
    borderRadius: "12px",
    display: "flex",
    justifyContent: "space-between",
    alignItems: "center",
    gap: "12px",
    background: timerData.isWarning ? "#fff1d6" : "#edf3ef",
    color: timerData.isWarning ? "#8a5700" : "#28543e",
    border: `1px solid ${timerData.isWarning ? "#e6b65b" : "#c9d9ce"}`,
    fontWeight: 600,
  };

  return (
    <PageLayout className="mission1-page">
      <main className="mission1-container">
        {/* Timer */}
        {!isSubmitted && (
          <div style={timerStyle} role="timer" aria-live="polite">
            <span>Time remaining</span>
            <strong style={{ fontSize: "1.35rem", fontVariantNumeric: "tabular-nums" }}>
              {timerData.formattedTime}
            </strong>
          </div>
        )}

        {/* Time-up confirmation */}
        {isTimeUp && (
          <div
            role="alert"
            style={{
              padding: "20px",
              marginBottom: "24px",
              borderRadius: "12px",
              background: "#fff0eb",
              border: "1px solid #e4a08c",
              color: "#8b3825",
            }}
          >
            <strong>Time is up!</strong>
            <p>
              Your saved engagement decisions have been submitted.
              Incomplete sections will remain unanswered.
            </p>
            <PrimaryButton onClick={continueAfterTimeout} icon="→">
              Continue
            </PrimaryButton>
          </div>
        )}

        <header className="mission1-header">
          <div>
            <StatusBadge status="info">Mission 01 · Client Engagement</StatusBadge>

            <h1>
              Establish the
              <br />
              <em>engagement.</em>
            </h1>

            <p>
              Before analysing the business, establish how your team
              will approach the client, manage the relationship and
              structure the engagement.
            </p>
          </div>

          <aside className="mission1-overview-card">
            <span className="mission1-overview-label">ENGAGEMENT OVERVIEW</span>
            <strong>RetailMax India</strong>
            <p>Initial consulting engagement</p>

            <div className="mission1-overview-stats">
              <div>
                <strong>03</strong>
                <span>Decisions</span>
              </div>
              <div>
                <strong>15</strong>
                <span>Total points</span>
              </div>
            </div>
          </aside>
        </header>

        <nav className="mission1-section-nav">
          {sections.map((section, index) => (
            <button
              key={section}
              type="button"
              className={`mission1-nav-item ${
                activeSection === index ? "active" : ""
              } ${sectionComplete(index) ? "completed" : ""}`}
              onClick={() => goToSection(index)}
              disabled={isLocked}
            >
              <span className="mission1-nav-number">
                {String(index + 1).padStart(2, "0")}
              </span>
              <span>{section}</span>
              {sectionComplete(index) && (
                <span className="mission1-nav-check">✓</span>
              )}
            </button>
          ))}
        </nav>

        <section className="mission1-content">
          {/* Section 1 */}
          {activeSection === 0 && (
            <div className="mission1-section">
              <div className="mission1-section-heading">
                <span className="mission1-eyebrow">DECISION 01</span>
                <h2>Who should lead this engagement?</h2>
                <p>
                  RetailMax is facing several interconnected performance
                  challenges. Your team must establish the consulting
                  perspective that should lead the initial engagement.
                </p>
              </div>

              <div className="mission1-option-grid">
                {specialisations.map((option) => (
                  <button
                    type="button"
                    key={option.id}
                    className={`mission1-option-card ${
                      specialisation === option.id ? "selected" : ""
                    }`}
                    onClick={() => chooseSpecialisation(option.id)}
                    disabled={isLocked}
                  >
                    <span className="mission1-option-radio">
                      {specialisation === option.id ? "✓" : ""}
                    </span>
                    <h3>{option.title}</h3>
                    <p>{option.description}</p>
                  </button>
                ))}
              </div>
            </div>
          )}

          {/* Section 2 */}
          {activeSection === 1 && (
            <div className="mission1-section">
              <div className="mission1-section-heading">
                <span className="mission1-eyebrow">DECISION 02</span>
                <h2>Manage the client relationship.</h2>
                <p>
                  Consulting requires sound judgement, transparent
                  communication and the ability to manage expectations.
                  Respond to each situation as your engagement unfolds.
                </p>
              </div>

              <div className="mission1-client-questions">
                {clientManagementQuestions.map((question, index) => (
                  <article className="mission1-client-question" key={question.id}>
                    <div className="mission1-question-header">
                      <span>
                        SITUATION {String(index + 1).padStart(2, "0")}
                      </span>
                      <h3>{question.title}</h3>
                    </div>

                    <p className="mission1-scenario">{question.scenario}</p>
                    <h4>{question.question}</h4>

                    <div className="mission1-answer-options">
                      {question.options.map((option) => (
                        <button
                          type="button"
                          key={option.id}
                          className={`mission1-answer-option ${
                            clientManagement[question.id] === option.id
                              ? "selected"
                              : ""
                          }`}
                          onClick={() =>
                            chooseClientAnswer(question.id, option.id)
                          }
                          disabled={isLocked}
                        >
                          <span className="mission1-answer-indicator">
                            {clientManagement[question.id] === option.id
                              ? "✓"
                              : ""}
                          </span>

                          <div>
                            <strong>{option.label}</strong>
                            <p>{option.description}</p>
                          </div>
                        </button>
                      ))}
                    </div>
                  </article>
                ))}
              </div>
            </div>
          )}

          {/* Section 3 */}
          {activeSection === 2 && (
            <div className="mission1-section">
              <div className="mission1-section-heading">
                <span className="mission1-eyebrow">DECISION 03</span>
                <h2>How should you structure the engagement?</h2>
                <p>
                  The client wants to improve performance quickly.
                  Your team must decide how to begin the consulting
                  assignment given the limited information currently available.
                </p>
              </div>

              <div className="mission1-engagement-grid">
                {engagementOptions.map((option) => (
                  <button
                    type="button"
                    key={option.id}
                    className={`mission1-engagement-option ${
                      engagementSetup === option.id ? "selected" : ""
                    }`}
                    onClick={() => chooseEngagement(option.id)}
                    disabled={isLocked}
                  >
                    <span className="mission1-option-radio">
                      {engagementSetup === option.id ? "✓" : ""}
                    </span>
                    <h3>{option.title}</h3>
                    <p>{option.description}</p>
                  </button>
                ))}
              </div>
            </div>
          )}

          {error && (
            <p className="mission1-error" role="alert">
              {error}
            </p>
          )}

          <footer className="mission1-section-footer">
            {!isLocked && (
              <button
                type="button"
                className="mission1-secondary-button"
                onClick={goBack}
              >
                ← Exit engagement
              </button>
            )}

            <div className="mission1-footer-actions">
              {activeSection > 0 && !isLocked && (
                <button
                  type="button"
                  className="mission1-secondary-button"
                  onClick={() => goToSection(activeSection - 1)}
                >
                  Previous
                </button>
              )}

              {activeSection < 2 && !isLocked && (
                <PrimaryButton
                  onClick={() => goToSection(activeSection + 1)}
                  icon="→"
                >
                  Continue
                </PrimaryButton>
              )}

              {activeSection === 2 && !isLocked && (
                <PrimaryButton onClick={submitMission} icon="→">
                  Submit Engagement
                </PrimaryButton>
              )}
            </div>
          </footer>
        </section>

        {isSubmitted && (
          <section className="mission1-submitted-notice">
            <strong>Engagement submitted</strong>
            <p>Your team's decisions have been recorded.</p>
          </section>
        )}
      </main>
    </PageLayout>
  );
}

export default Mission1;