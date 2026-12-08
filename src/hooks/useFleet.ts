import { useEffect, useState } from "react";
import { createSimulatedSource } from "../telemetry/simulation";
import type { Boat } from "../telemetry/types";

export const useFleet = () => {
  // Created once, not on every render
  const [source] = useState(createSimulatedSource);
  const [boats, setBoats] = useState<Boat[]>([]);

  useEffect(() => {
    source.start(setBoats);
    return () => source.stop();
  }, [source]);

  return { boats };
};
