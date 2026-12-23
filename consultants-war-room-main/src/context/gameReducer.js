import {
  frameworkRegistry,
  isValidFrameworkSelection,
} from "../data/frameworkRegistry.js";
export const initialGameState = {
  session: {
    schemaVersion: 1,
    teamName: "",
    members: [],
    sessionId: null,
    startedAt: null,
    scenarioId: null,
  },

  navigation: {
  currentScreen: "welcome",
  completedScreens: [],
  visitedScreens: ["welcome"],
  submittedScreens: [],
  homeReturnScreen: null,
},

  frameworks: {
    selected: [],
    activities: {},
  },

  mission1: {
    specialisation: null,
    clientManagement: {},
    engagementSetup: null,
  },

  diagnosis: {
    answers: {},
  },

  boardroom: {
    budgetAllocations: {},
    rationale: "",
  },

  challenges: {
    changeManagement: {},
    ethicalDilemma: {},
    surpriseEventId: null,
    surpriseEventAnswers: {},
  },

  finalRationale: {
    answers: {},
  },

  timer: {
    currentBlock: null,
    deadline: null,
    durationSeconds: null,
    expiredBlocks: [],
    timeUpBlock: null,
  },

  results: {
    scores: {},
    totalScore: 0,
    performanceBand: null,
  },
};

