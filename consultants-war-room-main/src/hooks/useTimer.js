
import { useEffect, useState } from "react";
import { useGame } from "../context/GameContext";

const FRAMEWORK_ACTIVITIES_DURATION = 300;
const WARNING_THRESHOLD = 30;

function formatTime(seconds) {
  const safeSeconds = Math.max(0, seconds);
  const minutes = Math.floor(safeSeconds / 60);
  const remainingSeconds = safeSeconds % 60;

  return `${String(minutes).padStart(2, "0")}:${String(
    remainingSeconds
  ).padStart(2, "0")}`;
}

export function useTimer(
  blockId,
  durationSeconds = FRAMEWORK_ACTIVITIES_DURATION
) {
  const { gameState, dispatch } = useGame();

  const timer = gameState.timer || {};
  const isThisBlock = timer.currentBlock === blockId;

  useEffect(() => {
    if (!isThisBlock) {
      dispatch({
        type: "START_TIMER",
        payload: {
          blockId,
          deadline: Date.now() + durationSeconds * 1000,
          durationSeconds,
        },
      });
    }
  }, [blockId, durationSeconds, isThisBlock, dispatch]);

  const [now, setNow] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setNow(Date.now());
    }, 250);

    return () => clearInterval(interval);
  }, []);

  const deadline = isThisBlock ? timer.deadline : null;

  const secondsRemaining = deadline
    ? Math.max(
        0,
        Math.ceil((deadline - (now || deadline - durationSeconds * 1000)) / 1000)
      )
    : durationSeconds;

  const isWarning =
    secondsRemaining <= WARNING_THRESHOLD && secondsRemaining > 0;

  const isExpired = secondsRemaining === 0;

  useEffect(() => {
    if (
      isExpired &&
      isThisBlock &&
      !timer.expiredBlocks?.includes(blockId)
    ) {
      dispatch({
        type: "EXPIRE_TIMER",
        payload: { blockId },
      });
    }
  }, [isExpired, isThisBlock, blockId, timer.expiredBlocks, dispatch]);

  return {
    secondsRemaining,
    formattedTime: formatTime(secondsRemaining),
    isWarning,
    isExpired,
  };
}
