import { soundControl } from './audio.js';
import { clamp, mod } from './world.js';
export const species = [
  [
    'Whale shark',
    'Rhincodon typus',
    'Warm oceans worldwide',
    'Plankton and small fish',
    'Those pale spots form a unique pattern on each whale shark. Researchers can identify individuals by comparing the markings behind the gills.',
  ],
  [
    'Blacktip reef shark',
    'Carcharhinus melanopterus',
    'Indo-Pacific reefs',
    'Fish and crustaceans',
    'Look for the dark cap on the tall dorsal fin. Young blacktip reef sharks often spend their first months in very shallow water close to shore.',
  ],
  [
    'Reef manta ray',
    'Mobula alfredi',
    'Tropical Indo-Pacific',
    'Zooplankton',
    'The two fins beside the mouth unfurl during feeding. They guide water and tiny drifting animals into the manta’s mouth.',
  ],
  [
    'Yellow tang',
    'Zebrasoma flavescens',
    'Pacific coral reefs',
    'Algae',
    'A narrow snout helps this fish graze in crevices between corals. Its bright yellow color fades at night.',
  ],
  [
    'Moorish idol',
    'Zanclus cornutus',
    'Indo-Pacific and eastern Pacific',
    'Sponges and other reef life',
    'The long white streamer trailing over its back is part of the dorsal fin. Its slender snout reaches into cracks to pick food off the reef.',
  ],
  [
    'Lyretail anthias',
    'Pseudanthias squamipinnis',
    'Indo-Pacific reefs',
    'Zooplankton',
    'These orange fish gather above the reef where the current brings them food. A group’s largest female can become male when the dominant male disappears.',
  ],
  [
    'Blue tang',
    'Paracanthurus hepatus',
    'Indo-Pacific coral reefs',
    'Algae and plankton',
    'A bright yellow tail and dark markings help you spot this fish in a school. At night, blue tangs shelter in narrow gaps in the reef.',
  ],
];
const $ = (s) => document.querySelector(s);
export function controls(canvas, moveTo, pick, toggleSeat) {
  const dialog = $('#panel'),
    title = $('#panelTitle'),
    content = $('#content'),
    back = $('.back'),
    shortcut = $('#shortcut'),
    sit = $('#sit'),
    tip = $('#label'),
    cover = $('#veil');
  const keys = new Set(),
    minimum = new Map(),
    zoneNames = ['Coral Reef', 'Ray Lagoon', 'Kelp Forest', 'Ocean Lounge'];
  let joystick = null,
    lastZone = 0,
    idle,
    drag = null,
    dx = 0,
    dz = 0,
    zone = -1,
    pointer = null,
    travelTimer,
    hoverAt = 0;
  const state = { forward: 0, right: 0, angle: 0, up: 0, boost: false, paused: false, open: false };
  const activeSound = soundControl($('#audio'));
  function updateZone(s) {
    const next = s === null ? 3 : Math.floor(mod(s + 24) / 48);
    if (next === zone) return;
    zone = next;
    const lounge = zone === 3;
    if (!lounge) lastZone = zone;
    document.body.classList.toggle('in-lounge', lounge);
    shortcut.querySelector('span').textContent = lounge ? 'Tunnel' : 'Lounge';
    shortcut.querySelector('use').setAttribute('href', lounge ? '#arch' : '#sofa');
    shortcut.setAttribute(
      'aria-label',
      (shortcut.title = lounge ? 'Return to the tunnel' : 'Enter Ocean Lounge'),
    );
    sit.hidden = !lounge;
    setSeated(false);
    $('#prev').title = zoneNames[(zone + 3) % 4];
    $('#next').title = zoneNames[(zone + 1) % 4];
    $('#number').textContent = 'Zone 0' + (zone + 1);
    $('#place').textContent = zoneNames[zone];
  }
  const keyList = [
    'KeyW',
    'KeyS',
    'KeyA',
    'KeyD',
    'ArrowUp',
    'ArrowDown',
    'ArrowLeft',
    'ArrowRight',
    'ShiftLeft',
    'ShiftRight',
    'KeyQ',
    'KeyE',
  ];
  function input() {
    const key = (a, b) => Number(keys.has(a) || keys.has(b) || minimum.has(a) || minimum.has(b));
    state.forward = key('KeyW', 'ArrowUp') - key('KeyS', 'ArrowDown') + dz;
    state.right = key('KeyD', 'ArrowRight') - key('KeyA', 'ArrowLeft') + dx;
    state.boost = key('ShiftLeft', 'ShiftRight');
    state.turn = key('KeyE') - key('KeyQ');
    for (let [i, k] of [...document.querySelectorAll('.hints kbd')].entries()) {
      k.classList.toggle(
        'on',
        !!key('Key' + k.textContent, ['ArrowUp', 'ArrowLeft', 'ArrowDown', 'ArrowRight'][i]),
      );
    }
  }
  function endStick() {
    joystick = null;
    dx = dz = 0;

    input();
  }
  function reset() {
    minimum.clear();
    keys.clear();
    drag = null;
    pointer = null;
    tip.hidden = true;
    endStick();
  }
  function face() {
    state.angle = 0;
    state.up = 0;
    moveTo(null);
    reset();
  }
  function visit(z) {
    clearTimeout(travelTimer);
    reset();
    cover.classList.add('cover');
    travelTimer = setTimeout(() => {
      if (dialog.open) dialog.close();
      state.angle = 0;
      state.up = 0;
      moveTo(z);
      zone = -1;
      updateZone(z === 3 ? null : z * 48);
      requestAnimationFrame(() => requestAnimationFrame(() => cover.classList.remove('cover')));
    }, 190);
  }
  $('#prev').onclick = () => visit((zone + 3) % 4);
  $('#next').onclick = () => visit((zone + 1) % 4);
  $('#center').onclick = face;
  shortcut.onclick = () => visit(zone === 3 ? lastZone : 3);
  function wake() {
    clearTimeout(idle);
    document.body.classList.remove('quiet');
    if (state.seated)
      idle = setTimeout(() => {
        if (state.seated && !dialog.open && !drag) {
          document.body.classList.add('quiet');
          tip.hidden = true;
          pointer = null;
        }
      }, 4500);
  }
  function setSeated(value) {
    state.seated = value;
    sit.querySelector('span').textContent = value ? 'Stand up' : 'Sit down';
    sit.querySelector('use').setAttribute('href', value ? '#arise' : '#sofa');
    sit.setAttribute('aria-label', value ? 'Stand up' : 'Sit down');
    document.body.classList.toggle('seated', value);
    wake();
  }
  function interact() {
    if (zone !== 3 || dialog.open) return;
    reset();
    state.up = state.angle = 0;
    setSeated(toggleSeat());
    canvas.focus({ preventScroll: true });
  }
  sit.onclick = interact;
  for (const evt of ['pointerdown', 'pointermove', 'pointerup', 'keydown', 'focusin']) {
    document.addEventListener(
      evt,
      () => {
        if (state.seated) wake();
      },
      { passive: true },
    );
  }
  const full = $('#full');
  if (!document.fullscreenEnabled) full.hidden = true;
  full.onclick = async () => {
    try {
      if (document.fullscreenElement) await document.exitFullscreen();
      else await document.documentElement.requestFullscreen();
    } catch {
      full.hidden = true;
    }
  };
  document.addEventListener('fullscreenchange', () => {
    full.querySelector('use').setAttribute('href', document.fullscreenElement ? '#min' : '#max');
    full.setAttribute(
      'aria-label',
      (full.title = document.fullscreenElement ? 'Exit full screen' : 'Full screen'),
    );
  });
  const thumb = (i) => window.pelagiaFiles?.[i + '.webp'] || i + '.webp';
  const icon = (name) => '<svg><use href="#' + name + '"/></svg>';
  function panel(name, body, detail = false) {
    reset();
    title.textContent = name;
    content.innerHTML = body;
    back.hidden = !detail;
    if (!dialog.open) dialog.showModal();
    state.open = true;
    dialog.scrollTop = 0;
    $('.close').focus({ preventScroll: true });
  }
  dialog.addEventListener('close', () => {
    state.open = false;
    reset();
    canvas.focus({ preventScroll: true });
  });
  dialog.addEventListener('click', (e) => {
    if (e.target !== dialog) return;
    let box = dialog.getBoundingClientRect();
    if (e.clientX < box.left || e.clientX > box.right || e.clientY < box.top || e.clientY > box.bottom)
      dialog.close();
  });
  $('.close').onclick = () => dialog.close();
  function detail(i) {
    let [name, latin, range, food, fact] = species[i];
    panel(
      'Field guide',
      '<div class="detail"><img src="' +
        thumb(i) +
        '" alt=""><h3>' +
        name +
        '</h3><em>' +
        latin +
        '</em><p>' +
        fact +
        '</p><dl><div><dt>Range</dt><dd>' +
        range +
        '</dd></div><div><dt>Diet</dt><dd>' +
        food +
        '</dd></div></dl></div><button class="primary">Back to the aquarium</button>',
      true,
    );
    $('.primary').onclick = () => dialog.close();
  }
  function guide() {
    panel(
      'Field guide',
      species
        .map(
          ([name], i) =>
            '<button class="row"><img src="' + thumb(i) + '" alt="">' + name + icon('right') + '</button>',
        )
        .join(''),
    );
    content.querySelectorAll('.row').forEach((el, i) => (el.onclick = () => detail(i)));
  }
  function help() {
    panel(
      'How to explore',
      `<div class="how">
     <p>The tunnel loops through three zones. Choose the sofa icon to visit Ocean Lounge, or use the arrows beside the zone name to visit any of the four zones.</p>
     <div class="desk"><b>Walk</b><span class="keys"><kbd>W</kbd><kbd>A</kbd><kbd>S</kbd><kbd>D</kbd> &nbsp;or arrow keys</span></div>
     <div class="desk"><b>Look around</b>Drag the view</div>
     <div class="desk"><b>Turn left or right</b><span class="keys"><kbd>Q</kbd><kbd>E</kbd></span></div>
     <div class="desk"><b>Face forward</b><kbd>R</kbd></div>
     <div class="desk"><b>Walk faster</b><span>Hold <kbd>Shift</kbd></span></div>
     <div class="desk"><b>Pause or resume fish</b><kbd>Space</kbd></div>
     <div class="touch"><b>Walk</b><br>Start a drag in the lower-left corner. Hold your thumb in the direction you want to walk. Drag farther to walk faster.</div>
     <div class="touch"><b>Look around</b><br>Swipe anywhere else. Tap the target button to face forward.</div>
     <div class="plain"><b>Ocean Lounge</b><br>You enter facing the tank with the sofa behind you. Choose Sit down or press F. While seated, drag or use the arrow keys to look up and follow fish across a 120° view. The controls fade while you watch. Tap or move the pointer to bring them back. Choose Stand up or press F again to walk.</div>
     <div class="plain">Select a fish to learn about it, or open the field guide to browse all seven species.</div>
     </div><button class="primary">Return to the entrance</button>` +
        (window.pelagiaFiles
          ? ''
          : '<a href="Pelagia.html" download="Pelagia.html">Save an offline copy</a>'),
    );
    $('.primary').onclick = () => visit(0);
  }
  $('#guide').onclick = guide;
  back.onclick = guide;
  $('#help').onclick = help;
  addEventListener('keydown', (e) => {
    if (e.altKey || e.metaKey || e.ctrlKey) return;
    if (dialog.open) {
      if (!e.repeat && (e.code === 'KeyG' || e.code === 'KeyH')) dialog.close();
      return;
    }
    if (keyList.includes(e.code)) {
      e.preventDefault();
      if (!keys.has(e.code)) {
        keys.add(e.code);
        if (!e.code.startsWith('Shift')) minimum.set(e.code, 0.12);
        input();
      }
    } else if (!e.repeat) {
      if (e.code === 'KeyF') interact();
      if (e.code === 'KeyG') guide();
      if (e.code === 'KeyH') help();
      if (e.code === 'KeyM') activeSound();
      if (e.code === 'KeyR') face();
      if (e.code === 'Space' && !e.target.closest('button')) {
        e.preventDefault();
        state.paused = !state.paused;
      }
    }
  });
  addEventListener('keyup', (e) => {
    if (keys.delete(e.code)) input();
  });
  addEventListener('blur', reset);
  document.addEventListener('visibilitychange', reset);
  // The first touch in the lower-left corner supplies the origin of
  // an invisible analog stick. Capture keeps it independent of look input.
  function steer(e) {
    const x = e.clientX - joystick.x,
      y = e.clientY - joystick.y;
    const distance = Math.hypot(x, y);
    const limit = clamp(Math.min(innerWidth, innerHeight) * 0.12, 38, 66);
    const amount = clamp((distance - 5) / (limit - 5)) / Math.max(distance, 1);
    dx = x * amount;
    dz = -y * amount;
    joystick.moved ||= distance > 6;
    input();
  }
  function select(e) {
    const idx = pick(e.clientX, e.clientY);
    if (idx === 'sofa') interact();
    else if (idx >= 0) detail(idx);
  }
  canvas.onpointerdown = (e) => {
    if (e.button !== 0) return;
    const walk =
      e.pointerType === 'touch' &&
      !state.seated &&
      e.clientX < Math.min(innerWidth * 0.49, 295) &&
      e.clientY > innerHeight * 0.54;
    if (walk && !joystick) {
      joystick = { id: e.pointerId, x: e.clientX, y: e.clientY, moved: false };
      canvas.setPointerCapture(e.pointerId);
      return;
    }
    if (drag) return;
    canvas.focus({ preventScroll: true });
    canvas.setPointerCapture(e.pointerId);
    drag = { x: e.clientX, y: e.clientY, id: e.pointerId, length: 0 };
    tip.hidden = true;
    pointer = null;
  };
  canvas.onpointermove = (e) => {
    if (joystick?.id === e.pointerId) return steer(e);
    if (!drag) {
      if (e.pointerType === 'mouse' && !dialog.open) pointer = [e.clientX, e.clientY];
      return;
    }
    if (drag.id !== e.pointerId) return;
    const x = e.clientX - drag.x,
      y = e.clientY - drag.y;
    drag.length += Math.abs(x) + Math.abs(y);
    drag.x = e.clientX;
    drag.y = e.clientY;
    const sensitivity = 2.36 / Math.max(440, Math.min(innerHeight, innerWidth));
    state.angle -= x * sensitivity;
    state.up += y * sensitivity * (state.seated ? 0.7 : 1);
  };
  canvas.onpointerup = (e) => {
    if (joystick?.id === e.pointerId) {
      const tap = !joystick.moved;
      endStick();
      if (tap) select(e);
      return;
    }
    if (!drag || drag.id !== e.pointerId) return;
    if (drag.length < 7) select(e);
    drag = null;
  };
  canvas.onpointercancel = canvas.onlostpointercapture = (e) => {
    if (joystick?.id === e.pointerId) endStick();
    if (drag?.id === e.pointerId) drag = null;
  };
  canvas.onpointerleave = () => {
    tip.hidden = true;
    pointer = null;
  };
  function hover(now) {
    if (!pointer || dialog.open || now < hoverAt) return;
    hoverAt = now + 145;
    let [x, y] = pointer,
      i = pick(x, y);
    tip.hidden = i < 0;
    canvas.style.cursor = i < 0 ? 'grab' : 'pointer';
    if (i === 'sofa' || i >= 0) {
      tip.textContent = i === 'sofa' ? 'Sit down' : species[i][0];
      tip.style.left = clamp(x + 13, 8, innerWidth - tip.offsetWidth - 9) + 'px';
      tip.style.top = clamp(y + 20, 9, innerHeight - tip.offsetHeight - 10) + 'px';
    }
  }
  function processTaps(dt) {
    // Keep even very short taps visible on slow displays.
    for (let [key, time] of minimum) {
      if (time > dt) minimum.set(key, time - dt);
      else {
        minimum.delete(key);
        input();
      }
    }
  }
  return { state, hover, updateZone, processTaps };
}
