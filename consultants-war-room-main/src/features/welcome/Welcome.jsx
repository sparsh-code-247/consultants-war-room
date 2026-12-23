import { useState } from "react";
import { useGame } from "../../context/GameContext";
import PageLayout from "../../components/layout/PageLayout";
import PrimaryButton from "../../components/common/PrimaryButton";
import StatusBadge from "../../components/common/StatusBadge";
import "./Welcome.css";
import { scenarioIds } from "../../data/scenarioRegistry";

function Welcome() {
  const { gameState, dispatch } = useGame();
const [showRestartOptions, setShowRestartOptions] = useState(false);

function resumeCurrentSession() {
  dispatch({
    type: "RESUME_SESSION",
  });

  setShowRestartOptions(false);
}

function enterWarRoom() {
  if (gameState.session.scenarioId) {
    setShowRestartOptions(true);
    return;
  }

  dispatch({
    type: "SET_SCREEN",
    payload: "teamSetup",
  });
}

function startSelectedRun(mode) {
  const previousScenarioId = gameState.session.scenarioId;

  const availableScenarios = scenarioIds.filter(
    (id) => id !== previousScenarioId
  );

  const scenarioId =
    mode === "new"
      ? availableScenarios[
          Math.floor(Math.random() * availableScenarios.length)
        ]
      : previousScenarioId;

  dispatch({
    type: "RESTART_SESSION",
    payload: {
      mode,
      scenarioId,
    },
  });

  setShowRestartOptions(false);
}

  return (
    <PageLayout
      showNavigation
      onStartGame={enterWarRoom}
      className="welcome-page"
    >
      <section className="welcome-hero">

        <div className="welcome-copy">

          <div className="welcome-eyebrow">
            <span>THE CONSULTING SIMULATION</span>
            <span className="eyebrow-line"></span>
          </div>

          <h1>
            Think like a
            <br />
            consultant.
            <br />
            <em>Decide like a leader.</em>
          </h1>

          <p className="welcome-description">
            Step into the boardroom, analyse real business challenges
            and make decisions that matter.
          </p>

          <div className="welcome-actions">

            <PrimaryButton onClick={enterWarRoom}>
              Enter the War Room
            </PrimaryButton>

            <a href="#experience" className="welcome-secondary-link">
              See How It Works
              <span>→</span>
            </a>

          </div>
        </div>

        <div className="welcome-visual">

          <div className="visual-glow"></div>

          <div className="dashboard-preview">

            <aside className="dashboard-sidebar">
              <span className="sidebar-item active">01</span>
              <span className="sidebar-item">02</span>
              <span className="sidebar-item">03</span>
              <span className="sidebar-item">04</span>
            </aside>

            <div className="dashboard-main">

              <div className="dashboard-heading">
                <div>
                  <h2>Mission Dashboard</h2>
                  <p>Your consulting journey</p>
                </div>

                <StatusBadge status="info" size="small">
                  Preview
                </StatusBadge>
              </div>

              <div className="dashboard-stats">

                <div className="dashboard-stat stat-featured">
                  <p>Current Mission</p>
                  <strong>1 of 3</strong>
                </div>

                <div className="dashboard-stat">
                  <p>Project Budget</p>
                  <strong>₹5 Crore</strong>
                </div>

                <div className="dashboard-stat">
                  <p>Team</p>
                  <strong>5 Members</strong>
                </div>

              </div>

              <div className="dashboard-progress-card">

                <div className="progress-card-heading">
                  <strong>Mission Progress</strong>
                  <span>33%</span>
                </div>

                <div className="preview-progress">
                  <span></span>
                </div>

              </div>

            </div>
          </div>
        </div>

      </section>

      <div id="experience" className="welcome-bottom-space"></div>
      {showRestartOptions && (
  <div className="restart-modal-overlay">
    <div
      className="restart-modal"
      role="dialog"
      aria-modal="true"
      aria-labelledby="restart-modal-title"
    >
      <span className="restart-modal-eyebrow">
        NEW SIMULATION
      </span>

      <h2 id="restart-modal-title">
        How would you like to proceed?
      </h2>

      <p>
        Choose whether to repeat your previous case or begin
        with a different business challenge.
      </p>

{gameState.navigation.homeReturnScreen && (
  <button
    type="button"
    className="restart-option"
    onClick={resumeCurrentSession}
  >
    <span>
      <strong>Resume Current Session</strong>
      <small>Continue from where your team left off.</small>
    </span>
    <span aria-hidden="true">→</span>
  </button>
)}

      <button
        type="button"
        className="restart-option"
        onClick={() => startSelectedRun("same")}
      >
        <span>
          <strong>Restart Same Case</strong>
          <small>Start again with the same case and team.</small>
        </span>
        <span aria-hidden="true">→</span>
      </button>

      <button
        type="button"
        className="restart-option"
        onClick={() => startSelectedRun("new")}
      >
        <span>
          <strong>Start New Case</strong>
          <small>Receive a randomly assigned case from the five available.</small>
        </span>
        <span aria-hidden="true">→</span>
      </button>

      <button
        type="button"
        className="restart-cancel"
        onClick={() => setShowRestartOptions(false)}
      >
        Cancel
      </button>
    </div>
  </div>
)}
    </PageLayout>
  );
}

export default Welcome;
