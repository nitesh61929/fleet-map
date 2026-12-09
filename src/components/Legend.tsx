import { STATUS_LABELS, STATUSES } from "../telemetry/status";

export function Legend() {
  return (
    <ul className="legend" aria-label="Status colors">
      {STATUSES.map((status) => (
        <li key={status}>
          <span className={`status-badge ${status}`}>
            {STATUS_LABELS[status]}
          </span>
        </li>
      ))}
    </ul>
  );
}
