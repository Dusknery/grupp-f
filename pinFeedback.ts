import type { Position } from "./api";

const SAME_POINT_EPSILON = 0.00001; // ~1 meter

export function formatCoordinates(position: Position): string {
  return `${position.latitude.toFixed(5)}, ${position.longitude.toFixed(5)}`;
}

export function hasMovedFromOriginalGps(
  current: Position | null,
  originalGps: Position | null,
): boolean {
  if (!current || !originalGps) {
    return false;
  }
  return (
    Math.abs(current.latitude - originalGps.latitude) > SAME_POINT_EPSILON ||
    Math.abs(current.longitude - originalGps.longitude) > SAME_POINT_EPSILON
  );
}
