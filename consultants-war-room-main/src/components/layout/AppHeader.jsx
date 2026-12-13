
import { useGame } from "../../context/GameContext";
import "./AppHeader.css";

const REFERENCE_ACCESS_SCREENS = [
  "mission1",
  "mission2Intro",
  "frameworkSelection",
  "frameworkActivities",
  "finalDiagnosis",
  "boardroomBudget",
  "changeManagement",
  "ethics",
  "surpriseEvent",
  "finalRationale",
  "results",
];

function AppHeader({ onStartGame, showNavigation = false }) {
  const { gameState, dispatch } = useGame();

  const currentScreen = gameState.navigation.currentScreen;

  const showReferenceButtons =
    REFERENCE_ACCESS_SCREENS.includes(currentScreen);

  function returnToWelcome() {
    dispatch({
      type: "SET_SCREEN",
      payload: "welcome",
    });
  }

  function openReference(screen) {
    dispatch({
      type: "OPEN_REFERENCE",
      payload: screen,
    });
  }

  return (
    <header className="app-header">
      <button
        type="button"
        className="header-brand"
        onClick={returnToWelcome}
        aria-label="Return to main screen"
      >
        <span className="header-logo">CW</span>
        <span className="header-divider"></span>
        <span className="header-brand-name">
          The Consultant's War Room
        </span>
      </button>

      {(showNavigation || showReferenceButtons) && (
        <nav className="header-navigation">
          {showReferenceButtons && (
            <>
              <button
                type="button"
                className="header-reference-button"
                onClick={() => openReference("caseFile")}
              >
                Case File
              </button>

              <button
                type="button"
                className="header-reference-button"
                onClick={() => openReference("evidenceDossier")}
              >
                Evidence Dossier
              </button>
            </>
          )}

          {showNavigation && (
            <button
              type="button"
              className="header-start-button"
              onClick={onStartGame}
            >
              Start Game <span aria-hidden="true">→</span>
            </button>
          )}
        </nav>
      )}
    </header>
  );
}

export default AppHeader;
