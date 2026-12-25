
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
        text: "Set an implementation date and explain how the existing procedures will change.",
      },
      {
        id: "B",
        text: "Offer additional incentives to employees who agree to adopt the new system.",
      },
      {
        id: "C",
        text: "Understand employee concerns and involve selected staff in workflow testing.",
      },
      {
        id: "D",
        text: "Ask warehouse managers to enforce the new process before gathering feedback.",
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
        text: "Observe employees completing real tasks and identify difficulties in the workflow.",
      },
      {
        id: "B",
        text: "Repeat the existing training session and increase the total training duration.",
      },
      {
        id: "C",
        text: "Restrict system access until employees complete another formal assessment.",
      },
      {
        id: "D",
        text: "Ask supervisors to record errors and discuss them during monthly reviews.",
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
        text: "Maintain the original rollout date and ask managers to absorb the pressure.",
      },
      {
        id: "B",
        text: "Pause implementation across all regions until the next financial year.",
      },
      {
        id: "C",
        text: "Introduce the system simultaneously across regions to standardise procedures.",
      },
      {
        id: "D",
        text: "Sequence implementation around demand and provide temporary operational support.",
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
        text: "Proceed with the full rollout and manage any disruption during implementation.",
      },
      {
        id: "B",
        text: "Test representative warehouses, review results and refine the rollout plan.",
      },
      {
        id: "C",
        text: "Start only with warehouses that have the most experienced employees.",
      },
      {
        id: "D",
        text: "Allow individual warehouses to decide when they will introduce the system.",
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
        text: "Explain the management decision and ask employees to follow their assigned duties.",
      },
      {
        id: "B",
        text: "Offer temporary attendance incentives while the new system is introduced.",
      },
      {
        id: "C",
        text: "Explain changing roles, clarify human responsibilities and provide development opportunities.",
      },
      {
        id: "D",
        text: "Avoid discussing possible role changes until the system is fully implemented.",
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
        text: "Whether employees are completing the required number of daily system logins.",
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
        text: "Whether system recommendations are improving actual replenishment decisions.",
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
        text: "Work with managers to reinforce routines, address adoption barriers and review outcomes.",
      },
      {
        id: "B",
        text: "Increase compliance checks and issue warnings for repeated non-adoption.",
      },
      {
        id: "C",
        text: "Extend the pilot period without changing the existing implementation approach.",
      },
      {
        id: "D",
        text: "Transfer responsibility for employee adoption entirely to the technology vendor.",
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
