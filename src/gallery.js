import * as T from 'three';
import { generator, makeOcean } from './world.js';
import { galleryReef } from './reef.js';
import { interior } from './interior.js';
import { wreckPose, timberHeight } from './shipwreck.js';

// The front pane is at z = -5.5. School formations follow wide, shallow
// ellipses parallel to the glass, with a little independent drift.
function galleryAnimals(scene, { geometries, materials }) {
  const rng = generator(7193),
    pods = [],
    all = [],
    proxy = new T.Object3D();
  function pod(kind, size, count, x, y, z, w, depth, speed, phase, spread = 0, frame = null) {
    const mesh = new T.InstancedMesh(geometries[kind], materials[kind], count);
    mesh.userData.species = kind;
    scene.add(mesh);
    if (kind < 7) all.push(mesh);
    const members = Array.from({ length: count }, (_, i) => ({
      offset: spread * rng(-1, 1),
      level: spread * rng(-0.36, 0.36),
      lag: spread * rng(-0.29, 0.29),
      scale: i ? size * rng(0.72, 1.12) : size,
      wave: rng(0, 6.28),
    }));
    // Stagger the large tuna vertically so they have room to bank at each turn.
    if (kind === 8) {
      members.forEach((a, i) => {
        a.offset = (i - (count - 1) / 2) * 1.25;
        a.level = (i % 2 ? 0.52 : -0.52) + 0.19 * a.offset;
        a.lag = a.offset * -0.45;
      });
    }
    pods.push({ kind, mesh, members, x, y, z, w, depth, speed, phase, frame });
    return mesh;
  }
  pod(0, 7.8, 1, 0.35, 7.8, -10.8, 11.7, 1.33, 0.06, -0.96);
  pod(2, 4.45, 1, 1.35, 4.84, -10.34, 7.32, 1.69, -0.104, 1.15);
  pod(1, 3.62, 1, -1.7, 3.42, -9.84, 6.91, 1.45, -0.143, -0.72);
  pod(1, 3.74, 1, 0.9, 9.45, -13.7, 11.73, 0.76, -0.088, -1.58);
  pod(2, 4.5, 1, -4, 5.87, -10.53, 10.14, 0.91, 0.082, -0.53);
  pod(3, 0.49, 11, -1.95, 2.35, -7.57, 3.08, 0.86, 0.19, -1.63, 1.45);
  pod(4, 0.57, 5, 1.04, 1.95, -7.65, 3.39, 0.82, -0.235, 1.32, 0.98);
  pod(6, 0.54, 9, 1.44, 2.57, -9.55, 4.23, 1.04, 0.232, 1.17, 1.29);
  pod(5, 0.31, 18, -4.29, 2.71, -7.17, 2.43, 0.42, -0.263, -0.95, 1.35);
  pod(5, 0.3, 17, 3.7, 2.14, -7.27, 2.17, 0.46, 0.21, 0.94, 1.55);
  pod(7, 0.41, 65, -5, 4.48, -11.56, 6.74, 0.98, 0.129, -0.68, 2.36);
  pod(7, 0.42, 62, 6.5, 5.3, -12.37, 5.59, 1.18, -0.163, 1.5, 2.76);
  pod(3, 0.56, 9, 5.92, 3.89, -10.66, 2.35, 0.85, 0.188, 1.47, 1.23);
  pod(6, 0.48, 7, -4.73, 3.41, -9.18, 2.49, 0.83, -0.187, -0.91, 1.22);
  // The expanded viewing wall has open water above the original reef
  // and long swimming lanes beyond each end of the central exhibit.
  pod(2, 5.1, 1, -2, 10.6, -10.01, 12, 1.31, -0.075, 0.99);
  pod(7, 0.42, 38, -0.2, 7.38, -12.5, 9, 1.11, 0.115, 0.3, 2.29);
  pod(1, 4.75, 1, 1.3, 13.33, -12.42, 12, 1.86, 0.078, -0.62);
  pod(7, 0.52, 48, 0.8, 12.67, -10.53, 8.32, 0.92, 0.124, 0.68, 2.43);
  for (const side of [-1, 1]) {
    pod(2, 5.6, 1, 16.4 * side, 6.4, -12, 5.48, 2.16, 0.092 * side, side * 0.75);
    pod(1, 3.11, 1, 14.2 * side, 4.2, -8.6, 4.85, 1.36, -0.118 * side, side * 0.23);
    pod(3, 0.56, 9, 15.56 * side, 2.58, -7.72, 3.58, 0.78, 0.16 * side, -0.5, 1.73);
    pod(5, 0.32, 12, 19.16 * side, 2.87, -8.01, 3.09, 0.87, -0.193 * side, 0.56, 1.96);
    pod(6, 0.61, 8, 19.35 * side, 3.65, -9.21, 2.27, 0.84, 0.21 * side, -0.54, 1.37);
    pod(7, 0.45, 33, 15.47 * side, 8.41, -10.16, 7.51, 1.1, -0.12 * side, 0.67, 2.53);
  }
  // Pelagic animals above the main reef come into view as the visitor
  // looks higher. Leave open water between the different swimming depths.
  pod(2, 6.3, 1, 1, 19.8, -11.8, 14, 2.65, 0.077, -0.69);
  pod(7, 0.55, 44, 1.6, 18.45, -9.6, 11.6, 1.3, -0.109, 0.55, 3.2);
  pod(1, 5.1, 1, 1.85, 24.75, -10.4, 12.8, 1.9, -0.088, 0.5);
  pod(7, 0.64, 53, -2.3, 27.4, -11.4, 13.6, 1.63, 0.089, -0.39, 3.58);
  pod(2, 7.2, 1, -1.7, 34.5, -12.1, 16.2, 2.7, -0.068, 0.3);
  pod(7, 0.72, 39, 0, 36.7, -10.75, 14.3, 1.4, 0.104, 0.82, 3.74);
  pod(1, 5.35, 1, -3.25, 44.5, -12.25, 14.62, 2.42, 0.069, -0.61);
  pod(7, 0.83, 45, 0.2, 49.3, -10.35, 15.6, 1.42, -0.095, 0.24, 4.16);
  // Yellow tangs pass through the breach and turn on either side of the wreck.
  const swimmers = pod(3, 0.28, 8, 0.56, timberHeight(1.36), 0.03, 0.74, 3.83, 0.19, 0.46, 0.19, wreckPose);
  swimmers.name = 'Wreck swimmers';
  // Two shoals over the rock peaks, with slower rays and tuna in separate lanes.
  pod(7, 0.64, 40, -12.6, 13.9, -16.6, 4.7, 1.12, 0.155, -0.34, 2.65);
  pod(7, 0.62, 40, 12.2, 14.7, -15.95, 4.5, 1.06, -0.143, 0.62, 2.45);
  pod(2, 5.35, 1, -12, 15.55, -14.45, 6.1, 1.08, 0.111, 0.25);
  pod(2, 5.1, 1, 12.65, 16.8, -16.45, 6.2, 1.17, -0.105, -0.3);
  pod(8, 2.28, 4, -12.25, 16.5, -19.8, 7.55, 1.2, 0.18, -0.97, 2.18);
  pod(8, 2.4, 3, 11.75, 15.1, -19.65, 7.65, 1.15, -0.191, 0.56, 2.2);
  function update(t) {
    for (const { kind, mesh, members, x, y, z, w, depth, speed, phase, frame } of pods) {
      const big = kind <= 2 || kind === 8;
      // Give the higher schools space to arc over and under the rays.
      const lift = 0.21 + Math.max(0, y - 15) * (big ? 0.045 : 0.118);
      for (let i = 0; i < members.length; i++) {
        const a = members[i],
          theta = phase + speed * t + a.offset * 0.253 + (frame ? (Math.PI * 2 * i) / members.length : 0);
        const freq = big ? 0.24 : 0.86;
        const wave = t * freq + a.wave;
        const px = x + w * Math.sin(theta) + a.offset * 0.69,
          py = y + a.level + lift * Math.sin(2 * theta) + 0.136 * Math.cos(wave),
          pz = z + depth * Math.cos(theta) + a.lag;
        const vx = w * speed * Math.cos(theta),
          vz = -depth * speed * Math.sin(theta);
        const vy = 2 * lift * speed * Math.cos(2 * theta) - 0.136 * freq * Math.sin(wave);
        proxy.position.set(px, py, pz);
        proxy.rotation.set(
          0.057 * Math.sin(wave),
          Math.atan2(vz, -vx),
          -Math.atan2(vy, Math.hypot(vx, vz) + 0.18),
          'YZX',
        );
        proxy.scale.setScalar(a.scale);
        proxy.updateMatrix();
        if (frame) proxy.matrix.premultiply(frame);
        mesh.setMatrixAt(i, proxy.matrix);
      }
      mesh.instanceMatrix.needsUpdate = true;
      mesh.boundingSphere = null;
    }
  }
  return { all, update };
}
export function createGallery(animals, terrain) {
  const scene = new T.Scene();
  makeOcean(scene, true);
  const wreck = galleryReef(scene, terrain);
  const fish = galleryAnimals(scene, animals);
  const room = interior(scene);
  return { scene, fish, room, wreck };
}
