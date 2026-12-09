import { createContext, useContext, type Dispatch } from "react";
import type { Boat } from "../telemetry/types";
import type { FleetUiAction, FleetUiState } from "./fleetUi";
import type { SimControlsValue } from "../hooks/useFleet";

interface FleetUi {
  state: FleetUiState;
  dispatch: Dispatch<FleetUiAction>;
}

export const FleetDataContext = createContext<Boat[] | null>(null);
export const FleetUiContext = createContext<FleetUi | null>(null);
export const SimControlsContext = createContext<SimControlsValue | null>(null);

export const useSimControls = () => {
  const controls = useContext(SimControlsContext);
  if (!controls) throw new Error("useSimControls must be inside FleetProvider");
  return controls;
};

export const useBoats = () => {
  const boats = useContext(FleetDataContext);
  if (!boats) throw new Error("useBoats must be inside FleetProvider");
  return boats;
};

export const useFleetUi = () => {
  const ui = useContext(FleetUiContext);
  if (!ui) throw new Error("useFleetUi must be inside FleetProvider");
  return ui;
};
