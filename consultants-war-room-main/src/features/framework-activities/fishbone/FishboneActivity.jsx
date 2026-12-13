
import { useMemo, useState } from "react";
import { useGame } from "../../../context/GameContext";
import { getActiveScenarioId } from "../../../utils/scenario/getActiveScenario";
import {
  BRANCHES,
  getFishboneCase,
  REJECTION_ZONE_ID,
  REJECTION_ZONE_LABEL,
  getFishboneProgress,
} from "./fishboneConfig";
import "./FishboneActivity.css";

export default function FishboneActivity({
  answers = {},
  isLocked = false,
  stage = "practical",
  onSaveAnswers,
}) {
  const { gameState } = useGame();
  const scenarioId = getActiveScenarioId(gameState);
  const scenario = getFishboneCase(scenarioId);

  const [selectedCardId, setSelectedCardId] = useState(null);

  if (!scenario) {
    return (
      <main className="fishbone-activity">
        <p>The Fishbone activity could not load this scenario.</p>
      </main>
    );
  }

  const causeMapping = answers.causeMapping || {};
  const priorityCauses = Array.isArray(answers.priorityCauses)
    ? answers.priorityCauses
    : [];
  const justification = answers.justification || "";

  const validDestinations = [
    ...BRANCHES.map((branch) => branch.id),
    REJECTION_ZONE_ID,
  ];

  const isValidPlacement = (cardId) =>
    scenario.cards.some((card) => card.id === cardId) &&
    validDestinations.includes(causeMapping[cardId]);

  const validPriorityCauses = [
    ...new Set(priorityCauses),
  ].filter((id) =>
    scenario.cards.some(
      (card) => card.id === id && !card.isDistractor
    )
  ).slice(0, 2);

  const progress = getFishboneProgress(answers, scenario);

  const shuffledCards = useMemo(
    () => [...scenario.cards].sort((a, b) => a.id.localeCompare(b.id)),
    [scenario.cards]
  );

  const placedCardIds = scenario.cards
    .filter((card) => isValidPlacement(card.id))
    .map((card) => card.id);

  const unplacedCards = shuffledCards.filter(
    (card) => !isValidPlacement(card.id)
  );

  function saveMapping(cardId, destinationId) {
    if (isLocked) return;

    onSaveAnswers?.({
      causeMapping: {
        ...causeMapping,
        [cardId]: destinationId,
      },
    });

    setSelectedCardId(null);
  }

  function removePlacement(cardId) {
    if (isLocked) return;

    const updatedMapping = { ...causeMapping };
    delete updatedMapping[cardId];

    onSaveAnswers?.({ causeMapping: updatedMapping });
  }

  function togglePriority(cardId) {
    if (isLocked) return;

    const card = scenario.cards.find((item) => item.id === cardId);
    if (!card || card.isDistractor) return;

    let updatedPriorities;

    if (validPriorityCauses.includes(cardId)) {
      updatedPriorities = validPriorityCauses.filter(
        (id) => id !== cardId
      );
    } else {
      if (validPriorityCauses.length >= 2) return;
      updatedPriorities = [...validPriorityCauses, cardId];
    }

    onSaveAnswers?.({ priorityCauses: updatedPriorities });
  }

  function updateJustification(value) {
    if (isLocked) return;
    onSaveAnswers?.({ justification: value });
  }

  function renderPlacedCards(destinationId) {
    return scenario.cards
      .filter(
        (card) => causeMapping[card.id] === destinationId
      )
      .map((card) => (
        <div className="fishbone-placed-card" key={card.id}>
          <button
            type="button"
            className="fishbone-placed-card-text"
            onClick={() => setSelectedCardId(card.id)}
            disabled={isLocked}
          >
            <b>{card.id}</b>
            <span>{card.text}</span>
          </button>

          {!isLocked && (
            <button
              type="button"
              className="fishbone-remove-card"
              onClick={() => removePlacement(card.id)}
              aria-label={`Remove ${card.id} from this category`}
            >
              ×
            </button>
          )}
        </div>
      ));
  }

  function renderDestination(destinationId) {
    if (!selectedCardId || isLocked) return;
    saveMapping(selectedCardId, destinationId);
  }

  const practicalComplete =
    progress.classification === 18 &&
    progress.priority === 2;

  const questionsComplete = progress.justification === 1;

  return (
    <main className="fishbone-activity">
      <header className="fishbone-head">
        <div>
          <small>MISSION 02 · CONSULTING ANALYSIS</small>
          <h1>Fishbone Analysis</h1>
          <p>
            Investigate the potential causes behind the central
            problem and identify the causes that deserve priority.
          </p>
        </div>
        <b>18 MARKS</b>
      </header>

      <section className="fishbone-problem">
        <small>
          CENTRAL PROBLEM · {scenario.name.toUpperCase()}
        </small>
        <h2>{scenario.centralProblem}</h2>
        <p>
          Use the assigned case evidence to distinguish relevant
          causes from unrelated information.
        </p>
      </section>

      {stage === "practical" ? (
        <>
          <section className="fishbone-panel">
            <header className="fishbone-section-head">
              <div>
                <h2>1. Classify the potential causes</h2>
                <p>
                  Place all 18 cards under one of the six branches
                  or the rejection zone.
                </p>
              </div>
              <b>{progress.classification} / 18 classified</b>
            </header>

            <p className="fishbone-instruction">
              {selectedCardId
                ? `Selected ${selectedCardId}. Choose a branch or the rejection zone.`
                : "Select a cause card, then choose its appropriate destination."}
            </p>

            <div className="fishbone-branches">
              {BRANCHES.map((branch) => (
                <section
                  className={`fishbone-branch ${
                    selectedCardId ? "ready" : ""
                  }`}
                  key={branch.id}
                >
                  <button
                    type="button"
                    className="fishbone-destination"
                    onClick={() => renderDestination(branch.id)}
                    disabled={!selectedCardId || isLocked}
                  >
                    <span className="fishbone-branch-heading">
                      <b>{branch.name}</b>
                      <span>{branch.description}</span>
                    </span>

                    <span className="fishbone-destination-count">
                      {
                        scenario.cards.filter(
                          (card) =>
                            causeMapping[card.id] === branch.id
                        ).length
                      } placed
                    </span>
                  </button>

                  <div className="fishbone-slots">
                    {renderPlacedCards(branch.id)}
                  </div>
                </section>
              ))}
            </div>

            <section
              className={`fishbone-rejection ${
                selectedCardId ? "ready" : ""
              }`}
            >
              <button
                type="button"
                className="fishbone-destination"
                onClick={() => renderDestination(REJECTION_ZONE_ID)}
                disabled={!selectedCardId || isLocked}
              >
                <span className="fishbone-branch-heading">
                  <b>{REJECTION_ZONE_LABEL}</b>
                  <span>
                    Causes that do not meaningfully relate to
                    the central problem
                  </span>
                </span>

                <span className="fishbone-destination-count">
                  {
                    scenario.cards.filter(
                      (card) =>
                        causeMapping[card.id] === REJECTION_ZONE_ID
                    ).length
                  } placed
                </span>
              </button>

              <div className="fishbone-slots">
                {renderPlacedCards(REJECTION_ZONE_ID)}
              </div>
            </section>

            <div className="fishbone-bank">
              <header>
                <strong>Unclassified cause cards</strong>
                <small>{unplacedCards.length} remaining</small>
              </header>

              <div className="fishbone-cards">
                {unplacedCards.map((card) => (
                  <button
                    type="button"
                    key={card.id}
                    className={
                      selectedCardId === card.id ? "selected" : ""
                    }
                    onClick={() =>
                      setSelectedCardId(
                        selectedCardId === card.id ? null : card.id
                      )
                    }
                    disabled={isLocked}
                  >
                    <b>{card.id}</b>
                    <span>{card.text}</span>
                  </button>
                ))}
              </div>
            </div>
          </section>

          <section className="fishbone-panel">
            <header className="fishbone-section-head">
              <div>
                <h2>2. Select the two priority causes</h2>
                <p>
                  Choose exactly two relevant causes that should
                  be investigated first.
                </p>
              </div>
              <b>{validPriorityCauses.length} / 2 selected</b>
            </header>

            <div className="fishbone-priority-list">
              {scenario.cards
                .filter((card) => !card.isDistractor)
                .map((card) => {
                  const selected = validPriorityCauses.includes(card.id);

                  return (
                    <label
                      className={selected ? "selected" : ""}
                      key={card.id}
                    >
                      <input
                        type="checkbox"
                        checked={selected}
                        disabled={
                          isLocked ||
                          (!selected && validPriorityCauses.length >= 2)
                        }
                        onChange={() => togglePriority(card.id)}
                      />
                      <b>{card.id}</b>
                      <span>{card.text}</span>
                    </label>
                  );
                })}
            </div>
          </section>

          {practicalComplete && (
            <p className="fishbone-instruction" role="status">
              All cause cards are classified and two priority causes
              have been selected. You can proceed to the justification stage.
            </p>
          )}
        </>
      ) : (
        <section className="fishbone-panel">
          <header className="fishbone-section-head">
            <div>
              <h2>3. Explain your investigation priorities</h2>
              <p>
                Support your choices using evidence from the
                {` ${scenario.name}`} case.
              </p>
            </div>
            <b>2 marks</b>
          </header>

          <div className="fishbone-selected-priorities">
            <strong>Your selected priority causes</strong>

            {validPriorityCauses.length === 0 ? (
              <p>No valid priority causes were selected on Page 1.</p>
            ) : (
              validPriorityCauses.map((id) => {
                const card = scenario.cards.find(
                  (item) => item.id === id
                );

                return card ? (
                  <div key={id}>
                    <b>{card.id}</b>
                    <span>{card.text}</span>
                  </div>
                ) : null;
              })
            )}
          </div>

          <label
            className="fishbone-justification-label"
            htmlFor="fishbone-justification"
          >
            Why should these two causes be investigated first?
          </label>

          <textarea
            id="fishbone-justification"
            value={justification}
            onChange={(event) =>
              updateJustification(event.target.value)
            }
            placeholder="Explain the case evidence, likely impact and why these causes should be prioritised..."
            rows={6}
            maxLength={1200}
            disabled={isLocked}
          />

          <div className="fishbone-character-count">
            {justification.length} / 1200 characters
          </div>

          {questionsComplete && (
            <p className="fishbone-instruction" role="status">
              Your justification has been added. You can proceed to
              submit this stage.
            </p>
          )}
        </section>
      )}

      <footer className="fishbone-footer">
        <span>
          {stage === "practical"
            ? `Progress: ${progress.classification}/18 classified · ${progress.priority}/2 priorities selected`
            : justification.trim()
              ? "Explanation added"
              : "Explanation not yet added"}
        </span>

        {isLocked && <strong>Responses locked</strong>}
      </footer>
    </main>
  );
}
