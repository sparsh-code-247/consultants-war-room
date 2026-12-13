
import { useState } from "react";
import { useGame } from "../../context/GameContext";
import PageLayout from "../../components/layout/PageLayout";
import PrimaryButton from "../../components/common/PrimaryButton";
import "./ChangeManagement.css";

const QUESTIONS = [
  {
    id: "q1",
    question:
      "During the announcement, experienced warehouse employees say the AI system will disrupt a process they have used successfully for years. What should the project team do first?",
    options: [
      {
        id: "A",
        text: "Set a firm implementation date and communicate that existing procedures will be replaced.",
      },
      {
        id: "B",
        text: "Offer an additional incentive to employees who agree to use the new system.",
      },
      {
        id: "C",
        text: "Understand their concerns and involve selected employees in testing the proposed workflow.",
      },
      {
        id: "D",
        text: "Ask warehouse managers to enforce the new process before discussing individual concerns.",
      },
    ],
  },
  {
    id: "q2",
    question:
      "After initial training, employees are still making frequent errors while using the system. What is the most useful next step?",
    options: [
      {
        id: "A",
        text: "Observe employees performing real tasks and identify where the system or workflow causes difficulty.",
      },
      {
        id: "B",
        text: "Repeat the same training session for all employees and extend its duration.",
      },
      {
        id: "C",
        text: "Restrict system access to employees who have completed an additional assessment.",
      },
      {
        id: "D",
        text: "Ask supervisors to record errors and address them during the monthly performance review.",
      },
    ],
  },
  {
    id: "q3",
    question:
      "Regional managers support the project but warn that implementation during a peak sales period could affect daily operations. What should the project team recommend?",
    options: [
      {
        id: "A",
        text: "Maintain the original rollout date and ask regional managers to manage operational pressure.",
      },
      {
        id: "B",
        text: "Pause implementation across all regions until the next financial year.",
      },
      {
        id: "C",
        text: "Introduce the system simultaneously across regions to avoid differences in operating procedures.",
      },
      {
        id: "D",
        text: "Sequence implementation around operational demand and arrange temporary support where required.",
      },
    ],
  },
  {
    id: "q4",
    question:
      "The technology vendor recommends introducing the system across all warehouses at once. The internal team is concerned about disruption. Which approach is most appropriate?",
    options: [
      {
        id: "A",
        text: "Proceed with the full rollout because delaying implementation may reduce project momentum.",
      },
      {
        id: "B",
        text: "Test the system in representative warehouses, review operational results and refine the rollout plan.",
      },
      {
        id: "C",
        text: "Limit the first implementation to warehouses with the most experienced employees.",
      },
      {
        id: "D",
        text: "Allow each warehouse to decide independently when it is ready to introduce the system.",
      },
    ],
  },
  {
    id: "q5",
    question:
      "Some employees believe that automated inventory planning will eventually eliminate their jobs. Which response is most likely to build genuine acceptance?",
    options: [
      {
        id: "A",
        text: "Explain that the system is a management decision and that employees should focus on their assigned duties.",
      },
      {
        id: "B",
        text: "Offer short-term attendance incentives while the new system is being introduced.",
      },
      {
        id: "C",
        text: "Clarify how roles may change, explain where human judgement remains necessary and provide relevant development opportunities.",
      },
      {
        id: "D",
        text: "Avoid discussing possible role changes until the system has been fully implemented.",
      },
    ],
  },
  {
    id: "q6",
    question:
      "The pilot reports show that employees are logging into the system regularly. However, warehouse stockouts have not improved. What should management examine?",
    options: [
      {
        id: "A",
        text: "Whether employees are completing the required number of system logins each day.",
      },
      {
        id: "B",
        text: "Whether the implementation team has completed all planned training sessions.",
      },
      {
        id: "C",
        text: "Whether warehouse managers are submitting implementation reports on schedule.",
      },
      {
        id: "D",
        text: "Whether system recommendations are being used appropriately and improving replenishment decisions.",
      },
    ],
  },
  {
    id: "q7",
    question:
      "The pilot initially succeeds, but several warehouses gradually return to their previous inventory practices. What should the project team do?",
    options: [
      {
        id: "A",
        text: "Work with local managers to reinforce the new routines, review adoption barriers and follow up on operational outcomes.",
      },
      {
        id: "B",
        text: "Increase the frequency of compliance checks and issue warnings for repeated non-adoption.",
      },
      {
        id: "C",
        text: "Extend the pilot period without changing the existing implementation approach.",
      },
      {
        id: "D",
        text: "Transfer responsibility for adoption entirely to the technology vendor.",
      },
    ],
  },
];

