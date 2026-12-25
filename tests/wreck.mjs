import { strict as assert } from 'node:assert';
import { Box3, Matrix4, PerspectiveCamera, Raycaster, Scene } from 'three';
import { V, shared } from '../src/world.js';
import { wildlife } from '../src/life.js';
import { makeReef } from '../src/reef.js';
import { createGallery } from '../src/gallery.js';
import { lounge, loungeEntry, loungeLens, seatedEye } from '../src/lounge-layout.js';
import { wreckPose } from '../src/shipwreck.js';

const tunnel = new Scene();
const terrain = makeReef(tunnel);
const { scene, wreck, fish } = createGallery(wildlife(tunnel), terrain);
scene.updateMatrixWorld(true);
const bounds = new Box3().setFromObject(wreck);
const worldPoint = (x, y, z) => V(x, y, z).applyMatrix4(wreckPose);
const bow = worldPoint(6.8, 3.55, 0);
const keel = V(1, 0, 0).transformDirection(wreckPose);
const mast = V(0, 1, 0).transformDirection(wreckPose);
assert(
  Math.abs(keel.x) < 1e-6 && keel.z > 0.99 && keel.y < 0,
  'Bow must face the sofa and dip toward the sand',
);
assert(Math.abs(bow.x) < 0.5 && mast.x < -0.08 && mast.x > -0.24, 'Centered bow with a slight list to port');
assert(bounds.max.z < lounge.glass - 9 && bounds.min.z < -39 && bounds.max.y > 17);

// Check the footprint against the actual rock faces and sand, independent
// of the camera framing. The ledge touches the port side, just below the rail.
const rock = scene.getObjectByName('Lounge rocks');
const cliff = scene.getObjectByName('Reef escarpment');
const sand = scene.getObjectByName('Lounge sand');
const walls = [-1, 1].map(
  (side) => new Raycaster(V(0, 7, -30), V(side, 0, 0)).intersectObject(cliff)[0].distance,
);
const span = bounds.getSize(V()).x / (walls[0] + walls[1]);
assert(span > 0.89 && span < 1.1, 'Yards must span the cleft between the two pinnacles');
const port = new Raycaster(V(0, 2.8, -25), V(-1, 0, 0));
const clearance = port.intersectObject(rock)[0].distance - port.intersectObject(wreck)[0].distance;
assert(Math.abs(clearance) < 0.5, 'Hull lost contact with the left ledge');
// Sample the raked stem first, then the sand directly above that point.
const stem = new Raycaster(V(0.35, 0.35, -17), V(0, 0, -1), 0, 6).intersectObject(wreck)[0].point;
const bank = new Raycaster(V(stem.x, 4, stem.z), V(0, -1, 0)).intersectObject(sand)[0].point;
assert(bank.y > stem.y && bank.y < bow.y, 'Bow must be partly buried in the sandbank');
assert.equal(tunnel.getObjectByName(wreck.name), undefined);
for (const attribute of Object.values(wreck.geometry.attributes)) {
  assert(attribute.array.every(Number.isFinite));
}
const plume = scene.getObjectByName('Air escaping from wreck');
assert(plume.isPoints && plume.geometry.attributes.position.count > 0);
assert.equal(plume.material.uniforms.time, shared.time);
assert.equal(wreck.material.uniforms.time, shared.time);

const forward = V(0, 0, -1).transformDirection(wreckPose);
const ray = new Raycaster(worldPoint(0.56, 1.35, 4), forward, 0, 12);
assert.equal(ray.intersectObject(wreck).length, 0, 'Blocked opening');
for (const x of [-3, 4]) {
  ray.set(worldPoint(x, 1.35, 4), forward);
  assert(ray.intersectObject(wreck).length >= 2, 'Missing hull sides');
}

// Both the bow and mainmast must stay in view in portrait and landscape.
for (const aspect of [390 / 844, 16 / 9, 21 / 9]) {
  const lens = loungeLens(aspect);
  const camera = new PerspectiveCamera(lens.fov, aspect, 0.045, 175);
  for (const eye of [loungeEntry, { x: 0, ...seatedEye }]) {
    camera.position.copy(eye);
    camera.rotation.x = lens.pitch;
    camera.updateMatrixWorld();
    for (const target of [bow.clone(), worldPoint(-2.89, 12.74, 0)]) {
      const p = target.project(camera);
      assert(Math.abs(p.x) < 1 && Math.abs(p.y) < 1 && Math.abs(p.z) < 1);
    }
  }
}

// Track a whole loop in ship coordinates, including the return leg through
// both sides of the hull. Check the segments against the actual planks.
const school = scene.getObjectByName('Wreck swimmers');
assert(fish.all.includes(school));
assert.equal(school.userData.species, 3);
const paths = Array.from({ length: school.count }, () => ({ front: false, inside: false, back: false }));
const inverse = wreckPose.clone().invert();
const matrix = new Matrix4();
for (let frame = 0; frame <= 112; frame++) {
  fish.update(frame * 0.25);
  for (let i = 0; i < paths.length; i++) {
    school.getMatrixAt(i, matrix);
    const path = paths[i],
      p = V().setFromMatrixPosition(matrix);
    const local = p.clone().applyMatrix4(inverse);
    if (local.z > 3.15) path.front = true;
    if (Math.abs(local.z) < 0.25) path.inside = true;
    if (local.z < -3.15) path.back = true;
    if (path.prev && Math.abs(local.z) > 2) {
      ray.set(path.prev, p.clone().sub(path.prev).normalize());
      ray.far = path.prev.distanceTo(p);
      assert.equal(ray.intersectObjects([wreck, rock]).length, 0, 'Fish route hit wood or stone');
    }
    path.prev = p;
  }
}
assert(paths.every(({ front, inside, back }) => front && inside && back));
console.log(
  'Bow toward sofa, cliff clearance, sandbank, visible masts, open hull and',
  paths.length,
  'complete swim paths passed',
);
