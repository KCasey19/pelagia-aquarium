// Metres. At the back, allow 61 cm for the sofa back, a 1 m passage and
// 14 cm for the skirting. Only the front wall is glass.
const rear = 11.2;
export const lounge = Object.freeze({
  halfWidth: 22,
  height: 78,
  glass: -5.5,
  rear,
  sofa: rear - 1.75,
  planterX: 19.65,
  planterZ: 9.87,
});
export const seatedEye = { y: 1.15, z: lounge.sofa - 0.484 };
export const loungeEntry = { x: 0, y: 1.64, z: (lounge.glass + lounge.rear) / 2 };
const dip = Math.atan2(seatedEye.y, seatedEye.z - lounge.glass);
const radians = Math.PI / 180;
export const maxTurn = 60 * radians;
// 70% of the arc from the horizon to straight overhead.
export const maxUp = (0.7 * Math.PI) / 2;

// Use the original standing projection throughout the lounge, including both
// seat transitions. Frame the reef initially, independently of the tilt limit.
export function loungeLens(aspect) {
  const fov = Math.max(48, Math.min(83, 56 - (aspect - 1.6) * 15 + Math.max(0, 1 - aspect) * 12));
  const half = (fov * radians) / 2;
  const height = Math.tan(half);
  // Keep the default view aimed at the reef even on tall phone screens.
  const framingLimit = 52.6 * radians - half;
  return {
    fov,
    pitch: Math.min(Math.atan(0.54 * height) - dip, framingLimit),
    down: Math.atan(0.27 * height) - dip,
    up: maxUp,
  };
}

export function throughGlass(origin, direction) {
  if (direction.z >= 0) return false;
  const t = (lounge.glass - origin.z) / direction.z;
  const x = origin.x + t * direction.x;
  const y = origin.y + t * direction.y;
  return t >= 0 && Math.abs(x) < lounge.halfWidth && y >= 0 && y <= lounge.height;
}

export function floorFree(x, z) {
  if (Math.abs(x) > lounge.halfWidth - 0.43 || z > lounge.rear - 0.45 || z < lounge.glass + 0.45)
    return false;
  if (Math.abs(x) < 2.31 && Math.abs(z - lounge.sofa) < 0.865) return false;
  if (Math.hypot(Math.abs(x) - 2.55, z - lounge.sofa - 0.04) < 0.694) return false;
  return Math.hypot(Math.abs(x) - lounge.planterX, z - lounge.planterZ) >= 0.946;
}
