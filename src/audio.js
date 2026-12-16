// Filtered, slowly shifting underwater ambience. No requests or audio files.
export function soundControl(btn) {
  let ctx,
    main,
    active = false;
  function init() {
    ctx = new AudioContext();
    main = ctx.createGain();
    main.gain.value = 0;
    main.connect(ctx.destination);
    const wave = ctx.createBuffer(2, ctx.sampleRate * 7, ctx.sampleRate);
    for (let c = 0; c < 2; c++) {
      let data = wave.getChannelData(c);
      for (let i = 0; i < data.length; i++) data[i] = Math.random() * 2 - 1;
    }
    for (let [freq, gain, speed, depth] of [
      [175, 0.68, 0.1, 46],
      [560, 0.086, 0.064, 215],
      [1180, 0.035, 0.124, 160],
    ]) {
      let noise = ctx.createBufferSource(),
        low = ctx.createBiquadFilter(),
        a = ctx.createGain();
      noise.buffer = wave;
      noise.loop = true;
      low.type = 'lowpass';
      low.frequency.value = freq;
      low.Q.value = 0.5;
      let lfo = ctx.createOscillator(),
        mix = ctx.createGain();
      lfo.frequency.value = speed;
      mix.gain.value = depth;
      lfo.connect(mix).connect(low.frequency);
      lfo.start();
      a.gain.value = gain;
      noise.connect(low).connect(a).connect(main);
      noise.start(0, Math.random() * 6);
    }
  }
  async function toggle() {
    if (!ctx) init();
    active = !active;
    await ctx.resume();
    main.gain.setTargetAtTime(active ? 0.78 : 0, ctx.currentTime, 0.14);
    btn.setAttribute('aria-pressed', active);
    btn.querySelector('use').setAttribute('href', active ? '#sound' : '#mute');
    btn.setAttribute('aria-label', (btn.title = active ? 'Mute sound' : 'Turn sound on'));
  }
  btn.onclick = toggle;
  document.addEventListener('visibilitychange', () => {
    if (!ctx) return;
    if (document.hidden) ctx.suspend();
    else if (active) ctx.resume();
  });
  return toggle;
}
