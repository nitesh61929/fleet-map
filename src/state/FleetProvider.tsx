import { useMemo, useReducer, type ReactNode } from "react";
import { useFleet } from "../hooks/useFleet";
import {
  FleetDataContext,
  FleetUiContext,
  SimControlsContext,
} from "./contexts";
import { fleetUiReducer, initialUiState } from "./fleetUi";

export function FleetProvider({ children }: { children: ReactNode }) {
  const { boats, controls } = useFleet();
  const [state, dispatch] = useReducer(fleetUiReducer, initialUiState);

  // Same object until state changes, so ticks don't re-render UI consumers
  const ui = useMemo(() => ({ state, dispatch }), [state]);

  return (
    <FleetDataContext value={boats}>
      <FleetUiContext value={ui}>
        <SimControlsContext value={controls}>{children}</SimControlsContext>
      </FleetUiContext>
    </FleetDataContext>
  );
}
