import { useFleetUi } from "../state/contexts";
import { STATUS_LABELS, STATUSES } from "../telemetry/status";

export function Filters() {
  const { state, dispatch } = useFleetUi();
  const options = ["all", ...STATUSES] as const;

  return (
    <div className="filters">
      <input
        type="search"
        placeholder="Search by name"
        aria-label="Search boats by name"
        value={state.query}
        onChange={(e) => dispatch({ type: "search", query: e.target.value })}
      />

      <div className="chips" role="group" aria-label="Filter by status">
        {options.map((status) => (
          <button
            key={status}
            type="button"
            className="chip"
            aria-pressed={state.statusFilter === status}
            onClick={() => dispatch({ type: "filter", status })}
          >
            {status === "all" ? "All" : STATUS_LABELS[status]}
          </button>
        ))}
      </div>
    </div>
  );
}
