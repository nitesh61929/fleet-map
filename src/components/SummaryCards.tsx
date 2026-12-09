import { useBoats } from "../state/contexts";
import type { BoatStatus } from "../telemetry/types";

export function SummaryCards() {
  const boats = useBoats();
  const count = (status: BoatStatus) =>
    boats.filter((boat) => boat.status === status).length;

  const cards = [
    { label: "Total", value: boats.length },
    { label: "Patrolling", value: count("patrolling") },
    { label: "Returning", value: count("returning") },
    { label: "Low battery", value: count("low-battery") },
  ];

  return (
    <dl className="summary">
      {cards.map((card) => (
        <div key={card.label} className="card">
          <dt>{card.label}</dt>
          <dd>{card.value}</dd>
        </div>
      ))}
    </dl>
  );
}
