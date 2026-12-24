import assert from 'node:assert/strict';
import { Scene, Raycaster, Vector3 } from 'three';
import { track } from '../src/world.js';
import { interior } from '../src/interior.js';
import { passage } from '../src/passage.js';
import { lounge } from '../src/lounge-layout.js';
import {
  point,
  doorZ,
  bottom,
  height,
  rise,
  run,
  count,
  top,
  end,
  safe,
  slideDoor,
  passable,
  tunnelCoords,
  eyeRise,
} from '../src/passage-layout.js';

// Signs are drawn on browser canvases and have no collision geometry.
globalThis.document = { createElement: () => ({}) };
const hall = new Scene(),
  room = new Scene();
interior(room);
const bridge = passage(hall, room);
const ray = new Raycaster(new Vector3(-lounge.halfWidth + 2, 1.6, doorZ), new Vector3(-1, 0, 0), 0, 3);
let open = 0;
for (const side of [1, -1]) {
  bridge.update(open, true);
  room.updateMatrixWorld(true);
  assert.equal(ray.intersectObject(room)[0].object.name, 'Automatic sliding door');
  assert(!passable(0.1, 0, open));
  for (let i = 0; i < 30; i++) open = slideDoor(side * 2, 0, open, 1 / 60);
  assert.equal(open, 1);
  bridge.update(open, true);
  room.updateMatrixWorld(true);
  assert.equal(ray.intersectObject(room).filter((hit) => hit.object.visible).length, 0);
  assert(passable(0.1, safe, open));
  assert(!passable(0.1, safe + 0.01, open));
  for (let i = 0; i < 60; i++) open = slideDoor(side * 5, 0, open, 1 / 60);
  assert.equal(open, 0);
}
assert.equal(count, 20);
assert.equal(eyeRise(bottom), 0);
assert.equal(eyeRise(top), height);
hall.updateMatrixWorld(true);
for (let i = 0; i < count; i++) {
  const d = bottom + (i + 0.5) * run;
  ray.set(point(d, 0, height + 1), new Vector3(0, -1, 0));
  ray.far = 8;
  const hit = ray.intersectObject(hall.getObjectByName('Twenty steps'))[0];
  assert(Math.abs(hit.point.y + height - (i + 1) * rise) < 0.001);
}
for (const lateral of [-safe, 0, safe]) {
  const exit = point(end, lateral, height);
  const { s, x } = tunnelCoords(exit);
  assert(track(s, x).distanceTo(exit) < 0.0001);
}
console.log('Automatic door, wall clearance, 20 treads and tunnel alignment passed');
