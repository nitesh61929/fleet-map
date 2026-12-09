import { Marker } from "react-map-gl/maplibre";
import type { Boat } from "../telemetry/types";
import { STATUS_LABELS } from "../telemetry/status";

interface BoatMarkerProps {
  boat: Boat;
  isSelected: boolean;
  isHovered: boolean;
  onSelect: (id: string) => void;
}

export function BoatMarker({
  boat,
  isSelected,
  isHovered,
  onSelect,
}: BoatMarkerProps) {
  return (
    <Marker longitude={boat.lng} latitude={boat.lat} anchor="center">
      <button
        type="button"
        className={`boat-marker ${boat.status}${isSelected ? " selected" : ""}${isHovered ? " hovered" : ""}`}
        title={boat.name}
        aria-label={`${boat.name}, ${STATUS_LABELS[boat.status]}`}
        aria-pressed={isSelected}
        onClick={() => onSelect(boat.id)}
      >
        <svg
          viewBox="0 0 24 24"
          aria-hidden="true"
          style={{ transform: `rotate(${boat.headingDeg}deg)` }}
        >
          <path d="M12 2 L19 21 L12 17 L5 21 Z" />
        </svg>
      </button>
    </Marker>
  );
}
