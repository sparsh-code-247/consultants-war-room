import { useEffect, useState } from "react";
import { useGame } from "../../context/GameContext";
import { frameworkRegistry } from "../../data/frameworkRegistry";
import PageLayout from "../../components/layout/PageLayout";
import { useTimer } from "../../hooks/useTimer";
import { getActiveScenarioId } from "../../utils/scenario/getActiveScenario";
import { scoreFrameworkActivity } from "../../utils/scoring/scoringEngine";
import "./FrameworkActivities.css";
import {
  activityConfig as meceProgressConfig,
} from "./mece/meceConfig";

import {
  activityConfig as fishboneProgressConfig,
} from "./fishbone/fishboneConfig";

import {
  activityConfig as paretoProgressConfig,
} from "./pareto";

import {
  activityConfig as ansoffProgressConfig,
} from "./ansoff/ansoffConfig";

import {
  activityConfig as bmcProgressConfig,
} from "./bmc/bmcConfig";

import {
  activityConfig as pdcaProgressConfig,
} from "./pdca/pdcaConfig";

import {
  activityConfig as raciProgressConfig,
} from "./raci/raciConfig";

import {
  activityConfig as valueDriverTreeProgressConfig,
} from "./value-driver-tree/valueDriverTreeConfig";

import {
  activityConfig as scqaProgressConfig,
} from "./scqa/scqaConfig";

import {
  activityConfig as changeReadinessProgressConfig,
} from "./change-readiness/changeReadinessConfig";

const ACTIVITY_CONFIGS = {
  mece: meceProgressConfig,
  fishbone: fishboneProgressConfig,
  pareto: paretoProgressConfig,
  ansoff: ansoffProgressConfig,
  bmc: bmcProgressConfig,
  pdca: pdcaProgressConfig,
  raci: raciProgressConfig,
  valueDriverTree: valueDriverTreeProgressConfig,
  scqa: scqaProgressConfig,
  changeReadiness: changeReadinessProgressConfig,
};

import MECEActivity from "./mece/MECEActivity";
import FishboneActivity from "./fishbone/FishboneActivity";
import ParetoActivity from "./pareto/ParetoActivity";
import AnsoffActivity from "./ansoff/AnsoffActivity";
import BMCActivity from "./bmc/BMCActivity";
import PDCAActivity from "./pdca/PDCAActivity";
import RACIActivity from "./raci/RACIActivity";
import ValueDriverTreeActivity from "./value-driver-tree/ValueDriverTreeActivity";
import SCQAActivity from "./scqa/SCQAActivity";
import ChangeReadinessActivity from "./change-readiness/ChangeReadinessActivity";

const ACTIVITY_COMPONENTS = {
  mece: MECEActivity,
  fishbone: FishboneActivity,
  pareto: ParetoActivity,
  ansoff: AnsoffActivity,
  bmc: BMCActivity,
  pdca: PDCAActivity,
  raci: RACIActivity,
  valueDriverTree: ValueDriverTreeActivity,
  scqa: SCQAActivity,
  changeReadiness: ChangeReadinessActivity,
};

