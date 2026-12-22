/* eslint-disable react-refresh/only-export-components */
import { createContext, useContext, useReducer, useEffect } from "react";
import {
  gameReducer,
  initialGameState,
  screenOrder,
} from "./gameReducer";
import { isValidFrameworkSelection } from "../data/frameworkRegistry";

const GameContext = createContext(null);

const STORAGE_KEY = "cwr:v1:game";
const LEGACY_STORAGE_KEY = "consultants-war-room-game";
const CURRENT_SCHEMA_VERSION = 1;

function isValidGameState(gameState) {
  return (
    gameState &&
    typeof gameState === "object" &&
    gameState.session &&
    typeof gameState.session.sessionId === "string" &&
    gameState.session.sessionId.trim().length > 0 &&
    gameState.session.schemaVersion === CURRENT_SCHEMA_VERSION &&
    gameState.navigation &&
    typeof gameState.navigation.currentScreen === "string" &&
    gameState.frameworks &&
    Array.isArray(gameState.frameworks.selected)
  );
}


function recoverSubmittedScreen(gameState) {
  const currentScreen = gameState.navigation.currentScreen;
  const submittedScreens = gameState.navigation.submittedScreens || [];

  const frameworkSelectionExpired =
    currentScreen === "frameworkSelection" &&
    (gameState.timer?.expiredBlocks || []).includes("frameworkSelection");

  if (frameworkSelectionExpired) {
    const selected = gameState.frameworks?.selected || [];

    const hasCompleteSelection =
      selected.length === 3 &&
      new Set(selected).size === 3;

    return {
      ...gameState,
      navigation: {
        ...gameState.navigation,
        currentScreen: hasCompleteSelection
          ? "frameworkActivities"
          : "finalDiagnosis",
      },
    };
  }

  const currentIndex = screenOrder.indexOf(currentScreen);

  if (
    currentIndex === -1 ||
    !submittedScreens.includes(currentScreen)
  ) {
    return gameState;
  }

  const nextUnsubmittedScreen = screenOrder
    .slice(currentIndex + 1)
    .find((screen) => !submittedScreens.includes(screen));

  if (!nextUnsubmittedScreen) return gameState;

  return {
    ...gameState,
    navigation: {
      ...gameState.navigation,
      currentScreen: nextUnsubmittedScreen,
    },
  };
}

