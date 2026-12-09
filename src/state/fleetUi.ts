import type { BoatStatus } from "../telemetry/types";

export interface FleetUiState {
  selectedBoatId: string | null;
  hoveredBoatId: string | null;
  statusFilter: BoatStatus | "all";
  query: string;
  isFollowing: boolean;
}

export type FleetUiAction =
  | { type: "select"; id: string | null }
  | { type: "hover"; id: string | null }
  | { type: "filter"; status: BoatStatus | "all" }
  | { type: "search"; query: string }
  | { type: "follow"; on: boolean };

export const initialUiState: FleetUiState = {
  selectedBoatId: null,
  hoveredBoatId: null,
  statusFilter: "all",
  query: "",
  isFollowing: false,
};

export const fleetUiReducer = (
  state: FleetUiState,
  action: FleetUiAction,
): FleetUiState => {
  switch (action.type) {
    case "select":
      return {
        ...state,
        selectedBoatId: action.id,
        isFollowing: action.id === state.selectedBoatId && state.isFollowing,
      };
    case "follow":
      return { ...state, isFollowing: action.on };
    case "hover":
      return { ...state, hoveredBoatId: action.id };
    case "filter":
      return { ...state, statusFilter: action.status };
    case "search":
      return { ...state, query: action.query };
  }
};
