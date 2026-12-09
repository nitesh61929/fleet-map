import {
  BASE,
  distanceKm,
  headingTo,
  isInsideHarbor,
  movePosition,
} from "./movement";
import type { Boat, BoatStatus, TelemetrySource } from "./types";

const TICK_MS = 1000;
const CRUISE_KNOTS = 20;
const DRAIN_PER_SEC = 0.02;
const CHARGE_PER_SEC = 0.2;

// [lat, lng, heading, battery]
const STARTS: [number, number, number, number][] = [
  [33.715, -118.235, 90, 95],
  [33.72, -118.21, 180, 80],
  [33.71, -118.19, 270, 65],
  [33.73, -118.18, 200, 50],
  [33.718, -118.255, 45, 36],
  [33.708, -118.22, 0, 28],
  [33.722, -118.17, 300, 22],
  [33.712, -118.27, 120, 90],
];

const statusFor = (battery: number): BoatStatus => {
  if (battery < 20) return "low-battery";
  if (battery < 35) return "returning";
  return "patrolling";
};

const createBoats = (): Boat[] =>
  STARTS.map(([lat, lng, headingDeg, batteryPct], index) => {
    const num = String(index + 1).padStart(2, "0");
    return {
      id: `TYPHOON-${num}`,
      name: `Typhoon ${num}`,
      lat,
      lng,
      headingDeg,
      batteryPct,
      speedKnots: CRUISE_KNOTS,
      status: statusFor(batteryPct),
      lastUpdated: Date.now(),
    };
  });

// Returns a new boat, never edits the old one
const updateBoat = (boat: Boat, seconds: number): Boat => {
  const lastUpdated = Date.now();

  if (boat.status === "idle") {
    const batteryPct = Math.min(
      100,
      boat.batteryPct + CHARGE_PER_SEC * seconds,
    );
    const charged = batteryPct === 100;
    return {
      ...boat,
      batteryPct,
      lastUpdated,
      status: charged ? "patrolling" : "idle",
      speedKnots: charged ? CRUISE_KNOTS : 0,
    };
  }

  const batteryPct = Math.max(0, boat.batteryPct - DRAIN_PER_SEC * seconds);
  const status = statusFor(batteryPct);

  const turn =
    status === "patrolling"
      ? boat.headingDeg + (Math.random() - 0.5) * 10
      : headingTo(boat, BASE);
  const headingDeg = (turn + 360) % 360;

  const next = movePosition(boat, boat.speedKnots, headingDeg, seconds);
  const stepKm = distanceKm(boat, next);

  if (status !== "patrolling" && distanceKm(boat, BASE) <= stepKm + 0.1) {
    return {
      ...boat,
      ...BASE,
      batteryPct,
      lastUpdated,
      status: "idle",
      speedKnots: 0,
    };
  }

  if (!isInsideHarbor(next)) {
    const reversed = (headingDeg + 180) % 360;
    return { ...boat, headingDeg: reversed, batteryPct, status, lastUpdated };
  }

  return { ...boat, ...next, headingDeg, batteryPct, status, lastUpdated };
};

export interface SimulatedSource extends TelemetrySource {
  setTimeScale(scale: number): void;
}

export const createSimulatedSource = (): SimulatedSource => {
  let boats = createBoats();
  let timeScale = 1;
  let timer: number | undefined;

  const stop = () => window.clearInterval(timer);

  return {
    start(onUpdate) {
      stop(); // never run two timers
      onUpdate(boats);
      timer = window.setInterval(() => {
        const seconds = (TICK_MS / 1000) * timeScale;
        boats = boats.map((boat) => updateBoat(boat, seconds));
        onUpdate(boats);
      }, TICK_MS);
    },
    stop,
    setTimeScale(scale) {
      timeScale = scale;
    },
  };
};

// for websocket
// export const createWebSocketSource = (url: string): TelemetrySource => {
//   let socket: WebSocket | undefined;

//   return {
//     start(onUpdate) {
//       socket = new WebSocket(url);
//       socket.onmessage = (event) => onUpdate(JSON.parse(event.data));
//     },
//     stop() {
//       socket?.close();
//     },
//   };
// };
