import { useMemo } from "react";
import { useBoats, useFleetUi } from "../state/contexts";

// Used by the list AND the map, so they always agree
export const useVisibleBoats = () => {
  const boats = useBoats();
  const { statusFilter, query } = useFleetUi().state;

  return useMemo(() => {
    const text = query.trim().toLowerCase();
    return boats.filter(
      (boat) =>
        (statusFilter === "all" || boat.status === statusFilter) &&
        boat.name.toLowerCase().includes(text),
    );
  }, [boats, statusFilter, query]);
};
