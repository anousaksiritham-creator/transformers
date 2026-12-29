// Takes the pictures in docs/screenshots from the real game.
import fs from 'node:fs';
export default async ({ load, ev, sleep, page }) => {
  const shot = (n) => page.screenshot({ path: `docs/screenshots/${n}.jpg`, type: 'jpeg', quality: 90 }); await load(); await sleep(1500); await shot('01-menu'); await ev(() => __titan.toGarage()); await sleep(1500); await shot('02-garage'); await ev(() => __titan.toMenu()); await ev(fs.readFileSync('tests/bot.js', 'utf8').replace('export function', 'function') + ';installBot();1');
  const until = async (f, max = 500) => { for (let i = 0; i < max; i++) { await ev(() => bot.run60(8)); if (await ev(f)) return true; } return false; };
  const snap = async (n, f) => { const ok = await until(f); await ev(() => { const G = __titan; G.ui.update(0.016); G.R.render(G.scene, G.cam.cam); }); await shot(n); console.log(ok ? 'ok     ' : 'MISSED ', n); };
  const play = (id) => ev((id) => { const G = __titan; G.auto = false; G.noPause = true; G.toMenu(true); G.play(id); G.god = id !== 1; }, id);
  await play(1); await snap('03-robot-blade', () => !!__titan.ch.attack); await snap('04-truck-gates', () => !__titan.ch.isRobot && __titan.ch.speed > 25); await snap('05-shift', () => __titan.ch.transform.active && __titan.ch.transform.k > 0.45 && __titan.ch.transform.k < 0.75);
  await play(2); await snap('06-highway-convoy', () => __titan.ch.speed > 45 && __titan.missions.time > 9 && __titan.combat.shots.some((s) => s.on)); await play(3); await snap('07-station-defense', () => __titan.missions.time > 22 && __titan.combat.shots.filter((s) => s.on).length > 3); await play(4); await snap('08-dark-factory', () => __titan.missions.time > 9 && __titan.combat.shots.some((s) => s.on)); await play(5); await snap('09-boss-armor', () => __titan.missions.boss.phase === 2 && __titan.missions.boss.t > 1 && __titan.ch.isRobot); await snap('10-boss-cores', () => __titan.missions.boss.phase === 3 && __titan.missions.boss.state === 'overheat');
};
