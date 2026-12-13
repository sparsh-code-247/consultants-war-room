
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

export function gameReducer(state, action) {
  switch (action.type) {
    case "RESET_GAME":
  return {
    ...initialGameState,
    session: {
      ...initialGameState.session,
    },
    navigation: {
      ...initialGameState.navigation,
      currentScreen: "teamSetup",
    },
  };
  case "RESTART_SESSION": {
  const keepScenario = action.payload === "same";

  return {
    ...initialGameState,

    session: {
      ...initialGameState.session,
      teamName: state.session.teamName,
      members: [...(state.session.members || [])],
      scenarioId: keepScenario
        ? state.session.scenarioId
        : null,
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
    case "UPDATE_SESSION":
      return {
        ...state,
        session: {
          ...state.session,
          ...action.payload,
        },
      };


case "OPEN_REFERENCE": {
  const referenceScreen = action.payload;

  if (
    !["evidenceDossier", "caseFile"].includes(referenceScreen)
  ) {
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
      visitedScreens: state.navigation.visitedScreens.includes(
        referenceScreen
      )
        ? state.navigation.visitedScreens
        : [...state.navigation.visitedScreens, referenceScreen],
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
      const nextScreen = action.payload;

      const navigation = {
        completedScreens: [],
        visitedScreens: [],
        submittedScreens: [],
        ...state.navigation,
      };

      if (
        typeof nextScreen !== "string" ||
        !nextScreen.trim()
      ) {
        return state;
      }

      if (navigation.submittedScreens.includes(nextScreen)) {
        return state;
      }

      return {
        ...state,
        navigation: {
          ...navigation,
          currentScreen: nextScreen,

          visitedScreens: navigation.visitedScreens.includes(
            nextScreen
          )
            ? navigation.visitedScreens
            : [...navigation.visitedScreens, nextScreen],

          completedScreens: navigation.completedScreens.includes(
            navigation.currentScreen
          )
            ? navigation.completedScreens
            : [
                ...navigation.completedScreens,
                navigation.currentScreen,
              ],
        },
      };
    }

    case "UPDATE_MISSION1": {
      if (
        (state.navigation.submittedScreens || []).includes("mission1") ||
        (state.timer.expiredBlocks || []).includes("mission1")
      ) {
        return state;
      }

      const payload = action.payload || {};

      return {
        ...state,
        mission1: {
          ...state.mission1,
          ...payload,
        },
      };
    }

    case "SELECT_FRAMEWORKS": {
  const selected = action.payload;

  // Students select frameworks one at a time.
  // The 2-framework minimum is enforced when they continue.
  if (
    !Array.isArray(selected) ||
    selected.length > 3 ||
    new Set(selected).size !== selected.length
  ) {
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

  return {
    ...state,
    frameworks: {
      ...state.frameworks,
      selected,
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
        (state.navigation.submittedScreens || []).includes(screen)
      ) {
        return state;
      }

      return {
        ...state,
        navigation: {
          ...state.navigation,

          submittedScreens: [
            ...(state.navigation.submittedScreens || []),
            screen,
          ],

          completedScreens: (
            state.navigation.completedScreens || []
          ).includes(screen)
            ? state.navigation.completedScreens
            : [
                ...(state.navigation.completedScreens || []),
                screen,
              ],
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
        state.frameworks.activities[frameworkId];

      if (currentActivity?.submitted) {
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
                ...(currentActivity?.answers || {}),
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
    state.frameworks.activities[frameworkId] || {};

  if (currentActivity.submitted || currentActivity.practicalSubmitted) {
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

      if (!frameworkId) {
        return state;
      }

      return {
        ...state,
        frameworks: {
          ...state.frameworks,
          activities: {
            ...state.frameworks.activities,
            [frameworkId]: {
              ...state.frameworks.activities[frameworkId],
              status: "submitted",
              submitted: true,
              ...(score !== undefined && score !== null
                ? { score }
                : {}),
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

      if (state.timer.currentBlock === blockId) {
        return state;
      }

      if (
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

      const expiredBlocks = [
        ...(state.timer.expiredBlocks || []),
        blockId,
      ];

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

            submittedScreens: (
              nextState.navigation.submittedScreens || []
            ).includes("mission1")
              ? nextState.navigation.submittedScreens
              : [
                  ...(nextState.navigation.submittedScreens || []),
                  "mission1",
                ],

            completedScreens: (
              nextState.navigation.completedScreens || []
            ).includes("mission1")
              ? nextState.navigation.completedScreens
              : [
                  ...(nextState.navigation.completedScreens || []),
                  "mission1",
                ],
          },
        };
      }

      // Lock Framework Selection when its timer expires.
      if (blockId === "frameworkSelection") {
        nextState = {
          ...nextState,
          navigation: {
            ...nextState.navigation,

            submittedScreens: (
              nextState.navigation.submittedScreens || []
            ).includes("frameworkSelection")
              ? nextState.navigation.submittedScreens
              : [
                  ...(nextState.navigation.submittedScreens || []),
                  "frameworkSelection",
                ],

            completedScreens: (
              nextState.navigation.completedScreens || []
            ).includes("frameworkSelection")
              ? nextState.navigation.completedScreens
              : [
                  ...(nextState.navigation.completedScreens || []),
                  "frameworkSelection",
                ],
          },
        };
      }

      // Auto-submit unfinished framework activities when Mission 2 expires.
      if (blockId === "frameworkActivities") {
        const activities = {
          ...state.frameworks.activities,
        };

        (state.frameworks.selected || []).forEach(
          (frameworkId) => {
            const activity = activities[frameworkId] || {};

            activities[frameworkId] = {
              ...activity,
              answers: activity.answers || {},
              status: "submitted",
              submitted: true,
            };
          }
        );

        nextState = {
          ...nextState,
          frameworks: {
            ...state.frameworks,
            activities,
          },
          navigation: {
            ...nextState.navigation,

            submittedScreens: (
              nextState.navigation.submittedScreens || []
            ).includes("frameworkActivities")
              ? nextState.navigation.submittedScreens
              : [
                  ...(nextState.navigation.submittedScreens || []),
                  "frameworkActivities",
                ],

            completedScreens: (
              nextState.navigation.completedScreens || []
            ).includes("frameworkActivities")
              ? nextState.navigation.completedScreens
              : [
                  ...(nextState.navigation.completedScreens || []),
                  "frameworkActivities",
                ],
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
        (state.navigation.submittedScreens || []).includes("ethics")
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
      const payload = action.payload || {};

      return {
        ...state,
        results: {
          ...state.results,
          ...payload,
        },
      };
    }

    default:
      return state;
  }
}
  