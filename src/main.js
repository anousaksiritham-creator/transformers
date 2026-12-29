import './styles.css';
import { Game } from './Game.js';

const $ = (id) => document.getElementById(id), boot = $('boot');
function stop(title, text) { boot.classList.add('err'); boot.querySelector('.boot-t').textContent = title; boot.querySelector('.boot-s').textContent = text; boot.querySelector('.boot-bar').remove(); boot.querySelector('.boot-l').remove(); }

const test = document.createElement('canvas').getContext('webgl2');
if (!test) stop('WEBGL 2 IS OFF', 'Turn on hardware acceleration in the browser settings, then reload the page.');
else {
  test.getExtension('WEBGL_lose_context')?.loseContext();
  const G = new Game($('view')); window.__titan = G;
  G.load((k, label) => { $('boot-i').style.transform = `scaleX(${k})`; $('boot-l').textContent = label; $('boot-p').textContent = Math.round(k * 100); if (k >= 1) { boot.classList.add('off'); setTimeout(() => boot.remove(), 700); window.ready = true; } })
    .catch((e) => { console.error(e); stop('START-UP FAILED', String(e && e.message || e)); });
  $('view').addEventListener('webglcontextlost', (e) => { e.preventDefault(); if (G.mode === 'play') G.pause(); G.ui && G.ui.toast('GRAPHICS DEVICE LOST - RELOAD THE PAGE', 'warn'); });
}
