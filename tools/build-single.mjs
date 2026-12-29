// Inlines the production bundle into one HTML file that runs from disk (file://) with no server and no network.
import fs from 'node:fs'; import path from 'node:path';
const dist = path.resolve('dist'); let html = fs.readFileSync(path.join(dist, 'index.html'), 'utf8'); const read = (u) => fs.readFileSync(path.join(dist, u.replace(/^\.?\//, '')), 'utf8');
html = html.replace(/<link[^>]*rel="stylesheet"[^>]*href="([^"]+)"[^>]*>/g, (_, u) => `<style>${read(u)}</style>`); let js = '';
html = html.replace(/<script[^>]*type="module"[^>]*src="([^"]+)"[^>]*><\/script>/g, (_, u) => { js += read(u); return ''; }).replace(/<link[^>]*rel="modulepreload"[^>]*>/g, '');
if (!js) throw new Error('bundle not found in dist/index.html'); if (/\bimport\s*\(\s*["']\.|from\s*["']\.\//.test(js)) throw new Error('bundle is split into chunks; it cannot be inlined');
js = js.replace(/<\/script/gi, '<\\/script').replace(/<!--/g, '<\\!--'); const i = html.lastIndexOf('</body>'); html = html.slice(0, i) + '<script type="module">' + js + '</script>\n' + html.slice(i);
if (/(?:src|href)="(?!data:|#)[^"]+"/.test(html.replace(/<script[\s\S]*<\/script>/g, ''))) throw new Error('external reference left in the page');
const out = path.join(dist, 'TITAN-SHIFT.html'); fs.writeFileSync(out, html); console.log(`${path.relative('.', out)}  ${(html.length / 1048576).toFixed(2)} MB`);
