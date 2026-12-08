export type BoatStatus = "patrolling" | "returning" | "idle" | "low-battery";

export interface Boat {
  id: string;
  name: string;
  lat: number;
  lng: number;
  speedKnots: number;
  headingDeg: number;
  batteryPct: number;
  status: BoatStatus;
  lastUpdated: number;
}

// Anything that can deliver boat positions
export interface TelemetrySource {
  start(onUpdate: (boats: Boat[]) => void): void;
  stop(): void;
}
