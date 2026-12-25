import { useEffect } from "react";
import { useGame } from "./context/GameContext";
import Welcome from "./features/welcome/Welcome";
import TeamSetup from "./features/team-setup/TeamSetup";
import ClientBriefing from "./features/client-briefing/ClientBriefing";
import EvidenceDossier from "./features/evidence-dossier/EvidenceDossier";
import Mission1 from "./pages/Mission1";
import Mission2Intro from "./pages/Mission2Intro";
import FrameworkSelection from "./features/framework-selection/FrameworkSelection";
import FrameworkActivities from "./features/framework-activities/FrameworkActivities";
import ChangeManagement from "./features/change-management/ChangeManagement";
import Ethics from "./features/ethics/Ethics";
import SurpriseEvent from "./features/surprise-event/SurpriseEvent";
import BoardroomBudget from "./features/boardroom/BoardroomBudget";
import FinalRationale from "./features/final-rationale/FinalRationale";
import FinalDiagnosis from "./features/final-diagnosis/FinalDiagnosis";
import CaseFile from "./features/case-file/CaseFile";
import Results from "./pages/Results";

const SCREEN_COMPONENTS = {
  welcome: Welcome,
  teamSetup: TeamSetup,
  clientBriefing: ClientBriefing,
  evidenceDossier: EvidenceDossier,
  mission1: Mission1,
  mission2Intro: Mission2Intro,
  frameworkSelection: FrameworkSelection,
  frameworkActivities: FrameworkActivities,
  finalDiagnosis: FinalDiagnosis,
  boardroomBudget: BoardroomBudget,
  changeManagement: ChangeManagement,
  ethics: Ethics,
  surpriseEvent: SurpriseEvent,
  finalRationale: FinalRationale,
  caseFile: CaseFile,
  results: Results,
};

const UPCOMING_SCREENS = {};

function ScreenPlaceholder({ title }) {
  return (
    <main className="app-placeholder">
      <p className="app-placeholder-eyebrow">
        THE CONSULTANT'S WAR ROOM
      </p>

      <h1>{title}</h1>

      <p>
        This section is scheduled for development.
        Your game progress has been saved.
      </p>
    </main>
  );
}

function App() {
  const { gameState } = useGame();

  const currentScreen = gameState.navigation.currentScreen;
  useEffect(() => {
  window.scrollTo({
    top: 0,
    left: 0,
    behavior: "auto",
  });
}, [currentScreen]);
  const ScreenComponent = SCREEN_COMPONENTS[currentScreen];

  if (ScreenComponent) {
    return <ScreenComponent />;
  }

  if (UPCOMING_SCREENS[currentScreen]) {
    return (
      <ScreenPlaceholder
        title={UPCOMING_SCREENS[currentScreen]}
      />
    );
  }

  return <ScreenPlaceholder title="Screen unavailable" />;
}

export default App;
