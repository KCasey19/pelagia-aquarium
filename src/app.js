import * as T from 'three';
import { track, yaw, turn, V, mod, shared, makeOcean, textures, clamp } from './world.js';
import {
  lounge,
  loungeEntry,
  seatedEye,
  loungeLens,
  floorFree,
  maxTurn,
  throughGlass,
} from './lounge-layout.js';
import { createGallery } from './gallery.js';
import { makeTunnel } from './tunnel.js';
import { makeReef } from './reef.js';
import { wildlife } from './life.js';
import { controls } from './interface.js';
import { languages, setLanguage, t as messages } from './languages.js';
const canvas = document.querySelector('canvas');
const scene = new T.Scene(),
  camera = new T.PerspectiveCamera(68, 1, 0.045, 175);
const reducedMotion = matchMedia('(prefers-reduced-motion: reduce)').matches;
const ray = new T.Raycaster();
ray.far = 65;
camera.rotation.order = 'YXZ';
let terrain, animals, renderer, ui, tunnel, gallery;
let inLounge = false,
  seated = false,
  slide = null;
const roomPos = V();
let roomLens = loungeLens(1);
const activeScene = () => (inLounge ? gallery.scene : scene);
let s = 0,
  x = 0,
  look = 0,
  pitch = 0.168,
  t = 0,
  step = 0,
  forward = 0,
  side = 0,
  quality = 1;
function startS() {
  return innerWidth / innerHeight < 0.78 ? -1.95 : 0;
}
function moveTo(zone) {
  if (zone !== null) {
    inLounge = zone === 3;
    slide = null;
    seated = false;
    if (inLounge) {
      gallery ??= createGallery(animals, terrain);
      roomPos.copy(loungeEntry);
    } else {
      s = mod(zone * 48 + startS());
      x = 0;
    }
    step = 0;
    t = 0;
    shared.gallery.value = inLounge ? 1 : 0;
  }
  forward = side = look = 0;
  fieldOfView();
  pitch = inLounge ? roomLens.pitch : 0.168;
}
function toggleSeat() {
  if (!inLounge || slide) return seated;
  forward = side = 0;
  seated = !seated;
  const angle = Math.atan2(Math.sin(look), Math.cos(look));
  const facingTank = Math.abs(angle) <= maxTurn;
  slide = {
    from: roomPos.clone(),
    to: seated ? V(0, seatedEye.y, seatedEye.z) : V(0, loungeEntry.y, lounge.sofa - 1.17),
    angle,
    keepView: facingTank,
    pitch,
    age: 0,
    duration: reducedMotion ? 0 : seated ? 0.84 + 0.36 * Math.abs(Math.sin(look * 0.5)) : 0.59,
  };
  return seated;
}
function fieldOfView() {
  const a = camera.aspect;
  roomLens = loungeLens(a);
  camera.fov = inLounge ? roomLens.fov : clamp(71 - (a - 1.6) * 12 + Math.max(0, 0.95 - a) * 26, 68, 99);
  camera.updateProjectionMatrix();
}
function resize() {
  camera.aspect = innerWidth / innerHeight;
  fieldOfView();
  if (seated && !slide) pitch = clamp(pitch, roomLens.down, roomLens.up);
  renderer.setPixelRatio(
    Math.min(devicePixelRatio, 1.65, Math.sqrt(2210000 / (innerWidth * innerHeight))) * quality,
  );
  renderer.setSize(innerWidth, innerHeight, false);
}
function pick(x, y) {
  ray.setFromCamera({ x: (x / innerWidth) * 2 - 1, y: 1 - (y / innerHeight) * 2 }, camera);
  if (inLounge && !seated && !slide && ray.intersectObject(gallery.room.sofa, false).length) return 'sofa';
  const hits = ray.intersectObjects(
    (inLounge ? gallery.fish : animals).all.filter((o) => o.visible),
    false,
  );
  if (!hits.length) return -1;
  if (inLounge && !throughGlass(ray.ray.origin, ray.ray.direction)) return -1;
  return hits[0].object.userData.species;
}
function loungeFrame(dt, u, v, bob) {
  if (slide) {
    const k = slide.duration ? clamp((slide.age += dt) / slide.duration) : 1;
    const smooth = (n) => n * n * (3 - 2 * n),
      f = smooth(k);
    roomPos.lerpVectors(slide.from, slide.to, f);
    // Approach at standing height before settling into the cushions.
    roomPos.y = T.MathUtils.lerp(
      slide.from.y,
      slide.to.y,
      smooth(clamp(seated ? (k - 0.39) / 0.61 : k / 0.64)),
    );
    look = slide.keepView ? slide.angle : slide.angle * (1 - f);
    const endPitch = slide.keepView ? clamp(slide.pitch, roomLens.down, roomLens.up) : roomLens.pitch;
    pitch = T.MathUtils.lerp(slide.pitch, endPitch, f);
    if (k === 1) slide = null;
  } else if (!seated) {
    const parts = Math.max(1, Math.ceil((dt * Math.hypot(u, v)) / 0.09));
    for (let i = 0; i < parts; i++) {
      let x = roomPos.x + (v * dt) / parts,
        z = roomPos.z - (u * dt) / parts;
      if (floorFree(x, roomPos.z)) roomPos.x = x;
      if (floorFree(roomPos.x, z)) roomPos.z = z;
    }
  }
  if (seated && !slide) {
    pitch = clamp(pitch, roomLens.down, roomLens.up);
    look = clamp(look, -maxTurn, maxTurn);
  }
  if (seated || slide) {
    forward = side = 0;
    bob = 0;
  }
  camera.position.copy(roomPos);
  camera.position.y += bob;
  camera.rotation.set(pitch, -look, 0);
  camera.updateMatrixWorld();
  gallery.fish.update(t);
}
function update(dt) {
  const control = ui.state;
  if (!control.paused) t += dt;
  shared.time.value = t;
  const turnInput = (control.turn || 0) + (seated ? control.right : 0);
  look += control.angle + clamp(turnInput, -1, 1) * dt * (seated ? 0.94 : 1.32);
  const tiltInput = control.up + (seated ? control.forward * dt * 0.7 : 0);
  pitch = clamp(pitch + tiltInput, -1.31, inLounge ? roomLens.up : 1.545);
  control.up = control.angle = 0;
  const blend = 1 - Math.exp(-19 * dt),
    speed = (control.boost ? 4.55 : 2.58) / Math.max(1, Math.hypot(control.forward, control.right));
  forward += (control.forward * speed - forward) * blend;
  side += (control.right * speed - side) * blend;
  // Camera-relative travel along the curved centreline and across the deck.
  let u = forward * Math.cos(look) - side * Math.sin(look);
  let v = side * Math.cos(look) + forward * Math.sin(look);

  let pace = Math.hypot(forward, side);
  step += dt * pace * 4.1;
  let y = 1.6 + (reducedMotion ? 0 : 0.018 * clamp(pace * 0.5) * Math.sin(step));
  ui.processTaps(dt);
  if (inLounge) {
    shared.deep.value = 0.08;
    shared.kelp.value = 0;
    loungeFrame(dt, u, v, y - 1.6);
    return;
  }
  s = mod(s + (dt * u) / (1 - x * turn(s)));
  x = clamp(x + dt * v, -2.31, 2.31);
  ui.updateZone(s);
  shared.deep.value = (1 + Math.cos(((s - 48) * Math.PI) / 72)) ** 5 / 32;
  shared.kelp.value = (1 + Math.cos(((s - 96) * Math.PI) / 72)) ** 5 / 32;
  animals.update(t, s);
  camera.position.copy(track(s, x, y));
  camera.rotation.set(pitch, -(yaw(s) + look), 0);
  tunnel(s);
  terrain.cull(s, camera);
}
let last = 0,
  est = 0,
  frames = 0;