function FrameworkActivities() {
  const { gameState, dispatch } = useGame();

  // Ten minutes for the complete framework activity.
  const timerData = useTimer("frameworkActivities", 600);

  const selectedIds = gameState.frameworks.selected || [];

  const frameworks = selectedIds
    .map((id) => frameworkRegistry.find((item) => item.id === id))
    .filter(Boolean);

  const [activeFrameworkIndex, setActiveFrameworkIndex] = useState(0);
  const [validationError, setValidationError] = useState("");
  const [showTimeUp, setShowTimeUp] = useState(false);

  const currentFramework = frameworks[activeFrameworkIndex];
  const currentFrameworkId = currentFramework?.id;

  const currentActivityState = currentFrameworkId
    ? gameState.frameworks.activities[currentFrameworkId] || {}
    : {};

    useEffect(() => {
  window.scrollTo({
    top: 0,
    left: 0,
    behavior: "auto",
  });
}, [activeFrameworkIndex, currentStage]);

  const savedAnswers = currentActivityState.answers || {};

  const isSubmitted = currentActivityState.submitted === true;
  const practicalSubmitted =
    currentActivityState.practicalSubmitted === true;

  const currentStage = practicalSubmitted ? "questions" : "practical";
  const scenarioId = getActiveScenarioId(gameState);

const currentProgressConfig = ACTIVITY_CONFIGS[currentFrameworkId];

const currentProgress = currentProgressConfig?.getProgress
  ? currentProgressConfig.getProgress(
      savedAnswers,
      scenarioId,
      currentStage
    )
  : null;

const stageIsComplete = currentProgress?.completed === true;

  const isLocked = isSubmitted || timerData.isExpired;
  useEffect(() => {
  if (timerData.isExpired) {
    setShowTimeUp(true);
  }
}, [timerData.isExpired]);

  const practicalLocked = isLocked || practicalSubmitted;

  const submittedCount = selectedIds.filter(
    (frameworkId) =>
      gameState.frameworks.activities[frameworkId]?.submitted === true
  ).length;

  const allActivitiesSubmitted =
    selectedIds.length > 0 &&
    submittedCount === selectedIds.length;

  const ActivityComponent = currentFrameworkId
    ? ACTIVITY_COMPONENTS[currentFrameworkId]
    : null;

  function saveAnswers(partialAnswers) {
  if (!currentFrameworkId || isLocked) {
    return;
  }

  setValidationError("");

  dispatch({
    type: "SAVE_ACTIVITY_ANSWERS",
    payload: {
      frameworkId: currentFrameworkId,
      answers: partialAnswers,
    },
  });
}

  function submitPracticalActivity() {
  if (
    !currentFrameworkId ||
    practicalLocked ||
    isSubmitted
  ) {
    return;
  }

  if (!currentProgressConfig?.getProgress) {
    setValidationError(
      "Progress validation is unavailable for this framework."
    );
    return;
  }

  if (!stageIsComplete) {
    setValidationError(
      `Complete all required practical responses before submitting. Progress: ${
        currentProgress?.answered ?? 0
      } / ${currentProgress?.total ?? 0}.`
    );
    return;
  }

  setValidationError("");

  dispatch({
    type: "SUBMIT_ACTIVITY_STAGE",
    payload: {
      frameworkId: currentFrameworkId,
      stage: "practical",
    },
  });
}

  function submitQuestions() {
  if (
    !currentFrameworkId ||
    isLocked ||
    !practicalSubmitted
  ) {
    return;
  }

  if (!currentProgressConfig?.getProgress) {
    setValidationError(
      "Progress validation is unavailable for this framework."
    );
    return;
  }

  if (!stageIsComplete) {
    setValidationError(
      `Complete all required questions before submitting. Progress: ${
        currentProgress?.answered ?? 0
      } / ${currentProgress?.total ?? 0}.`
    );
    return;
  }

  setValidationError("");

  const score = scoreFrameworkActivity(
    currentFrameworkId,
    savedAnswers,
    scenarioId
  );

  dispatch({
    type: "SUBMIT_ACTIVITY",
    payload: {
      frameworkId: currentFrameworkId,
      score,
    },
  });
}

  function goToFramework(index) {
    if (index < 0 || index >= frameworks.length) {
      return;
    }

    // Participants cannot skip an unfinished framework.
    const currentFrameworkComplete = isSubmitted;

    if (!currentFrameworkComplete && index > activeFrameworkIndex) {
      return;
    }
    
    setValidationError("");
    setActiveFrameworkIndex(index);
  }

  function finishMission2() {
    if (!allActivitiesSubmitted) {
      return;
    }

    dispatch({
      type: "SET_SCREEN",
      payload: "finalDiagnosis",
    });
  }

  
if (frameworks.length === 0) {
  return (
    <PageLayout>
      <main className="framework-activities-page">
        {showTimeUp && (
  <div className="fa-timeup-overlay">
    <div className="fa-timeup-card">
      <span>TIME EXPIRED</span>
      <h2>Framework activities completed.</h2>
      <p>
        Your saved responses have been submitted.
        Unfinished activities have received the applicable
        automatic score. Continue to your final diagnosis.
      </p>
      <button
        type="button"
        className="fa-primary-button"
        onClick={() =>
          dispatch({
            type: "SET_SCREEN",
            payload: "finalDiagnosis",
          })
        }
      >
        Continue to Final Diagnosis
      </button>
    </div>
  </div>
)}
        <h1>No frameworks selected</h1>
        <p>
          No frameworks were selected before the timer expired.
          Framework application marks will be zero. You can
          continue to the final diagnosis.
        </p>

        <button
          type="button"
          className="fa-primary-button"
          onClick={() =>
            dispatch({
              type: "SET_SCREEN",
              payload: "finalDiagnosis",
            })
          }
        >
          Continue to Final Diagnosis
        </button>
      </main>
    </PageLayout>
  );
}
  

  if (!ActivityComponent) {
    return (
      <PageLayout>
        <main className="framework-activities-page">
          <h1>Activity unavailable</h1>
          <p>
            The activity component for {currentFramework?.name} could not
            be loaded.
          </p>
        </main>
      </PageLayout>
    );
  }

  return (
    <PageLayout>
      <main className="framework-activities-page">
        <header className="fa-header">
          <div className="fa-eyebrow">
            MISSION 02 · FRAMEWORK APPLICATION
          </div>

          <div className="fa-heading-row">
            <div>
              <h1>Framework Activities</h1>
              <p>
                Apply your selected consulting frameworks to the
                client's business situation.
              </p>
            </div>

            <div className="fa-progress-card">
              <span>Frameworks submitted</span>
              <strong>
                {submittedCount} / {selectedIds.length}
              </strong>
            </div>
          </div>
        </header>

        <div
          className={`fa-timer-card ${
            timerData.isWarning ? "warning" : ""
          }`}
        >
          <span>TIME REMAINING</span>
          <strong>{timerData.formattedTime}</strong>
        </div>

        {timerData.isWarning && !timerData.isExpired && (
          <div className="fa-timer-warning">
            30 seconds remaining. Finalise your responses.
          </div>
        )}

        {timerData.isExpired && (
          <div className="fa-timer-expired">
            Time is up. Your saved responses are locked.
          </div>
        )}

        <nav className="fa-framework-tabs" aria-label="Selected frameworks">
          {frameworks.map((framework, index) => {
            const activityState =
              gameState.frameworks.activities[framework.id] || {};

            const submitted = activityState.submitted === true;
            const isActive = activeFrameworkIndex === index;

            return (
              <button
                key={framework.id}
                type="button"
                className={`fa-framework-tab ${
                  isActive ? "active" : ""
                } ${submitted ? "submitted" : ""}`}
                onClick={() => goToFramework(index)}
                disabled={index > activeFrameworkIndex && !isSubmitted}
                aria-current={isActive ? "step" : undefined}
              >
                <span className="fa-tab-number">
                  {String(index + 1).padStart(2, "0")}
                </span>

                <span>{framework.name}</span>

                {submitted && (
                  <span className="fa-tab-status">Completed</span>
                )}
              </button>
            );
          })}
        </nav>

        <section className="fa-activity-card">
          <div className="fa-activity-topline">
            <span>
              FRAMEWORK {activeFrameworkIndex + 1} OF {frameworks.length}
            </span>

            <span>
              {isSubmitted
                ? "COMPLETED"
                : currentStage === "practical"
                  ? "STEP 1 OF 2"
                  : "STEP 2 OF 2"}
            </span>
          </div>

          <h2>{currentFramework.name}</h2>

          <p className="fa-framework-description">
            {currentFramework.description}
          </p>

          <div className="fa-stage-indicator">
            <div className={practicalSubmitted ? "complete" : "active"}>
              <span>01</span>
              <div>
                <strong>Practical Activity</strong>
                <small>
                  {practicalSubmitted ? "Completed" : "In progress"}
                </small>
              </div>
            </div>

            <div
              className={
                isSubmitted
                  ? "complete"
                  : practicalSubmitted
                    ? "active"
                    : ""
              }
            >
              <span>02</span>
              <div>
                <strong>Questions & Analysis</strong>
                <small>
                  {isSubmitted
                    ? "Completed"
                    : practicalSubmitted
                      ? "In progress"
                      : "Locked"}
                </small>
              </div>
            </div>
          </div>

          <div className="fa-activity-content">
            <ActivityComponent
              key={currentFrameworkId}
              frameworkId={currentFrameworkId}
              answers={savedAnswers}
              isLocked={
                isLocked ||
                (currentStage === "practical" && practicalSubmitted)
              }
              stage={currentStage}
              onSaveAnswers={saveAnswers}
            />
            {currentProgress && (
  <div className="fa-progress-card">
    <span>Current stage progress</span>
    <strong>
      {currentProgress.answered} / {currentProgress.total}
    </strong>
  </div>
)}

{validationError && (
  <p className="fa-validation-error" role="alert">
    {validationError}
  </p>
)}
          </div>

          <div className="fa-stage-controls">
            <span className="fa-save-status">
              {isSubmitted
                ? "Framework completed and locked"
                : practicalSubmitted
                  ? "Practical activity submitted. Complete Step 2."
                  : "Your responses are saved automatically"}
            </span>

            {!practicalSubmitted ? (
              <button
                type="button"
                className="fa-primary-button"
                onClick={submitPracticalActivity}
                disabled={isLocked}
              >
                Submit Activity →
              </button>
            ) : (
              <button
                type="button"
                className="fa-primary-button"
                onClick={submitQuestions}
                disabled={isLocked || isSubmitted}
              >
                {isSubmitted ? "Framework Submitted" : "Submit Questions →"}
              </button>
            )}
          </div>
        </section>

        <footer className="fa-bottom-controls">
          <button
            type="button"
            className="fa-secondary-button"
            onClick={() => goToFramework(activeFrameworkIndex - 1)}
            disabled={activeFrameworkIndex === 0}
          >
            Previous Framework
          </button>

          {activeFrameworkIndex < frameworks.length - 1 ? (
            <button
              type="button"
              className="fa-primary-button"
              onClick={() => goToFramework(activeFrameworkIndex + 1)}
              disabled={!isSubmitted}
            >
              Next Framework →
            </button>
          ) : (
            <button
              type="button"
              className="fa-finish-button"
              onClick={finishMission2}
              disabled={!allActivitiesSubmitted}
            >
              Complete Mission 2 →
            </button>
          )}
        </footer>
      </main>
    </PageLayout>
  );
}

export default FrameworkActivities;
