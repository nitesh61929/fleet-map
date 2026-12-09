import { useEffect, useRef, useState } from "react";
import { FALLBACK_STYLE_URL, HARBOR_VIEW, MAP_STYLE_URL } from "../map/config";
import {
  Map,
  Marker,
  NavigationControl,
  type MapRef,
} from "react-map-gl/maplibre";
import "maplibre-gl/dist/maplibre-gl.css";
import { BASE } from "../telemetry/movement";
import { BoatMarker } from "./BoatMarker";
import { useVisibleBoats } from "../hooks/useVisibleBoats";
import { useFleetUi, useBoats } from "../state/contexts";

type MapStatus = "loading" | "ready" | "error";

export function FleetMap() {
  const boats = useVisibleBoats();
  const { state, dispatch } = useFleetUi();

  const mapRef = useRef<MapRef>(null);
  const flownToId = useRef<string | null>(null);
  const selected = useBoats().find((b) => b.id === state.selectedBoatId);

  const [styleUrl, setStyleUrl] = useState(MAP_STYLE_URL);
  const [hasStyle, setHasStyle] = useState(false);
  const [status, setStatus] = useState<MapStatus>("loading");

  useEffect(() => {
    if (!selected) {
      flownToId.current = null;
      return;
    }
    const center: [number, number] = [selected.lng, selected.lat];

    if (flownToId.current !== selected.id) {
      flownToId.current = selected.id;
      mapRef.current?.flyTo({ center, zoom: 14, duration: 1200 });
    } else if (state.isFollowing) {
      mapRef.current?.easeTo({ center, duration: 900 });
    }
  }, [selected, state.isFollowing]);

  const resetView = () => {
    dispatch({ type: "follow", on: false });
    mapRef.current?.flyTo({
      center: [HARBOR_VIEW.longitude, HARBOR_VIEW.latitude],
      zoom: HARBOR_VIEW.zoom,
    });
  };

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
        ref={mapRef}
        onDragStart={() => dispatch({ type: "follow", on: false })}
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

      <button type="button" className="reset-view" onClick={resetView}>
        Reset view
      </button>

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
