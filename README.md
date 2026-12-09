# Fleet Map — Live Autonomous Vessel Tracking (Simulated)

A web app that shows 8 simulated autonomous boats moving around the Port of Los Angeles / Long Beach. Built to practice live map visualization.

**Live demo:** https://fleet-map-vert.vercel.app/

> All boat data is simulated. The map itself is real (OpenStreetMap).

![Screenshot](docs/screenshot.png) <!-- add a screenshot here -->

## Features

- Live boat markers, rotated by heading and colored by status
- Fleet list with search, status filters and battery bars
- Detail card, fly-to, follow mode (drag cancels it) and reset view
- Pause / play and 1x / 5x / 20x simulation speed
- Keyboard-friendly, with status shown as text as well as color

## Tech stack

React, TypeScript, Vite, MapLibre GL (`maplibre-gl`, `react-map-gl`), plain CSS. Map tiles: OpenFreeMap. Deployed on Vercel.

## Architecture

```
TelemetrySource --boats every 1s--> useFleet (state) --> Map + Side panel
 (simulation today)                  FleetProvider       (reducer: selection, filters)
 (WebSocket / AIS later)
```

The UI depends on the `TelemetrySource` interface (`start` / `stop`), not on the simulation. A WebSocket source can replace it without touching the UI.

## State management

- **Boats:** pushed by the telemetry source into React state
- **UI state:** `useReducer` with a typed action union (selection, hover, filter, search, follow)
- **Derived data:** the filtered list and counts are calculated, not stored
- **Two contexts:** boat data and UI state, so UI state changes don't re-render with every tick

## How the simulation works

Every second, each boat moves by `speed x time` in the direction of its heading. Kilometers become degrees (about 111 km per degree of latitude; longitude is scaled by cos(latitude)). Battery drains while moving. Below 35% a boat heads for the base, and below 20% it is marked low battery. At the base it charges, then goes out again. Boats turn around at the harbor edge.

## Run locally

```bash
npm install
npm run dev
```

## Tradeoffs

- DOM markers: simple and accessible for 8 boats. For 1,000+ I would use a GeoJSON layer.
- Context + `useReducer` instead of Redux: enough for this size.
- Harbor bounds are a rectangle, so boats can cross land.

## Next steps

- WebSocket telemetry, and real AIS data from AISStream.io
- Lost-signal state when updates stop
- Boat trails, geofence alerts and playback
- Tests: unit tests for the movement functions, component tests for selection
