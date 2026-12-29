// Usage: node tests/shot.mjs <page> <outfile> <width> <height> <js expression run in page>
import puppeteer from 'puppeteer-core';
const [, , page, out, w, h, expr] = process.argv;
const browser = await puppeteer.launch({ executablePath: 'C:/Program Files/Google/Chrome/Application/chrome.exe', headless: true, args: ['--use-angle=d3d11', '--enable-gpu', '--ignore-gpu-blocklist', '--force_high_performance_gpu', '--mute-audio'] });
const p = await browser.newPage();
await p.setViewport({ width: +w, height: +h });
p.on('console', (m) => console.log('[' + m.type() + ']', m.text().slice(0, 1500)));
p.on('pageerror', (e) => console.log('[pageerror]', e.stack || e.message));
await p.goto('http://127.0.0.1:5180/' + page, { waitUntil: 'load' });
await p.waitForFunction('window.ready===true', { timeout: 60000 }).catch((e) => console.log('not ready', e.message));
const r = await p.evaluate(expr).catch((e) => console.log('eval error', e.message));
if (r !== undefined) console.log('=>', JSON.stringify(r));
await p.screenshot({ path: out });
await browser.close();