export const screenOrder = [
  "welcome",
  "teamSetup",
  "clientBriefing",
  "evidenceDossier",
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

// Evidence Dossier is opened as a reference screen, not as a required
// step in the main simulation sequence.
const navigationOrder = screenOrder.filter(
  (screen) => screen !== "evidenceDossier"
);

function addUnique(items = [], value) {
  return items.includes(value) ? items : [...items, value];
}



export function gameReducer(state, action) {
  switch (action.type) {

case "RESUME_SESSION": {
  const returnScreen = state.navigation?.homeReturnScreen;

  if (!returnScreen || !screenOrder.includes(returnScreen)) {
    return state;
  }

  return {
    ...state,
    navigation: {
      ...state.navigation,
      currentScreen: returnScreen,
      homeReturnScreen: null,
      visitedScreens: state.navigation.visitedScreens.includes(returnScreen)
        ? state.navigation.visitedScreens
        : [...state.navigation.visitedScreens, returnScreen],
    },
  };
}

case "RETURN_TO_WELCOME": {
  const currentScreen = state.navigation.currentScreen;

  const returnScreen = [
    "evidenceDossier",
    "caseFile",
  ].includes(currentScreen)
    ? state.navigation.referenceReturnScreen || "clientBriefing"
    : currentScreen;

  if (!returnScreen || returnScreen === "welcome") {
    return state;
  }

  return {
    ...state,
    navigation: {
      ...state.navigation,
      currentScreen: "welcome",
      homeReturnScreen: returnScreen,
      referenceMode: false,
      referenceReturnScreen: null,
    },
  };
}

    case "RESET_GAME":
      return {
        ...initialGameState,
        session: {
          ...initialGameState.session,
        },
        navigation: {
          ...initialGameState.navigation,
          currentScreen: "teamSetup",
          visitedScreens: ["welcome", "teamSetup"],
        },
      };

    case "RESTART_SESSION": {
  const payload = action.payload;

  const mode =
    typeof payload === "object"
      ? payload?.mode
      : payload;

  const keepScenario = mode === "same";

  const nextScenarioId = keepScenario
    ? state.session?.scenarioId || null
    : typeof payload === "object"
      ? payload?.scenarioId || null
      : null;

  return {
    ...initialGameState,

    session: {
      ...initialGameState.session,
      teamName: state.session?.teamName || "",
      members: [...(state.session?.members || [])],
      scenarioId: nextScenarioId,
      sessionId: null,
      startedAt: null,
    },

    navigation: {
      ...initialGameState.navigation,
      currentScreen: "teamSetup",
      visitedScreens: ["welcome", "teamSetup"],
    },
  };
}

case "UPDATE_MISSION1": {
  const updates = action.payload || {};

  if (
    typeof updates !== "object" ||
    Array.isArray(updates) ||
    state.mission1?.submitted ||
    (state.timer?.expiredBlocks || []).includes("mission1")
  ) {
    return state;
  }

  return {
    ...state,
    mission1: {
      ...state.mission1,
      ...updates,
    },
  };
}

case "UPDATE_SESSION": {
  const updates = action.payload || {};

  if (
    typeof updates !== "object" ||
    Array.isArray(updates)
  ) {
    return state;
  }

  return {
    ...state,
    session: {
      ...state.session,
      ...updates,
    },
  };
}

    case "OPEN_REFERENCE": {
      const referenceScreen = action.payload;

      if (!["evidenceDossier", "caseFile"].includes(referenceScreen)) {
        return state;
      }

      const currentScreen = state.navigation.currentScreen;
      const currentIsReference = [
        "evidenceDossier",
        "caseFile",
      ].includes(currentScreen);

      return {
        ...state,
        navigation: {
          ...state.navigation,
          referenceReturnScreen: currentIsReference
            ? state.navigation.referenceReturnScreen || "clientBriefing"
            : currentScreen,
          currentScreen: referenceScreen,
          visitedScreens: addUnique(
            state.navigation.visitedScreens || [],
            referenceScreen
          ),
        },
      };
    }

    case "BACK_TO_SIMULATION":
      return {
        ...state,
        navigation: {
          ...state.navigation,
          currentScreen:
            state.navigation.referenceReturnScreen || "clientBriefing",
          referenceMode: false,
          referenceReturnScreen: null,
        },
      };

       
case "SET_SCREEN": {
  const navigation = {
    completedScreens: [],
    visitedScreens: [],
    submittedScreens: [],
    ...state.navigation,
  };

  const currentScreen = navigation.currentScreen;
  const nextScreen = action.payload;

  const currentIndex = screenOrder.indexOf(currentScreen);
  const nextIndex = screenOrder.indexOf(nextScreen);

  if (
    !nextScreen ||
    nextIndex === -1 ||
    currentIndex === -1 ||
    currentScreen === nextScreen
  ) {
    return state;
  }

  if (navigation.submittedScreens.includes(nextScreen)) {
    return state;
  }

  const isReturningHome = nextScreen === "welcome";
  const isPreviouslyVisited =
    navigation.visitedScreens.includes(nextScreen);

  const isNextScreen = nextIndex === currentIndex + 1;

  const isApprovedTimeoutSkip =
    currentScreen === "frameworkSelection" &&
    nextScreen === "finalDiagnosis" &&
    (state.timer?.expiredBlocks || []).includes(
      "frameworkSelection"
    );

  const screensWithoutSubmission = [
    "welcome",
    "teamSetup",
    "clientBriefing",
    "evidenceDossier",
    "mission2Intro",
  ];

  const currentScreenSubmitted =
    navigation.submittedScreens.includes(currentScreen);

  const selectedFrameworks = state.frameworks?.selected || [];

  const allFrameworkActivitiesSubmitted =
    selectedFrameworks.length === 3 &&
    selectedFrameworks.every(
      (frameworkId) =>
        state.frameworks?.activities?.[frameworkId]?.submitted === true
    );

  const frameworkActivitiesExpired = (
    state.timer?.expiredBlocks || []
  ).includes("frameworkActivities");

  const canLeaveFrameworkActivities =
    currentScreen === "frameworkActivities" &&
    nextScreen === "finalDiagnosis" &&
    (
      allFrameworkActivitiesSubmitted ||
      frameworkActivitiesExpired
    );

  if (
    nextIndex > currentIndex &&
    !screensWithoutSubmission.includes(currentScreen) &&
    !currentScreenSubmitted &&
    !canLeaveFrameworkActivities &&
    !isApprovedTimeoutSkip
  ) {
    return state;
  }

  if (
    !isReturningHome &&
    !isPreviouslyVisited &&
    !isNextScreen &&
    !isApprovedTimeoutSkip
  ) {
    return state;
  }

  return {
    ...state,
    navigation: {
      ...navigation,
      currentScreen: nextScreen,

      visitedScreens: isPreviouslyVisited
        ? navigation.visitedScreens
        : [...navigation.visitedScreens, nextScreen],

      completedScreens: navigation.completedScreens.includes(
        currentScreen
      )
        ? navigation.completedScreens
        : [...navigation.completedScreens, currentScreen],
    },
  };
}

  case "SELECT_FRAMEWORKS": {
  const selected = action.payload;

  if (
    !Array.isArray(selected) ||
    selected.length > 3 ||
    new Set(selected).size !== selected.length
  ) {
    return state;
  }

  const selectedFrameworks = selected.map((id) =>
    frameworkRegistry.find((framework) => framework.id === id)
  );

  if (selectedFrameworks.some((framework) => !framework)) {
    return state;
  }

  const selectedStages = selectedFrameworks.map(
    (framework) => framework.stageId
  );

  if (new Set(selectedStages).size !== selectedStages.length) {
    return state;
  }

  if (
    (state.navigation.submittedScreens || []).includes(
      "frameworkSelection"
    ) ||
    (state.timer.expiredBlocks || []).includes("frameworkSelection")
  ) {
    return state;
  }

  const stageOrder = {
  identify: 1,
  diagnose: 2,
  implement: 3,
};

const orderedSelection = [...selected].sort((a, b) => {
  const frameworkA = frameworkRegistry.find(
    (framework) => framework.id === a
  );

  const frameworkB = frameworkRegistry.find(
    (framework) => framework.id === b
  );

  return (
    stageOrder[frameworkA.stageId] -
    stageOrder[frameworkB.stageId]
  );
});

return {
  ...state,
  frameworks: {
    ...state.frameworks,
    selected: orderedSelection,
  },
};
}
    case "SAVE_DIAGNOSIS_ANSWERS": {
      if (
        (state.navigation.submittedScreens || []).includes(
          "finalDiagnosis"
        )
      ) {
        return state;
      }

      return {
        ...state,
        diagnosis: {
          ...state.diagnosis,
          answers: {
            ...(state.diagnosis?.answers || {}),
            ...(action.payload || {}),
          },
        },
      };
    }

    case "SUBMIT_SCREEN": {
      const screen = action.payload;

      if (
        typeof screen !== "string" ||
        !screen.trim() ||
        !screenOrder.includes(screen) ||
        (state.navigation.submittedScreens || []).includes(screen)
      ) {
        return state;
      }

      return {
        ...state,
        navigation: {
          ...state.navigation,
          submittedScreens: addUnique(
            state.navigation.submittedScreens || [],
            screen
          ),
          completedScreens: addUnique(
            state.navigation.completedScreens || [],
            screen
          ),
        },
      };
    }

    case "SAVE_ACTIVITY_ANSWERS": {
      const { frameworkId, answers } = action.payload || {};

      if (
        typeof frameworkId !== "string" ||
        !frameworkId.trim() ||
        !answers ||
        typeof answers !== "object" ||
        Array.isArray(answers)
      ) {
        return state;
      }

      const currentActivity =
        state.frameworks?.activities?.[frameworkId] || {};

      if (
        currentActivity.submitted ||
        (state.navigation.submittedScreens || []).includes(
          "frameworkActivities"
        ) ||
        (state.timer.expiredBlocks || []).includes("frameworkActivities")
      ) {
        return state;
      }

      return {
        ...state,
        frameworks: {
          ...state.frameworks,
          activities: {
            ...state.frameworks.activities,
            [frameworkId]: {
              ...currentActivity,
              answers: {
                ...(currentActivity.answers || {}),
                ...answers,
              },
              status: "in_progress",
              submitted: false,
            },
          },
        },
      };
    }

    case "SUBMIT_ACTIVITY_STAGE": {
      const { frameworkId, stage } = action.payload || {};

      if (!frameworkId || stage !== "practical") {
        return state;
      }

      const currentActivity =
        state.frameworks?.activities?.[frameworkId] || {};

      if (
        currentActivity.submitted ||
        currentActivity.practicalSubmitted ||
        (state.navigation.submittedScreens || []).includes(
          "frameworkActivities"
        ) ||
        (state.timer.expiredBlocks || []).includes("frameworkActivities")
      ) {
        return state;
      }

      return {
        ...state,
        frameworks: {
          ...state.frameworks,
          activities: {
            ...state.frameworks.activities,
            [frameworkId]: {
              ...currentActivity,
              practicalSubmitted: true,
              currentStage: "questions",
              status: "in_progress",
            },
          },
        },
      };
    }

    case "SUBMIT_ACTIVITY": {
      const { frameworkId, score } = action.payload || {};

      if (
        typeof frameworkId !== "string" ||
        !frameworkId.trim()
      ) {
        return state;
      }

      const currentActivity =
        state.frameworks?.activities?.[frameworkId] || {};

      if (
        currentActivity.submitted ||
        (state.navigation.submittedScreens || []).includes(
          "frameworkActivities"
        ) ||
        (state.timer.expiredBlocks || []).includes("frameworkActivities")
      ) {
        return state;
      }

      return {
        ...state,
        frameworks: {
          ...state.frameworks,
          activities: {
            ...state.frameworks.activities,
            [frameworkId]: {
              ...currentActivity,
              submitted: true,
              status: "submitted",
              score,
            },
          },
        },
      };
    }

    case "START_TIMER": {
      const { blockId, deadline, durationSeconds } =
        action.payload || {};

      if (!blockId || !deadline || !durationSeconds) {
        return state;
      }

      if (
        state.timer.currentBlock === blockId ||
        (state.timer.expiredBlocks || []).includes(blockId)
      ) {
        return state;
      }

      return {
        ...state,
        timer: {
          ...state.timer,
          currentBlock: blockId,
          deadline,
          durationSeconds,
          timeUpBlock: null,
        },
      };
    }

    case "EXPIRE_TIMER": {
      const { blockId } = action.payload || {};

      if (
        !blockId ||
        state.timer.currentBlock !== blockId ||
        (state.timer.expiredBlocks || []).includes(blockId)
      ) {
        return state;
      }

      const expiredBlocks = addUnique(
        state.timer.expiredBlocks || [],
        blockId
      );

      let nextState = {
        ...state,
        timer: {
          ...state.timer,
          expiredBlocks,
          timeUpBlock: blockId,
        },
      };

      // Auto-submit Mission 1 when its timer expires.
      if (blockId === "mission1") {
        nextState = {
          ...nextState,
          mission1: {
            ...state.mission1,
            submitted: true,
          },
          navigation: {
            ...nextState.navigation,
            submittedScreens: addUnique(
              nextState.navigation.submittedScreens || [],
              "mission1"
            ),
            completedScreens: addUnique(
              nextState.navigation.completedScreens || [],
              "mission1"
            ),
          },
        };
      }

      // Auto-submit unfinished framework activities when Mission 2 expires.
      if (blockId === "frameworkActivities") {
        const activities = {
          ...state.frameworks.activities,
        };

        (state.frameworks.selected || []).forEach((frameworkId) => {
          const activity = activities[frameworkId] || {};

          activities[frameworkId] = {
            ...activity,
            answers: activity.answers || {},
            status: "submitted",
            submitted: true,
          };
        });

        nextState = {
          ...nextState,
          frameworks: {
            ...state.frameworks,
            activities,
          },
          navigation: {
            ...nextState.navigation,
            submittedScreens: addUnique(
              nextState.navigation.submittedScreens || [],
              "frameworkActivities"
            ),
            completedScreens: addUnique(
              nextState.navigation.completedScreens || [],
              "frameworkActivities"
            ),
          },
        };
      }

      return nextState;
    }

    case "SAVE_BOARDROOM": {
      if (
        (state.navigation.submittedScreens || []).includes(
          "boardroomBudget"
        ) ||
        (state.timer.expiredBlocks || []).includes("boardroomBudget")
      ) {
        return state;
      }

      const {
        budgetAllocations = {},
        rationale = "",
      } = action.payload || {};

      return {
        ...state,
        boardroom: {
          ...state.boardroom,
          budgetAllocations,
          rationale,
        },
      };
    }

    case "SAVE_CHANGE_MANAGEMENT": {
      if (
        (state.navigation.submittedScreens || []).includes(
          "changeManagement"
        )
      ) {
        return state;
      }

      const answers = action.payload;

      if (
        !answers ||
        typeof answers !== "object" ||
        Array.isArray(answers)
      ) {
        return state;
      }

      return {
        ...state,
        challenges: {
          ...state.challenges,
          changeManagement: {
            ...(state.challenges.changeManagement || {}),
            answers: {
              ...(state.challenges.changeManagement?.answers || {}),
              ...answers,
            },
          },
        },
      };
    }

    case "SAVE_ETHICS": {
      if (
        (state.navigation.submittedScreens || []).includes("ethics") ||
        (state.timer.expiredBlocks || []).includes("ethics")
      ) {
        return state;
      }

      const payload = action.payload || {};

      return {
        ...state,
        challenges: {
          ...state.challenges,
          ethicalDilemma: {
            ...(state.challenges.ethicalDilemma || {}),
            answers: {
              ...(state.challenges.ethicalDilemma?.answers || {}),
              ...payload,
            },
          },
        },
      };
    }

    case "ASSIGN_SURPRISE_EVENT": {
      if (state.challenges.surpriseEventId) {
        return state;
      }

      const eventId = action.payload;

      if (
        ![
          "budgetShock",
          "competitiveThreat",
          "employeeCrisis",
          "clientConflict",
        ].includes(eventId)
      ) {
        return state;
      }

      return {
        ...state,
        challenges: {
          ...state.challenges,
          surpriseEventId: eventId,
        },
      };
    }

    case "SAVE_SURPRISE_EVENT": {
      if (
        (state.navigation.submittedScreens || []).includes(
          "surpriseEvent"
        ) ||
        (state.timer.expiredBlocks || []).includes("surpriseEvent")
      ) {
        return state;
      }

      const payload = action.payload || {};

      return {
        ...state,
        challenges: {
          ...state.challenges,
          surpriseEventAnswers: {
            ...(state.challenges.surpriseEventAnswers || {}),
            ...payload,
          },
        },
      };
    }

    case "SAVE_FINAL_RATIONALE": {
      if (
        (state.navigation.submittedScreens || []).includes(
          "finalRationale"
        )
      ) {
        return state;
      }

      const payload = action.payload || {};

      return {
        ...state,
        finalRationale: {
          ...state.finalRationale,
          answers: {
            ...(state.finalRationale?.answers || {}),
            ...payload,
          },
        },
      };
    }

    case "SAVE_RESULTS": {
      const resultsAlreadySaved =
        state.results?.performanceBand != null ||
        Object.keys(state.results?.scores || {}).length > 0;

      if (
        !(state.navigation.submittedScreens || []).includes(
          "finalRationale"
        ) ||
        resultsAlreadySaved
      ) {
        return state;
      }

      return {
        ...state,
        results: {
          ...state.results,
          ...(action.payload || {}),
        },
      };
    }

    default:
      return state;
  }
}
