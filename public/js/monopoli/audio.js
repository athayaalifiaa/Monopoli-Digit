/* Monopoli Digit — efek suara & musik latar sederhana (WebAudio, tanpa file aset) */
(function () {
  const MD = (window.MD = window.MD || {});
  let ctx = null;
  let master = null;
  const vol = { music: 0.4, sfx: 0.7 };
  let musicTimer = null;
  let musicOn = false;
  let step = 0;

  function ensure() {
    if (!ctx) {
      const AC = window.AudioContext || window.webkitAudioContext;
      if (!AC) return false;
      ctx = new AC();
      master = ctx.createGain();
      master.gain.value = 1;
      master.connect(ctx.destination);
    }
    if (ctx.state === 'suspended') ctx.resume();
    return true;
  }

  function tone(freq, start, dur, type, gain) {
    const o = ctx.createOscillator();
    const g = ctx.createGain();
    o.type = type || 'sine';
    o.frequency.value = freq;
    g.gain.setValueAtTime(0.0001, start);
    g.gain.exponentialRampToValueAtTime(Math.max(gain, 0.0002), start + 0.015);
    g.gain.exponentialRampToValueAtTime(0.0001, start + dur);
    o.connect(g).connect(master);
    o.start(start);
    o.stop(start + dur + 0.05);
  }

  const sfxDefs = {
    click: (t, v) => tone(660, t, 0.07, 'triangle', 0.12 * v),
    roll: (t, v) => { for (let i = 0; i < 7; i++) tone(180 + Math.random() * 260, t + i * 0.06, 0.05, 'square', 0.05 * v); },
    step: (t, v) => tone(420, t, 0.06, 'triangle', 0.1 * v),
    correct: (t, v) => [523, 659, 784, 1046].forEach((f, i) => tone(f, t + i * 0.09, 0.2, 'triangle', 0.16 * v)),
    wrong: (t, v) => { tone(300, t, 0.18, 'sawtooth', 0.1 * v); tone(220, t + 0.15, 0.3, 'sawtooth', 0.1 * v); },
    coin: (t, v) => { tone(988, t, 0.08, 'square', 0.08 * v); tone(1319, t + 0.07, 0.22, 'square', 0.08 * v); },
    card: (t, v) => { tone(392, t, 0.1, 'triangle', 0.12 * v); tone(587, t + 0.08, 0.14, 'triangle', 0.12 * v); },
    bad: (t, v) => { tone(196, t, 0.25, 'sawtooth', 0.1 * v); tone(147, t + 0.2, 0.35, 'sawtooth', 0.1 * v); },
    win: (t, v) => [523, 659, 784, 659, 784, 1046].forEach((f, i) => tone(f, t + i * 0.13, 0.25, 'triangle', 0.18 * v))
  };

  function sfx(name) {
    if (!vol.sfx || !ensure()) return;
    const f = sfxDefs[name];
    if (f) f(ctx.currentTime + 0.01, vol.sfx);
  }

  // Musik: arpeggio pentatonik santai
  const scale = [261.63, 293.66, 329.63, 392.0, 440.0, 523.25, 440.0, 392.0, 329.63, 293.66];
  function musicTick() {
    if (!musicOn || !ctx) return;
    const v = vol.music * 0.18;
    if (v > 0) {
      const t = ctx.currentTime + 0.02;
      tone(scale[step % scale.length], t, 0.5, 'sine', v);
      if (step % 4 === 0) tone(scale[step % scale.length] / 2, t, 0.9, 'triangle', v * 0.8);
    }
    step++;
  }
  function startMusic() {
    if (musicOn) return;
    if (!ensure()) return;
    musicOn = true;
    musicTimer = setInterval(musicTick, 480);
  }
  function stopMusic() {
    musicOn = false;
    clearInterval(musicTimer);
  }

  MD.audio = {
    sfx,
    startMusic,
    stopMusic,
    setVolumes(m, s) { vol.music = m / 100; vol.sfx = s / 100; },
    unlock: ensure
  };
})();
