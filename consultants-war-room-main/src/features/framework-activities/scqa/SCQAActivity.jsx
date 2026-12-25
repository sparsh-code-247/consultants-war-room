import { useGame } from "../../../context/GameContext";
import { useMemo } from "react";
import { getActiveScenarioId } from "../../../utils/scenario/getActiveScenario";
import { SCQA_PARTS, getScqaCase } from "./scqaConfig";
import "./SCQAActivity.css";

function shuffleForSession(items, seed) {
  let hash = 0;

  for (let i = 0; i < seed.length; i++) {
    hash = (hash * 31 + seed.charCodeAt(i)) >>> 0;
  }

  return [...items].sort((a, b) => {
    const score = (id) => {
      let value = hash;

      for (let i = 0; i < id.length; i++) {
        value = (value * 31 + id.charCodeAt(i)) >>> 0;
      }

      return value;
    };

    return score(a.id) - score(b.id);
  });
}

export default function SCQAActivity({
  frameworkId = "scqa",
  answers = {},
  isLocked = false,
  onSaveAnswers,
  stage = "practical",
}) {
  const { gameState } = useGame();
  const scenarioId = getActiveScenarioId(gameState);
  const scenario = getScqaCase(scenarioId);

  const activities = scenario?.activities || [];

  const sessionSeed = [
    gameState.session?.sessionId ||
      gameState.session?.startedAt ||
      "session",
    scenarioId,
  ].join("-");

  const shuffledActivities = useMemo(
    () =>
      activities.map((activity) => ({
        ...activity,
        cards: shuffleForSession(
          activity.cards,
          `${sessionSeed}-${activity.id}`
        ),
      })),
    [activities, sessionSeed]
  );

  if (!scenario) {
    return (
      <section className="scqa-activity">
        <p className="scqa-empty">
          No scenario is currently available.
        </p>
      </section>
    );
  }

  const narratives = scenario.narratives || [];
  const updateActivityAnswer = (activityId, cardId, value) => {
    if (isLocked || !onSaveAnswers) return;

    onSaveAnswers({
      [activityId]: {
        ...(answers[activityId] || {}),
        [cardId]: value,
      },
    });
  };

  const updateNarrative = (index) => {
    if (isLocked || !onSaveAnswers) return;
    onSaveAnswers({ narrativeChoice: index });
  };

  const isValidPart = (value) =>
    SCQA_PARTS.some((part) => part.id === value);

  const getActivityProgress = (activity) => {
    const responses = answers[activity.id] || {};

    return activity.cards.filter(
      (card) => isValidPart(responses[card.id])
    ).length;
  };

  const practicalAnswered = activities.reduce(
    (total, activity) => total + getActivityProgress(activity),
    0
  );

  const practicalTotal = activities.reduce(
    (total, activity) => total + activity.cards.length,
    0
  );

  const practicalComplete = practicalAnswered === practicalTotal;

  const hasNarrative =
    Number.isInteger(answers.narrativeChoice) &&
    answers.narrativeChoice >= 0 &&
    answers.narrativeChoice < narratives.length;

  const renderActivity = (activity, index) => {
    const activityId = activity.id;
    const activityAnswers = answers[activityId] || {};
    const answeredCount = getActivityProgress(activity);

    return (
      <div className="scqa-practical-activity" key={activityId}>
        <div className="scqa-instructions">
          <strong>
            Activity {index + 1} — {activity.title}
          </strong>

          <p>{activity.instructions}</p>
        </div>

        <div className="scqa-sequence">
          {activity.cards.map((card) => (
            <article className="scqa-card" key={card.id}>
              <div className="scqa-card-content">
                <p>{card.text}</p>
              </div>

              <label className="scqa-position">
                <span>Identify the SCQA element</span>

                <select
                  value={activityAnswers[card.id] || ""}
                  disabled={isLocked}
                  onChange={(event) =>
                    updateActivityAnswer(
                      activityId,
                      card.id,
                      event.target.value
                    )
                  }
                >
                  <option value="">Select an element</option>

                  {SCQA_PARTS.map((part) => (
                    <option key={part.id} value={part.id}>
                      {part.label}
                    </option>
                  ))}
                </select>
              </label>
            </article>
          ))}
        </div>

        <footer className="scqa-progress">
          <span>
            {answeredCount} / {activity.cards.length} statements classified
          </span>
        </footer>
      </div>
    );
  };

  return (
    <section className="scqa-activity">
      <header className="scqa-header">
        <div>
          <span className="scqa-eyebrow">CONSULTING TOOLKIT</span>
          <h2>Build the consulting narrative</h2>
          <p>
            Structure the client's situation into a clear and logical
            consulting narrative.
          </p>
        </div>

        <span className="scqa-case-label">{scenario.title}</span>
      </header>

      {stage === "practical" ? (
        <>
          <div className="scqa-instructions">
            <strong>Practical Activity — Identify the SCQA elements</strong>

            <p>
              Read each statement and classify it as Situation,
              Complication, Question or Answer. Complete both activities
              using the information provided in the case.
            </p>
          </div>

          {shuffledActivities.map((activity, index) =>
  renderActivity(activity, index)
)}

          <footer className="scqa-progress">
            <span>
              Overall practical progress: {practicalAnswered} / {practicalTotal}
            </span>
          </footer>

          {practicalComplete && (
            <p className="scqa-progress" role="status">
              All statements have been classified. You can proceed
              to the narrative-selection stage.
            </p>
          )}
        </>
      ) : (
        <>
          <div className="scqa-instructions">
            <strong>
              Questions & Analysis — Select the strongest narrative
            </strong>

            <p>
              Which overall response provides the clearest and most
              logically structured direction for the client?
            </p>
          </div>

          <div className="scqa-narratives">
            {narratives.map((narrative, index) => (
              <label
                className={`scqa-narrative ${
                  answers.narrativeChoice === index ? "is-selected" : ""
                }`}
                key={index}
              >
                <input
                  type="radio"
                  name={`${frameworkId}-narrative`}
                  value={index}
                  checked={answers.narrativeChoice === index}
                  disabled={isLocked}
                  onChange={() => updateNarrative(index)}
                />

                <span className="scqa-narrative-letter">
                  {String.fromCharCode(65 + index)}
                </span>

                <span className="scqa-narrative-text">
                  {narrative}
                </span>
              </label>
            ))}
          </div>

          <footer className="scqa-progress">
            <span>
              {hasNarrative
                ? "Narrative selected"
                : "No narrative selected"}
            </span>
          </footer>

          {hasNarrative && (
            <p className="scqa-progress" role="status">
              Your narrative selection has been recorded.
            </p>
          )}
        </>
      )}
    </section>
  );
}
