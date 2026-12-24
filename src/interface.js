import { soundControl } from './audio.js';
import { clamp, mod } from './world.js';
import { languages, scientificNames, setLanguage, t } from './languages.js';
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
    minimum = new Map();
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
  function label(button, text, title = text) {
    button.setAttribute('aria-label', text);
    button.title = title;
  }
  const audio = $('#audio');
  function soundLabel() {
    label(audio, audio.getAttribute('aria-pressed') === 'true' ? t.mute : t.sound);
  }
  const activeSound = soundControl(audio, soundLabel);
  function zoneLabels() {
    if (zone < 0) return;
    const lounge = zone === 3;
    shortcut.querySelector('span').textContent = lounge ? t.tunnel : t.lounge;
    label(shortcut, lounge ? t.leave : t.enter);
    label($('#prev'), t.previous, t.zones[(zone + 3) % 4]);
    label($('#next'), t.next, t.zones[(zone + 1) % 4]);
    $('#number').textContent = t.zone + ' 0' + (zone + 1);
    $('#place').textContent = t.zones[zone];
  }
  function updateZone(s, passage = false) {
    const next = s === null ? 3 : Math.floor(mod(s + 24) / 48);
    if (next === zone && state.passage === passage) return;
    state.passage = passage;
    zone = next;
    const lounge = zone === 3;
    if (!lounge) lastZone = zone;
    document.body.classList.toggle('in-lounge', lounge);
    shortcut.querySelector('use').setAttribute('href', lounge ? '#arch' : '#sofa');
    sit.hidden = !lounge || passage;
    setSeated(false);
    zoneLabels();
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
  shortcut.onclick = () => visit(zone === 3 ? (state.passage ? 0 : lastZone) : 3);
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
  function seatLabel() {
    const text = state.seated ? t.stand : t.sit;
    sit.querySelector('span').textContent = text;
    label(sit, text, text + ' (F)');
  }
  function setSeated(value) {
    state.seated = value;
    seatLabel();
    sit.querySelector('use').setAttribute('href', value ? '#arise' : '#sofa');
    document.body.classList.toggle('seated', value);
    wake();
  }
  function interact() {
    if (zone !== 3 || state.passage || dialog.open) return;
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
  function fullLabel() {
    full.querySelector('use').setAttribute('href', document.fullscreenElement ? '#min' : '#max');
    label(full, document.fullscreenElement ? t.exit : t.full);
  }
  document.addEventListener('fullscreenchange', fullLabel);
  function translate() {
    canvas.setAttribute('aria-label', t.canvas);
    $('nav').setAttribute('aria-label', t.controls);
    label($('#language'), t.language, t.language + ' · ' + t.name);
    label($('#help'), t.help, t.help + ' (H)');
    label($('#center'), t.face, t.face + ' (R)');
    label($('#guide'), t.guide, t.guide + ' (G)');
    label(back, t.all);
    label($('.close'), t.close);
    $('#guide span').textContent = t.guide;
    $('#move').textContent = t.move;
    $('#drag').textContent = t.drag;
    soundLabel();
    fullLabel();
    seatLabel();
    zoneLabels();
  }
  translate();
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
  $('#language').onclick = () => {
    const current = document.documentElement.lang;
    panel(
      t.language,
      '<div class="languages">' +
        Array.from(
          languages,
          ([code, entry]) =>
            `<button type="button" class="choice" lang="${code}" aria-pressed="${code === current}">${entry.name}${code === current ? icon('check') : ''}</button>`,
        ).join('') +
        '</div>',
    );
    content.querySelectorAll('.choice').forEach((button) => {
      button.onclick = () => {
        // Only refresh the text. Travelling to the same zone would reset the camera and seat.
        setLanguage(button.lang);
        translate();
        dialog.close();
      };
    });
    content.querySelector('[aria-pressed="true"]').focus();
  };
  function detail(i) {
    const { name, range, diet, fact } = t.fish[i];
    panel(
      t.guide,
      `<div class="detail">
      <img src="${thumb(i)}" alt="">
      <h3>${name}</h3><em lang="la">${scientificNames[i]}</em>
      <p>${fact}</p>
      <dl>
        <div><dt>${t.range}</dt><dd>${range}</dd></div>
        <div><dt>${t.diet}</dt><dd>${diet}</dd></div>
      </dl>
    </div><button class="primary">${t.back}</button>`,
      true,
    );
    $('.primary').onclick = () => dialog.close();
  }
  function guide() {
    panel(
      t.guide,
      t.fish
        .map(
          ({ name }, i) =>
            `<button class="row"><img src="${thumb(i)}" alt=""><span>${name}</span>${icon('right')}</button>`,
        )
        .join(''),
    );
    content.querySelectorAll('.row').forEach((el, i) => (el.onclick = () => detail(i)));
  }
  function help() {
    const h = t.instructions;
    panel(
      t.help,
      `<div class="how">
      <p>${h.intro}</p>
      <div class="desk"><b>${h.walk}</b><span class="keys"><kbd>W</kbd><kbd>A</kbd><kbd>S</kbd><kbd>D</kbd> ${h.arrows}</span></div>
      <div class="desk"><b>${h.look}</b><span>${h.pan}</span></div>
      <div class="desk"><b>${h.turn}</b><span class="keys"><kbd>Q</kbd><kbd>E</kbd></span></div>
      <div class="desk"><b>${t.face}</b><kbd>R</kbd></div>
      <div class="desk"><b>${h.faster}</b><span>${h.hold.replace('{key}', '<kbd>Shift</kbd>')}</span></div>
      <div class="desk"><b>${h.pause}</b><kbd>${h.space}</kbd></div>
      <div class="touch"><b>${h.walk}</b><br>${h.touchWalk}</div>
      <div class="touch"><b>${h.look}</b><br>${h.touchLook}</div>
      <div class="plain"><b>${t.zones[3]}</b><br>${h.lounge}</div>
      <div class="plain">${h.passage}</div>
      <div class="plain">${h.fish}</div>
    </div><button class="primary">${t.entrance}</button>` +
        (window.pelagiaFiles ? '' : `<a href="Pelagia.html" download="Pelagia.html">${t.download}</a>`),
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
      tip.textContent = i === 'sofa' ? t.sit : t.fish[i].name;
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
