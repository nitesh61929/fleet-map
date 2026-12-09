import { useState } from "react";
import { FALLBACK_STYLE_URL, HARBOR_VIEW, MAP_STYLE_URL } from "../map/config";
import { Map, Marker, NavigationControl } from "react-map-gl/maplibre";
import "maplibre-gl/dist/maplibre-gl.css";
import { BASE } from "../telemetry/movement";
import type { Boat } from "../telemetry/types";
import { BoatMarker } from "./BoatMarker";

type MapStatus = "loading" | "ready" | "error";

interface FleetMapProps {
  boats: Boat[];
  selectedBoatId: string | null;
  onSelectBoat: (id: string) => void;
}

export function FleetMap({
  boats,
  selectedBoatId,
  onSelectBoat,
}: FleetMapProps) {
  const [styleUrl, setStyleUrl] = useState(MAP_STYLE_URL);
  const [hasStyle, setHasStyle] = useState(false);
  const [status, setStatus] = useState<MapStatus>("loading");

  const handleError = () => {
    if (hasStyle) return;

    if (styleUrl === MAP_STYLE_URL) {
      setStyleUrl(FALLBACK_STYLE_URL);
    } else {
      setStatus("error");
    }
  };

  return (
    <div className="map-area">
      <Map
        initialViewState={HARBOR_VIEW}
        mapStyle={styleUrl}
        dragRotate={false}
        onStyleData={() => setHasStyle(true)}
        onLoad={() => setStatus("ready")}
        onError={handleError}
      >
        <NavigationControl position="top-right" />

        <Marker longitude={BASE.lng} latitude={BASE.lat}>
          <div className="base-marker">BASE</div>
        </Marker>

        {boats.map((boat) => (
          <BoatMarker
            key={boat.id}
            boat={boat}
            isSelected={boat.id === selectedBoatId}
            onSelect={onSelectBoat}
          />
        ))}
      </Map>

      {status !== "ready" && (
        <p className="map-message" role="status">
          {status === "loading"
            ? "Loading map…"
            : "Map could not load. Check your connection and refresh."}
        </p>
      )}
    </div>
  );
}
