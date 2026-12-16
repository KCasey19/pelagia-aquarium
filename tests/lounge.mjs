import {
  lounge,
  loungeEntry,
  seatedEye,
  loungeLens,
  floorFree,
  throughGlass,
  maxTurn,
} from '../src/lounge-layout.js';
import { Box3, PerspectiveCamera, Raycaster, Vector3 } from 'three';
import { strict as assert } from 'assert';
import { interior } from '../src/interior.js';
import { Scene } from 'three';
const room = new Scene();
const { sofa } = interior(room);
room.updateMatrixWorld(true);
for (const {
  children: [mesh],
} of room.children) {
  const geo = mesh.geometry,
    kind = geo.getAttribute('kind'),
    pos = geo.getAttribute('position');
  for (let i = 0; i < kind.count; i++) {
    if (kind.getX(i) === 10)
      assert(pos.getZ(i) > lounge.rear - 0.19, 'Stray light on a surface other than rear wall');
  }
}
assert.equal(sofa.parent.position.z, lounge.sofa);
assert(!floorFree(0, lounge.sofa));
assert(floorFree(0, 0));
assert(floorFree(0, lounge.sofa - 1.17));
assert.equal(loungeEntry.x, 0);
assert.equal(loungeEntry.z, (lounge.rear + lounge.glass) / 2);
assert(loungeEntry.y > seatedEye.y && floorFree(loungeEntry.x, loungeEntry.z));
assert(throughGlass(loungeEntry, new Vector3(0, 0, -1)));
const camera = new PerspectiveCamera(60, 1, 0.045, 175);
camera.position.set(0, seatedEye.y, seatedEye.z);
// Both side walls must be solid all the way from the front glass to the rear.
const ray = new Raycaster();
for (const sign of [-1, 1]) {
  for (let j = 0; j <= 15; j++) {
    const z = lounge.glass + 0.1 + ((lounge.rear - lounge.glass - 0.2) * j) / 15;
    ray.set(new Vector3(0, 4, z), new Vector3(sign, 0, 0));
    const [wall] = ray.intersectObject(room);
    assert(wall && Math.abs(wall.distance - lounge.halfWidth) < 1e-4);
    assert(!throughGlass(ray.ray.origin, ray.ray.direction));
  }
}
let frames = 0;
for (const a of [
  0.3,
  0.39,
  9 / 21,
  9 / 20,
  390 / 844,
  9 / 16,
  3 / 4,
  1,
  5 / 4,
  4 / 3,
  1.55,
  1.6,
  16 / 9,
  19.5 / 9,
  21 / 9,
  32 / 9,
  4,
  5,
  6,
]) {
  const lens = loungeLens(a);
  const standingFov = Math.min(83, Math.max(48, 56 - (a - 1.6) * 15 + 12 * Math.max(0, 1 - a)));
  assert.equal(lens.fov, standingFov);
  assert(Math.abs((lens.up * 180) / Math.PI - 63) < 1e-8);
  camera.fov = lens.fov;
  camera.aspect = a;
  camera.updateProjectionMatrix();
  assert(lens.pitch >= lens.down && lens.pitch <= lens.up);
  for (let i = 0; i <= 24; i++) {
    const pitch = lens.down + (i / 24) * (lens.up - lens.down);
    for (let j = -8; j <= 8; j++) {
      camera.rotation.set(pitch, (-j / 8) * maxTurn, 0, 'YXZ');
      camera.updateMatrixWorld();
      frames++;
      // Only rays that reach the single front opening can select fish.
      for (let ix = -8; ix <= 8; ix++)
        for (const y of [-1, 0, 1]) {
          const d = new Vector3(ix / 8, y, 0.5).unproject(camera).sub(camera.position);
          const front = d.z < 0 ? (lounge.glass - seatedEye.z) / d.z : Infinity;
          const back = d.z > 0 ? (lounge.rear - seatedEye.z) / d.z : Infinity;
          const side = lounge.halfWidth / Math.abs(d.x);
          const k = Math.min(front, back, side);
          assert(k > 0 && Number.isFinite(k));
          const hitHeight = seatedEye.y + k * d.y;
          const glass = throughGlass(camera.position, d);
          assert.equal(glass, k === front && hitHeight >= 0 && hitHeight <= lounge.height);
          // With the larger tilt the ceiling may enter the periphery, but
          // the centre stays on the tank for every forward tilt.
          if (j === 0 && ix === 0 && y === 0) assert(glass, 'Lost the tank while looking up');
          if (j === 0 && a <= 2.35 && y >= 0 && pitch <= lens.pitch)
            assert(glass, 'Wall visible in the resting view');
        }
    }
  }
  camera.rotation.set(lens.pitch, 0, 0, 'YXZ');
  camera.updateMatrixWorld();
  const base = new Vector3(0, 0, lounge.glass).project(camera);
  assert(base.y < -0.29 && base.y > -0.65);
  for (const origin of [loungeEntry, camera.position]) {
    for (const angle of [lens.pitch, lens.up]) {
      const forward = new Vector3(0, Math.sin(angle), -Math.cos(angle));
      assert(throughGlass(origin, forward));
    }
  }
}
const passage = lounge.rear - 0.14 - new Box3().setFromObject(sofa).max.z;
assert(passage >= 0.97 && passage <= 1.04);
for (let i = -40; i <= 40; i++) assert(floorFree(i / 10, lounge.rear - 0.64));
assert(Math.abs((maxTurn * 360) / Math.PI - 120) < 1e-8);
console.log('Frames', frames, 'rear passage', passage, 'upward limit', (loungeLens(1).up * 180) / Math.PI);
assert(!throughGlass(camera.position, new Vector3(0, 0, 1)));
