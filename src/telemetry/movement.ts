export interface Position {
  lat: number;
  lng: number;
}

export const HARBOR_BOUNDS = {
  minLat: 33.7,
  maxLat: 33.78,
  minLng: -118.3,
  maxLng: -118.15,
};

export const BASE: Position = { lat: 33.725, lng: -118.245 };

const KMH_PER_KNOT = 1.852;
const KM_PER_DEGREE = 111;

const toRadians = (deg: number) => (deg * Math.PI) / 180;

// Longitude degrees get narrower away from the equator
const kmPerLngDegree = (lat: number) =>
  KM_PER_DEGREE * Math.cos(toRadians(lat));

export const movePosition = (
  from: Position,
  speedKnots: number,
  headingDeg: number,
  seconds: number,
): Position => {
  const km = speedKnots * KMH_PER_KNOT * (seconds / 3600);
  const northKm = km * Math.cos(toRadians(headingDeg));
  const eastKm = km * Math.sin(toRadians(headingDeg));

  return {
    lat: from.lat + northKm / KM_PER_DEGREE,
    lng: from.lng + eastKm / kmPerLngDegree(from.lat),
  };
};

export const distanceKm = (a: Position, b: Position): number => {
  const northKm = (b.lat - a.lat) * KM_PER_DEGREE;
  const eastKm = (b.lng - a.lng) * kmPerLngDegree(a.lat);
  return Math.hypot(northKm, eastKm);
};

export const headingTo = (from: Position, to: Position): number => {
  const northKm = (to.lat - from.lat) * KM_PER_DEGREE;
  const eastKm = (to.lng - from.lng) * kmPerLngDegree(from.lat);
  const deg = (Math.atan2(eastKm, northKm) * 180) / Math.PI;
  return (deg + 360) % 360;
};

export const isInsideHarbor = ({ lat, lng }: Position): boolean => {
  const { minLat, maxLat, minLng, maxLng } = HARBOR_BOUNDS;
  return lat >= minLat && lat <= maxLat && lng >= minLng && lng <= maxLng;
};
