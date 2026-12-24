import { track, yaw, V, turn, clamp } from './world.js';
import { lounge, loungeEntry } from './lounge-layout.js';

// Metres from the lounge wall, increasing uphill. The last 39 cm meet
// the edge of the walkable deck inside the tunnel handrail.
export const join = 141,
  heading = yaw(join),
  run = 0.335,
  rise = 0.16,
  count = 20,
  bottom = 2.1,
  top = bottom + count * run,
  height = count * rise,
  offset = top + 3.5 + 2.7,
  end = offset - 2.31,
  half = 1.55,
  safe = 1.12,
  doorZ = loungeEntry.z;
export const origin = track(join, -offset, -height);
export const axis = V(Math.cos(heading), 0, Math.sin(heading));
export const across = V(-axis.z, 0, axis.x);
export const along = (p) => (p.x - origin.x) * axis.x + (p.z - origin.z) * axis.z;
export const cross = (p) => (p.x - origin.x) * across.x + (p.z - origin.z) * across.z;
export function point(d, z = 0, h = 0) {
  const p = origin.clone().addScaledVector(axis, d).addScaledVector(across, z);
  p.y += h;
  return p;
}
export function tunnelCoords(p) {
  let s = join;
  for (let k = 0; k < 3; k++) {
    const delta = p.clone().sub(track(s)),
      a = yaw(s);
    const x = delta.x * Math.cos(a) + delta.z * Math.sin(a);
    if (k === 2) return { s, x };
    s += (delta.x * Math.sin(a) - delta.z * Math.cos(a)) / (1 - x * turn(s));
  }
}
export const distanceFromDoor = (p) => -lounge.halfWidth - p.x;
export function eyeRise(d) {
  const n = clamp((d - bottom) / run, 0, count),
    f = n - Math.floor(n);
  return rise * (n - 0.035 * Math.sin(f * 2 * Math.PI));
}
export const aperture = 1.32;
export function passable(d, z, open) {
  if (d < -0.43) return true;
  if (Math.abs(z) > safe) return false;
  return Math.abs(d - 0.1) > 0.32 || Math.abs(z) + 0.19 < open * (aperture + 0.04);
}
export function slideDoor(d, z, open, dt) {
  const near = Math.abs(d - 0.1) < (open > 0 ? 3.65 : 3.15) && Math.abs(z) < (open > 0 ? 2.75 : 2.15);
  return clamp(open + dt * (near ? 2.25 : -1.45));
}

// The passage follows a straight tangent frame across a curved tunnel.
export const openingGLSL = `
 vec2 delta=pos.xz-vec2(${origin.x},${origin.z});
 vec2 direction=vec2(${axis.x},${axis.z});
 if(abs(dot(delta,vec2(-direction.y,direction.x)))<${half} &&
    abs(dot(delta,direction)-${offset - 2.7})<.85 && pos.y<2.68) discard;
`;
