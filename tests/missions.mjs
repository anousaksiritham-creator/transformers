// Plays missions from start to finish with the autoplayer. Usage: node tests/play.mjs tests/missions.mjs   (env M=1,2,3 LIMIT=seconds GOD=1)
export default async ({ load, shot, ev, sleep }) => {
  await load(); const src = (await import('node:fs')).readFileSync('tests/bot.js', 'utf8').replace('export function', 'function'); await ev(src + ';installBot();window.__ok=1'); const list = (process.env.M || '1,2,3,4,5').split(',').map(Number), lim = +(process.env.LIMIT || 900);
  for (const id of list) {
    await ev((id, god) => { const G = __titan; G.auto = false; G.noPause = true; G.god = !!god; if (G.mode !== 'menu') G.toMenu(true); G.play(id); bot.log.length = 0; bot.lt = ''; window.tries = 0; }, id, process.env.GOD); let r = null; const t0 = Date.now(); let last = '';
    for (let k = 0; k < lim / 5; k++) {
      r = await ev(() => { const G = __titan, m = bot.run60(300), M = G.missions, p = G.ch.body.pos; return { m, text: M.text, sub: M.sub, t: M.time, hp: Math.round(G.ch.hp), pos: [Math.round(p.x), Math.round(p.y), Math.round(p.z)], n: G.enemies.alive(), form: G.ch.isRobot ? 'R' : 'T', res: M.result && m === 'result' ? M.result : null, st: M.state }; }); const line = `${r.text} | ${r.sub}`; if (process.env.V || line.split('|')[0] !== last) console.log(`   m${id} t=${r.t.toFixed(0)} hp=${r.hp} ${r.form} ${r.pos} n=${r.n} ${line}`); last = line.split('|')[0];
      if (r.m === 'result') { if (r.res && !r.res.win && (await ev(() => ++tries)) < 6) { console.log('   failed:', r.res.reason, '- retry from checkpoint', r.res.cp); await ev(() => { __titan.retry(true); __titan.auto = false; }); continue; } break; }
    }
    if (process.env.SHOT) { await ev(() => { __titan.R.render(__titan.scene, __titan.cam.cam); }); await shot('m' + id); } console.log(`MISSION ${id}: ${r.res && r.res.win ? 'COMPLETE' : 'NOT COMPLETE'}  real ${((Date.now() - t0) / 1000).toFixed(0)}s `, JSON.stringify(r.res || r), 'retries', await ev(() => tries));
  }
  console.log('unlocked', await ev(() => JSON.stringify(__titan.save.data)));
};
