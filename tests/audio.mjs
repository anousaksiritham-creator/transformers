// Measures each sound on its own: loops and music are silenced first, so the noise floor is known and every level can be compared with it.
export default async ({ load, ev, sleep, page }) => {
  let bad = 0; const ok = (n, v, x = '') => { if (!v) bad++; console.log(`${v ? 'PASS' : 'FAIL'}  ${n} ${x}`); }; await load(); await page.click('[data-act="roam"]'); await sleep(1500);
  ok('audio context running', (await ev(() => __titan.audio.ctx && __titan.audio.ctx.state)) === 'running');
  await ev(() => {
    const G = __titan, A = G.audio, c = A.ctx; G.god = true; G.noPause = true; G.missions.stage.step = null; G.ch.reset(0, -300, 0, true); const tap = (n) => { const a = c.createAnalyser(); a.fftSize = 2048; n.connect(a); return a; }; const T = window.taps = { out: tap(A.out || A.comp), sfx: tap(A.sfx), eng: tap(A.eng), amb: tap(A.amb), mus: tap(A.mus), ui: tap(A.ui) };
    window.peak = async (k, ms) => { const b = new Float32Array(2048); let m = 0, s = 0, n = 0; const t = performance.now(); while (performance.now() - t < ms) { T[k].getFloatTimeDomainData(b); for (const v of b) { m = Math.max(m, Math.abs(v)); s += v * v; n++; } await new Promise((r) => setTimeout(r, 20)); } return { peak: m, rms: Math.sqrt(s / n) }; };
  });
  const lv = async (k, ms = 1200) => { const r = await ev((k, ms) => peak(k, ms), k, ms); return `peak ${r.peak.toFixed(3)} rms ${r.rms.toFixed(3)}`; };
  console.log('robot idle   eng', await lv('eng'), '| amb', await lv('amb'), '| mus', await lv('mus', 4000), '| out', await lv('out'));
  await ev(() => { __titan.input.press('transform'); __titan.input.release('transform'); }); await sleep(1800); console.log('truck idle   eng', await lv('eng')); await ev(() => { __titan.input.press('up'); __titan.input.press('sprint'); }); await sleep(2500); console.log('truck turbo  eng', await lv('eng'), '| out', await lv('out')); await ev(() => __titan.input.clear());
  // Freeze the game loop and close every looping bus, then play the one-shots alone
  await ev(() => { const G = __titan, A = G.audio; G.auto = false; A.vol.music = 0; A.apply(); for (const b of [A.eng, A.amb, A.mus]) { b.gain.cancelScheduledValues(0); b.gain.value = 0; } }); await sleep(2500);
  const floor = (await ev(() => peak('out', 600))).peak; console.log('noise floor', floor.toFixed(5));
  const names = await ev(() => __titan.audio.names ? __titan.audio.names() : ['step', 'servo', 'unlock', 'clank', 'lock', 'final', 'shot', 'enemyShot', 'hit', 'kill', 'hurt', 'slash', 'bladeHit', 'explosion', 'shieldOn', 'shieldHit', 'shieldBreak', 'slam', 'land', 'jump', 'jet', 'crash', 'missile', 'charge', 'beam', 'roar', 'ult', 'overheat', 'objective', 'checkpoint', 'win', 'fail', 'uiClick']);
  const out = []; let top = 0; for (const n of names) { await sleep(900); const r = await ev(async (n) => { __titan.audio.play(n, null, 1); return peak('out', 700); }, n); top = Math.max(top, r.peak); out.push(`${n} ${r.peak.toFixed(2)}`); if (!(r.peak > Math.max(0.02, floor * 4))) ok('sound ' + n, false, r.peak.toFixed(4)); } console.log(out.join('  '));
  ok(`${names.length} one-shot sounds measured`, bad === 0); ok('no clipping (peak below 1.0)', top < 1, top.toFixed(3));
  await ev(() => { __titan.audio.muted = true; __titan.audio.apply(); }); await sleep(900); const m = await ev(async () => { __titan.audio.play('explosion', null, 1); return peak('out', 500); }); ok('mute silences an explosion', m.peak < 0.002, m.peak.toFixed(5));
};
