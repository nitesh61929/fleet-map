import type { BoatStatus } from "./types";

export const STATUS_LABELS: Record<BoatStatus, string> = {
  patrolling: "Patrolling",
  returning: "Returning",
  idle: "Idle",
  "low-battery": "Low battery",
};

export const STATUSES = Object.keys(STATUS_LABELS) as BoatStatus[];
