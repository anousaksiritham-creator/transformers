// Holding the shield key must break the shield with feedback, recharge while the key stays down, and raise it again.
export default async ({ load, ev, sleep, page }) => {
  let bad = 0; const ok = (n, v, x = '') => { if (!v) bad++; console.log(`${v ? 'PASS' : 'FAIL'}  ${n} ${x}`); };
  await load(); await page.click('[data-act="roam"]'); await sleep(1500);
  await ev(() => { const G = __titan; G.noPause = true; G.missions.stage.step = null; G.enemies.list.length = 0; G.ch.reset(0, -300, 0, true); const t = G.ui.toast.bind(G.ui); window.toasts = []; G.ui.toast = (m, k) => { toasts.push(m); t(m, k); }; });
  await page.keyboard.down('q'); const log = []; for (let i = 0; i < 64; i++) { await sleep(250); log.push(await ev(() => [__titan.ch.shieldOn, __titan.ch.energy])); } await page.keyboard.up('q');
  const drop = log.findIndex((r, i) => i > 2 && !r[0]), low = Math.min(...log.map((r) => r[1])), after = log.slice(drop), again = after.findIndex((r) => r[0]);
  ok('shield is up while the key is held', log[2][0]); ok('it breaks when energy runs out', drop > 0, `after ${(drop * 0.25).toFixed(1)} s, lowest ${low.toFixed(1)}`); ok('SHIELD DEPLETED is shown', (await ev(() => toasts)).includes('SHIELD DEPLETED')); ok('it comes back with the key still held', again > 0, `after ${(again * 0.25).toFixed(1)} s`);
  let flips = 0; for (let i = 1; i < log.length; i++) if (log[i][0] !== log[i - 1][0]) flips++; ok('it does not flicker', flips < 14, `${flips} changes in 16 s`);
  await sleep(6000); ok('energy refills after release', (await ev(() => __titan.ch.energy)) > 95); console.log(bad ? `${bad} FAILED` : 'ALL PASS');
};
