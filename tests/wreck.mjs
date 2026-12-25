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
const span = bounds.getSize(V()).x / (2 * lounge.halfWidth);
assert(Math.abs(span - 0.4) < 0.01);
assert(Math.abs(bounds.getCenter(V()).x) < 0.25);
assert(bounds.max.z < lounge.glass && bounds.min.y < -0.32 && bounds.max.y > 9);
assert.equal(tunnel.getObjectByName(wreck.name), undefined);
for (const attribute of Object.values(wreck.geometry.attributes)) {
  assert(attribute.array.every(Number.isFinite));
}
const plume = scene.getObjectByName('Air escaping from wreck');
assert(plume.isPoints && plume.geometry.attributes.position.count > 0);
assert.equal(plume.material.uniforms.time, shared.time);
assert.equal(wreck.material.uniforms.time, shared.time);

const worldPoint = (x, y, z) => V(x, y, z).applyMatrix4(wreckPose);
const forward = V(0, 0, -1).transformDirection(wreckPose);
const ray = new Raycaster(worldPoint(0.56, 1.35, 4), forward, 0, 8);
assert.equal(ray.intersectObject(wreck).length, 0, 'Blocked opening');
for (const x of [-3, 4]) {
  ray.set(worldPoint(x, 1.35, 4), forward);
  assert(ray.intersectObject(wreck).length >= 2, 'Missing hull sides');
}

// Both the breach and mainmast must stay in view in portrait and landscape.
for (const aspect of [390 / 844, 16 / 9, 21 / 9]) {
  const lens = loungeLens(aspect);
  const camera = new PerspectiveCamera(lens.fov, aspect, 0.045, 175);
  for (const eye of [loungeEntry, { x: 0, ...seatedEye }]) {
    camera.position.copy(eye);
    camera.rotation.x = lens.pitch;
    camera.updateMatrixWorld();
    for (const target of [worldPoint(0.56, 1.35, 2), worldPoint(-3.11, 11.48, 0)]) {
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
for (let frame = 0; frame <= 88; frame++) {
  fish.update(frame * 0.25);
  for (let i = 0; i < paths.length; i++) {
    school.getMatrixAt(i, matrix);
    const path = paths[i],
      p = V().setFromMatrixPosition(matrix);
    const local = p.clone().applyMatrix4(inverse);
    if (local.z > 2.55) path.front = true;
    if (Math.abs(local.z) < 0.25) path.inside = true;
    if (local.z < -2.55) path.back = true;
    if (path.prev && Math.abs(Math.abs(local.z) - 2) < 0.56) {
      ray.set(path.prev, p.clone().sub(path.prev).normalize());
      ray.far = path.prev.distanceTo(p);
      assert.equal(ray.intersectObject(wreck).length, 0, 'Fish route hit the ship');
    }
    path.prev = p;
  }
}
assert(paths.every(({ front, inside, back }) => front && inside && back));
console.log('Centered wreck, visible masts, open hull and', paths.length, 'complete swim paths passed');
