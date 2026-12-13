
import { useState } from "react";
import { useGame } from "../../context/GameContext";
import PageLayout from "../../components/layout/PageLayout";
import PrimaryButton from "../../components/common/PrimaryButton";
import { getActiveScenario } from "../../utils/scenario/getActiveScenario";
import { getDiagnosisCase } from "./diagnosisConfig";
import "./FinalDiagnosis.css";

function FinalDiagnosis() {
  const { gameState, dispatch } = useGame();

  const scenario = getActiveScenario(gameState);
  const scenarioId = scenario?.id || gameState.session?.scenarioId;
  const diagnosisCase = getDiagnosisCase(scenarioId);

  const savedAnswers = gameState.diagnosis?.answers || {};
  const isLocked = (
    gameState.navigation.submittedScreens || []
  ).includes("finalDiagnosis");

  const [answers, setAnswers] = useState(savedAnswers);

  function selectAnswer(questionId, optionId) {
    if (isLocked) return;

    const updated = {
      ...answers,
      [questionId]: optionId,
    };

    setAnswers(updated);

    dispatch({
      type: "SAVE_DIAGNOSIS_ANSWERS",
      payload: updated,
    });
  }

  function handleSubmit() {
    if (
      isLocked ||
      !diagnosisCase.questions.every((question) => answers[question.id])
    ) {
      return;
    }

    dispatch({
      type: "SAVE_DIAGNOSIS_ANSWERS",
      payload: answers,
    });

    dispatch({
      type: "SUBMIT_SCREEN",
      payload: "finalDiagnosis",
    });

    dispatch({
      type: "SET_SCREEN",
      payload: "boardroomBudget",
    });
  }

  return (
    <PageLayout className="final-diagnosis-page">
      <main className="final-diagnosis-container">
        <header className="final-diagnosis-header">
          <div>
            <span>MISSION 2 · FINAL DIAGNOSIS</span>
            <h1>What is really holding RetailMax back?</h1>
            <p>
              Bring together the evidence and analysis from your
              consulting work. Identify the central business problem
              and its most important management implication.
            </p>
          </div>

          <div className="final-diagnosis-marks">
            <strong>04</strong>
            <span>MARKS</span>
          </div>
        </header>

        {diagnosisCase.questions.map((question, index) => (
          <section className="diagnosis-question" key={question.id}>
            <div className="diagnosis-question-heading">
              <span>0{index + 1}</span>
              <div>
                <h2>{question.question}</h2>
                <p>2 marks</p>
              </div>
            </div>

            <div className="diagnosis-options">
              {question.options.map((option) => {
                const selected = answers[question.id] === option.id;

                return (
                  <button
                    key={option.id}
                    type="button"
                    className={`diagnosis-option ${
                      selected ? "is-selected" : ""
                    }`}
                    onClick={() => selectAnswer(question.id, option.id)}
                    disabled={isLocked}
                    aria-pressed={selected}
                  >
                    <span>{option.id}</span>
                    <span>{option.text}</span>
                  </button>
                );
              })}
            </div>
          </section>
        ))}

        <footer className="final-diagnosis-footer">
          <span>
            {diagnosisCase.questions.filter(
              (question) => answers[question.id]
            ).length}/2 answered
          </span>

          <PrimaryButton
            onClick={handleSubmit}
            disabled={
              isLocked ||
              !diagnosisCase.questions.every(
                (question) => answers[question.id]
              )
            }
          >
            Submit diagnosis
          </PrimaryButton>
        </footer>
      </main>
    </PageLayout>
  );
}

export default FinalDiagnosis;
