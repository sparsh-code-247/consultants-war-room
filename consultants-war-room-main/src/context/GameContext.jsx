/* eslint-disable react-refresh/only-export-components */
import { createContext, useContext, useReducer, useEffect } from "react";
import {
  gameReducer,
  initialGameState,
  screenOrder,
} from "./gameReducer";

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

  // Nothing to recover if the current screen is not submitted.
  if (!submittedScreens.includes(currentScreen)) {
    return gameState;
  }

  const currentIndex = screenOrder.indexOf(currentScreen);

  // Do not change the screen if it is not in the registered sequence.
  if (currentIndex === -1 || currentIndex === screenOrder.length - 1) {
    return gameState;
  }

  const nextScreen = screenOrder[currentIndex + 1];

  // Find the next screen that has not already been submitted.
  const nextUnsubmittedScreen = screenOrder
    .slice(currentIndex + 1)
    .find((screen) => !submittedScreens.includes(screen));

  return {
    ...gameState,
    navigation: {
      ...gameState.navigation,
      currentScreen: nextUnsubmittedScreen || nextScreen,
      visitedScreens: gameState.navigation.visitedScreens.includes(
        nextUnsubmittedScreen || nextScreen
      )
        ? gameState.navigation.visitedScreens
        : [
            ...gameState.navigation.visitedScreens,
            nextUnsubmittedScreen || nextScreen,
          ],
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
  },

  frameworks: {
    ...initialGameState.frameworks,
    ...savedGameState.frameworks,
  },

  timer: {
    ...initialGameState.timer,
    ...savedGameState.timer,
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