document.addEventListener('visibilitychange', () => {
  last = 0;
});
function frame(now) {
  const raw = last ? (now - last) / 1000 : 0;
  last = now;
  if (!document.hidden && !ui.state.open) {
    update(Math.min(0.17, raw));
    renderer.render(activeScene(), camera);
    ui.hover(now);
    // Adapt resolution in small steps on slower mobile GPUs.
    if (raw > 0 && frames++ > 5) {
      est += raw;
      if (frames > 25) {
        const avg = est / 20;
        if (avg > 0.043 && quality > 0.65) {
          quality = Math.max(0.65, quality - (avg > 0.095 ? 0.35 : 0.12));
          resize();
        }
        if (avg < 0.019 && quality < 1) {
          quality = Math.min(1, quality + 0.06);
          resize();
        }
        est = frames = 0;
      }
    }
  }
  requestAnimationFrame(frame);
}
async function setup() {
  setLanguage();
  renderer = new T.WebGLRenderer({
    canvas,
    antialias: true,
    alpha: false,
    powerPreference: 'high-performance',
  });
  resize();
  addEventListener('resize', resize);
  await textures();
  makeOcean(scene);
  tunnel = makeTunnel(scene);
  terrain = makeReef(scene);
  animals = wildlife(scene);
  ui = controls(canvas, moveTo, pick, toggleSeat);
  moveTo(0);
  update(0);
  renderer.render(activeScene(), camera);
  document.body.classList.add('ready');
  requestAnimationFrame(frame);
}
setup().catch((error) => {
  console.error(error);
  document.querySelector('.load').style.display = 'none';
  document.querySelector('main').inert = true;
  // Keep the instructions readable even if WebGL cannot start the controls.
  const picker = document.createElement('select');
  for (const [code, entry] of languages) {
    const option = new Option(entry.name, code);
    option.lang = code;
    picker.add(option);
  }
  picker.value = document.documentElement.lang;
  function showError() {
    document.querySelector('#loading small').textContent = messages.error;
    picker.setAttribute('aria-label', messages.language);
  }
  picker.onchange = () => {
    setLanguage(picker.value);
    showError();
  };
  showError();
  document.querySelector('#loading').append(picker);
});
