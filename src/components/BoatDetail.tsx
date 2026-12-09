import { useNow } from "../hooks/useNow";
import { useBoats, useFleetUi } from "../state/contexts";
import { STATUS_LABELS } from "../telemetry/status";

export function BoatDetail() {
  const boats = useBoats();
  const { state, dispatch } = useFleetUi();
  const now = useNow();

  // Look up by id every render, so the values are always current
  const boat = boats.find((b) => b.id === state.selectedBoatId);
  if (!boat) return null;

  const secondsAgo = Math.max(0, Math.round((now - boat.lastUpdated) / 1000));
  const heading = Math.round(boat.headingDeg) % 360;

  return (
    <section className="detail" aria-label={`${boat.name} details`}>
      <h2>{boat.name}</h2>
      <dl>
        <dt>Status</dt>
        <dd>{STATUS_LABELS[boat.status]}</dd>
        <dt>Speed</dt>
        <dd>{boat.speedKnots} kn</dd>
        <dt>Heading</dt>
        <dd>
          <span
            className="arrow"
            aria-hidden="true"
            style={{ transform: `rotate(${boat.headingDeg}deg)` }}
          >
            ↑
          </span>{" "}
          {heading}°
        </dd>
        <dt>Battery</dt>
        <dd>{Math.round(boat.batteryPct)}%</dd>
        <dt>Position</dt>
        <dd>
          {boat.lat.toFixed(4)}, {boat.lng.toFixed(4)}
        </dd>
        <dt>Updated</dt>
        <dd>{secondsAgo}s ago</dd>
      </dl>
      <button
        type="button"
        aria-pressed={state.isFollowing}
        onClick={() => dispatch({ type: "follow", on: !state.isFollowing })}
      >
        {state.isFollowing ? "Following" : "Follow"}
      </button>{" "}
      <button
        type="button"
        onClick={() => dispatch({ type: "select", id: null })}
      >
        Close
      </button>
    </section>
  );
}
