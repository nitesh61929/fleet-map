import { useState } from "react";
import { FALLBACK_STYLE_URL, HARBOR_VIEW, MAP_STYLE_URL } from "../map/config";
import { Map, NavigationControl } from "react-map-gl/maplibre";
import "maplibre-gl/dist/maplibre-gl.css";

type MapStatus = "loading" | "ready" | "error";

export function FleetMap() {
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
        onStyleData={() => setHasStyle(true)}
        onLoad={() => setStatus("ready")}
        onError={handleError}
      >
        <NavigationControl position="top-right" />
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
