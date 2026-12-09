import { useEffect, useMemo, useState } from "react";
import { createSimulatedSource } from "../telemetry/simulation";
import type { Boat } from "../telemetry/types";

export const useFleet = () => {
  const [source] = useState(createSimulatedSource);
  const [boats, setBoats] = useState<Boat[]>([]);
  const [isPaused, setIsPaused] = useState(false);
  const [timeScale, setTimeScale] = useState(1);

  useEffect(() => {
    if (isPaused) return;
    source.start(setBoats);
    return () => source.stop();
  }, [source, isPaused]);

  useEffect(() => {
    source.setTimeScale(timeScale);
  }, [source, timeScale]);

  const controls = useMemo(
    () => ({ isPaused, setIsPaused, timeScale, setTimeScale }),
    [isPaused, timeScale],
  );

  return { boats, controls };
};

export type SimControlsValue = ReturnType<typeof useFleet>["controls"];