function ChangeManagement() {
  const { gameState, dispatch } = useGame();

  const savedAnswers =
    gameState.challenges?.changeManagement?.answers || {};

  const isLocked = (
    gameState.navigation.submittedScreens || []
  ).includes("changeManagement");

  const [answers, setAnswers] = useState(savedAnswers);
  const [currentIndex, setCurrentIndex] = useState(0);
  const currentQuestion = QUESTIONS[currentIndex];

  function selectAnswer(questionId, optionId) {
    if (isLocked) return;

    const updated = {
      ...answers,
      [questionId]: optionId,
    };

    setAnswers(updated);

    dispatch({
      type: "SAVE_CHANGE_MANAGEMENT",
      payload: updated,
    });
  }

  function handleSubmit() {
    if (isLocked || answeredCount !== QUESTIONS.length) {
  return;
}

    dispatch({
      type: "SAVE_CHANGE_MANAGEMENT",
      payload: answers,
    });

    dispatch({
      type: "SUBMIT_SCREEN",
      payload: "changeManagement",
    });

    dispatch({
      type: "SET_SCREEN",
      payload: "ethics",
    });
  }

  const answeredCount = QUESTIONS.filter(
    (question) => answers[question.id]
  ).length;

  return (
    <PageLayout className="change-management-page">
      <main className="change-management">
        <header className="change-management-header">
          <div>
            <span className="change-management-eyebrow">
              MISSION 3 · CHANGE MANAGEMENT
            </span>
            <h1>Making the transition work</h1>
            <p>
              RetailMax is introducing an AI-powered inventory
              management system. The technology is ready, but
              successful implementation depends on its people.
              Choose the most appropriate response to each situation.
            </p>
          </div>

          <div className="change-management-progress">
            <strong>{answeredCount}/7</strong>
            <span>Answered</span>
          </div>
        </header>

        
<section className="change-question-slide">
  <div className="change-slide-progress">
    <span>Question {currentIndex + 1} of 7</span>
    <div>
      <span
        style={{
          width: `${((currentIndex + 1) / 7) * 100}%`,
        }}
      />
    </div>
  </div>

  <article className="change-question">
    <div className="change-question-heading">
      <span className="change-question-number">
        {String(currentIndex + 1).padStart(2, "0")}
      </span>
      <h2>{currentQuestion.question}</h2>
    </div>

    <div className="change-question-options">
      {currentQuestion.options.map((option) => {
        const selected = answers[currentQuestion.id] === option.id;

        return (
          <button
            key={option.id}
            type="button"
            className={`change-option ${selected ? "is-selected" : ""}`}
            onClick={() => selectAnswer(currentQuestion.id, option.id)}
            disabled={isLocked}
            aria-pressed={selected}
          >
            <span className="change-option-letter">{option.id}</span>
            <span>{option.text}</span>
          </button>
        );
      })}
    </div>
  </article>
</section>


        
<footer className="change-management-footer">
  <button
    type="button"
    className="change-navigation-button"
    onClick={() => setCurrentIndex((index) => index - 1)}
    disabled={currentIndex === 0}
  >
    Previous
  </button>

  <span>{answeredCount}/7 answered</span>

  {currentIndex < QUESTIONS.length - 1 ? (
    <button
      type="button"
      className="change-navigation-button"
      onClick={() => setCurrentIndex((index) => index + 1)}
    >
      Next question
    </button>
  ) : (
    <PrimaryButton
      onClick={handleSubmit}
      disabled={isLocked || answeredCount !== 7}
    >
      Submit responses
    </PrimaryButton>
  )}
</footer>
     </main>
    </PageLayout>
  );
}

export default ChangeManagement;