function loadSavedGame() {
  try {
    let savedData = localStorage.getItem(STORAGE_KEY);
    let isLegacyData = false;

    // If the new storage key is empty, check the previous key.
    if (!savedData) {
      savedData = localStorage.getItem(LEGACY_STORAGE_KEY);
      isLegacyData = Boolean(savedData);
    }

    if (!savedData) {
      return initialGameState;
    }

    const parsedData = JSON.parse(savedData);

    // Support both the new wrapper and the previous raw game state.
    const savedGameState = parsedData.gameState || parsedData;

    if (!savedGameState.session) {
      return initialGameState;
    }

    // Migrate sessions created before schema versioning.
    if (
      isLegacyData &&
      !savedGameState.session.schemaVersion &&
      savedGameState.session.sessionId
    ) {
      savedGameState.session.schemaVersion = CURRENT_SCHEMA_VERSION;
    }

    if (!isValidGameState(savedGameState)) {
      console.warn("Saved game data is invalid or outdated.");
      return initialGameState;
    }

    
const restoredGameState = {
  ...initialGameState,
  ...savedGameState,

  session: {
    ...initialGameState.session,
    ...savedGameState.session,
  },

  navigation: {
    ...initialGameState.navigation,
    ...savedGameState.navigation,
    completedScreens: Array.isArray(
      savedGameState.navigation?.completedScreens
    )
      ? savedGameState.navigation.completedScreens
      : [],
    visitedScreens: Array.isArray(
      savedGameState.navigation?.visitedScreens
    )
      ? savedGameState.navigation.visitedScreens
      : ["welcome"],
    submittedScreens: Array.isArray(
      savedGameState.navigation?.submittedScreens
    )
      ? savedGameState.navigation.submittedScreens
      : [],
  },

  frameworks: {
    ...initialGameState.frameworks,
    ...savedGameState.frameworks,
    selected: Array.isArray(savedGameState.frameworks?.selected)
      ? savedGameState.frameworks.selected
      : [],
    activities: {
      ...initialGameState.frameworks.activities,
      ...(savedGameState.frameworks?.activities || {}),
    },
  },

  mission1: {
    ...initialGameState.mission1,
    ...(savedGameState.mission1 || {}),
    clientManagement: {
      ...initialGameState.mission1.clientManagement,
      ...(savedGameState.mission1?.clientManagement || {}),
    },
  },

  diagnosis: {
    ...initialGameState.diagnosis,
    ...(savedGameState.diagnosis || {}),
    answers: {
      ...initialGameState.diagnosis.answers,
      ...(savedGameState.diagnosis?.answers || {}),
    },
  },

  boardroom: {
    ...initialGameState.boardroom,
    ...(savedGameState.boardroom || {}),
    budgetAllocations: {
      ...initialGameState.boardroom.budgetAllocations,
      ...(savedGameState.boardroom?.budgetAllocations || {}),
    },
  },

  challenges: {
    ...initialGameState.challenges,
    ...(savedGameState.challenges || {}),

    changeManagement: {
      ...initialGameState.challenges.changeManagement,
      ...(savedGameState.challenges?.changeManagement || {}),
      answers: {
        ...(savedGameState.challenges?.changeManagement?.answers || {}),
      },
    },

    ethicalDilemma: {
      ...initialGameState.challenges.ethicalDilemma,
      ...(savedGameState.challenges?.ethicalDilemma || {}),
      answers: {
        ...(savedGameState.challenges?.ethicalDilemma?.answers || {}),
      },
    },

    surpriseEventAnswers: {
      ...(savedGameState.challenges?.surpriseEventAnswers || {}),
    },
  },

  finalRationale: {
    ...initialGameState.finalRationale,
    ...(savedGameState.finalRationale || {}),
    answers: {
      ...initialGameState.finalRationale.answers,
      ...(savedGameState.finalRationale?.answers || {}),
    },
  },

  timer: {
    ...initialGameState.timer,
    ...(savedGameState.timer || {}),
    expiredBlocks: Array.isArray(
      savedGameState.timer?.expiredBlocks
    )
      ? savedGameState.timer.expiredBlocks
      : [],
  },

  results: {
    ...initialGameState.results,
    ...(savedGameState.results || {}),
    scores: {
      ...initialGameState.results.scores,
      ...(savedGameState.results?.scores || {}),
    },
  },
};


return recoverSubmittedScreen(restoredGameState);

  } catch (error) {
    console.error("Unable to restore saved game:", error);
    return initialGameState;
  }
}

export function GameProvider({ children }) {
  const [gameState, dispatch] = useReducer(
    gameReducer,
    initialGameState,
    loadSavedGame
  );

  useEffect(() => {
  try {
    if (!gameState.session.sessionId) {
      localStorage.removeItem(STORAGE_KEY);
      localStorage.removeItem(LEGACY_STORAGE_KEY);
      return;
    }

    const savedData = {
      savedAt: new Date().toISOString(),
      gameState,
    };

    localStorage.setItem(STORAGE_KEY, JSON.stringify(savedData));
    localStorage.removeItem(LEGACY_STORAGE_KEY);
  } catch (error) {
    console.error("Unable to save game:", error);
  }
}, [gameState]);

  return (
    <GameContext.Provider value={{ gameState, dispatch }}>
      {children}
    </GameContext.Provider>
  );
}

export function useGame() {
  const context = useContext(GameContext);

  if (!context) {
    throw new Error("useGame must be used inside GameProvider");
  }

  return context;
}
