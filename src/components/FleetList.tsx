import { useVisibleBoats } from "../hooks/useVisibleBoats";
import { useFleetUi } from "../state/contexts";
import { STATUS_LABELS } from "../telemetry/status";

export function FleetList() {
  const boats = useVisibleBoats();
  const { state, dispatch } = useFleetUi();

  if (boats.length === 0) return <p>No boats match.</p>;

  return (
    <ul className="fleet-list">
      {boats.map((boat) => (
        <li key={boat.id}>
          <button
            type="button"
            className="fleet-row"
            aria-pressed={state.selectedBoatId === boat.id}
            onClick={() => dispatch({ type: "select", id: boat.id })}
            onMouseEnter={() => dispatch({ type: "hover", id: boat.id })}
            onMouseLeave={() => dispatch({ type: "hover", id: null })}
            onFocus={() => dispatch({ type: "hover", id: boat.id })}
            onBlur={() => dispatch({ type: "hover", id: null })}
          >
            <span className="row-top">
              <strong>{boat.name}</strong>
              <span className={`status-badge ${boat.status}`}>
                {STATUS_LABELS[boat.status]}
              </span>
            </span>
            <span className="row-bottom">
              <span>{boat.speedKnots} kn</span>
              <span className="battery" aria-hidden="true">
                <span
                  className={boat.batteryPct < 20 ? "fill low" : "fill"}
                  style={{ width: `${boat.batteryPct}%` }}
                />
              </span>
              <span>{Math.round(boat.batteryPct)}%</span>
            </span>
          </button>
        </li>
      ))}
    </ul>
  );
}
