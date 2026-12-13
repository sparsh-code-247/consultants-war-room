
import { useGame } from "../../../context/GameContext";
import { getActiveScenarioId } from "../../../utils/scenario/getActiveScenario";
import { BMC_BLOCKS, getBmcCase } from "./bmcConfig";
import "./BMCActivity.css";

function BMCActivity({
  frameworkId = "bmc",
  answers = {},
  isLocked = false,
  onSaveAnswers,
  stage = "practical",
}) {
  const { gameState } = useGame();
  const scenarioId = getActiveScenarioId(gameState);
  const scenario = getBmcCase(scenarioId);

  const blockMatches = answers.blockMatches || {};
  const priorityBlocks = Array.isArray(answers.priorityBlocks)
    ? answers.priorityBlocks
    : [];
  const justification = answers.justification || "";

  if (!scenario) {
    return (
      <section className="bmc-activity">
        <p>Unable to load the Business Model Canvas for this case.</p>
      </section>
    );
  }

  const blocks = scenario.blocks?.length
    ? scenario.blocks
    : BMC_BLOCKS;

  const informationCards = scenario.informationCards || [];

  const answeredMatches = informationCards.filter(
    (card) =>
      blockMatches[card.id] &&
      blocks.some((block) => block.id === blockMatches[card.id])
  ).length;

  const uniquePriorities = [...new Set(priorityBlocks)];

  const validPriorities = uniquePriorities.filter((id) =>
    blocks.some((block) => block.id === id)
  );

  const practicalComplete =
    answeredMatches === informationCards.length;

  const prioritiesComplete =
    priorityBlocks.length === 3 &&
    uniquePriorities.length === 3 &&
    validPriorities.length === 3;

  const justificationComplete =
    Boolean(String(justification).trim());

  const questionsComplete =
    prioritiesComplete && justificationComplete;

  const handleMatchChange = (cardId, blockId) => {
    if (isLocked || !onSaveAnswers) return;

    onSaveAnswers({
      blockMatches: {
        ...blockMatches,
        [cardId]: blockId,
      },
    });
  };

  const handlePriorityChange = (blockId) => {
    if (isLocked || !onSaveAnswers) return;

    const isSelected = priorityBlocks.includes(blockId);

    if (isSelected) {
      onSaveAnswers({
        priorityBlocks: priorityBlocks.filter(
          (id) => id !== blockId
        ),
      });
      return;
    }

    if (priorityBlocks.length >= 3) return;

    onSaveAnswers({
      priorityBlocks: [...priorityBlocks, blockId],
    });
  };

  const handleJustificationChange = (value) => {
    if (isLocked || !onSaveAnswers) return;

    onSaveAnswers({
      justification: value,
    });
  };

  return (
    <section className="bmc-activity" data-framework-id={frameworkId}>
      <header className="bmc-header">
        <div>
          <span className="bmc-eyebrow">
            BUSINESS MODEL ANALYSIS
          </span>

          <h1>Business Model Canvas</h1>

          <p>{scenario.focus}</p>
        </div>

        <span className="bmc-mark-label">18 MARKS</span>
      </header>

      {stage === "practical" ? (
        <section className="bmc-panel">
          <div className="bmc-section-heading">
            <div>
              <span className="bmc-step">
                01 · Practical activity
              </span>

              <h2>Map the business model</h2>

              <p>
                Match each piece of information from the assigned case
                to the appropriate Business Model Canvas block.
              </p>
            </div>

            <span className="bmc-progress-label">
              {answeredMatches}/{informationCards.length} completed
            </span>
          </div>

          <div className="bmc-canvas-grid">
            {blocks.map((block) => (
              <div className="bmc-block-card" key={block.id}>
                <strong>{block.label}</strong>
                <span>{block.description}</span>
              </div>
            ))}
          </div>

          <div className="bmc-information-list">
            {informationCards.map((card, index) => (
              <div className="bmc-information-row" key={card.id}>
                <div className="bmc-information-text">
                  <span className="bmc-item-number">
                    {String(index + 1).padStart(2, "0")}
                  </span>

                  <p>{card.text}</p>
                </div>

                <select
                  aria-label={`Business Model Canvas block for information ${index + 1}`}
                  value={blockMatches[card.id] || ""}
                  onChange={(event) =>
                    handleMatchChange(card.id, event.target.value)
                  }
                  disabled={isLocked}
                >
                  <option value="">Select a block</option>

                  {blocks.map((block) => (
                    <option key={block.id} value={block.id}>
                      {block.label}
                    </option>
                  ))}
                </select>
              </div>
            ))}
          </div>

          <p className="bmc-note">
            {practicalComplete
              ? "All business evidence has been mapped. Your responses are saved automatically."
              : `Complete all ${informationCards.length} mappings. ${
                  informationCards.length - answeredMatches
                } remaining.`}
          </p>
        </section>
      ) : (
        <>
          <section className="bmc-panel">
            <div className="bmc-section-heading">
              <div>
                <span className="bmc-step">
                  02 · Investigation priorities
                </span>

                <h2>Identify the areas requiring attention</h2>

                <p>{scenario.prompt}</p>
              </div>

              <span className="bmc-progress-label">
                {validPriorities.length}/3 selected
              </span>
            </div>

            <div className="bmc-priority-grid">
              {blocks.map((block) => {
                const selected = priorityBlocks.includes(block.id);

                return (
                  <label
                    key={block.id}
                    className={`bmc-priority-option${
                      selected ? " selected" : ""
                    }`}
                  >
                    <input
                      type="checkbox"
                      checked={selected}
                      onChange={() => handlePriorityChange(block.id)}
                      disabled={
                        isLocked ||
                        (!selected && priorityBlocks.length >= 3)
                      }
                    />

                    <span>
                      <strong>{block.label}</strong>
                      <small>{block.description}</small>
                    </span>
                  </label>
                );
              })}
            </div>

            <p className="bmc-note">
              Select exactly three blocks. Consider the business
              evidence and the underlying problem before making
              your choices.
            </p>

            <p className="bmc-note">
              {prioritiesComplete
                ? "Three unique priority blocks have been selected."
                : "Your selection must contain exactly three different blocks."}
            </p>
          </section>

          <section className="bmc-panel">
            <div className="bmc-section-heading">
              <div>
                <span className="bmc-step">
                  03 · Management explanation
                </span>

                <h2>Justify your priorities</h2>

                <p>
                  Explain why your three selected blocks deserve
                  attention first. Refer to relevant evidence from
                  the assigned case and explain the potential
                  business impact.
                </p>
              </div>

              <span className="bmc-progress-label">
                {justificationComplete ? "Completed" : "Pending"}
              </span>
            </div>

            <textarea
              className="bmc-justification"
              value={justification}
              onChange={(event) =>
                handleJustificationChange(event.target.value)
              }
              placeholder="Explain your choices using relevant evidence from the case..."
              rows={5}
              disabled={isLocked}
            />

            <p className="bmc-note">
              {questionsComplete
                ? "The priority selection and written justification are complete."
                : "Complete both the priority selection and written justification before submitting."}
            </p>
          </section>
        </>
      )}
    </section>
  );
}

export default BMCActivity;
