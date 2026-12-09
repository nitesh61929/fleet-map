import { useState } from "react";
import { FALLBACK_STYLE_URL, HARBOR_VIEW, MAP_STYLE_URL } from "../map/config";
import { Map, Marker, NavigationControl } from "react-map-gl/maplibre";
import "maplibre-gl/dist/maplibre-gl.css";
import { BASE } from "../telemetry/movement";
import { BoatMarker } from "./BoatMarker";
import { useVisibleBoats } from "../hooks/useVisibleBoats";
import { useFleetUi } from "../state/contexts";

type MapStatus = "loading" | "ready" | "error";

export function FleetMap() {
  const boats = useVisibleBoats();
  const { state, dispatch } = useFleetUi();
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
            isSelected={boat.id === state.selectedBoatId}
            isHovered={boat.id === state.hoveredBoatId}
            onSelect={(id) => dispatch({ type: "select", id })}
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
