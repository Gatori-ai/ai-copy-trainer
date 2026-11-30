// Records assets/demo.gif from demo mode. Run from a copy of the repo in a neutral folder,
// so no personal path shows in the Use anywhere frames:
//   TMPDIR=<copy>/.demo-tmp node bin/trainer.mjs demo --port 4796
//   Chrome --headless=new --remote-debugging-port=9333 --user-data-dir=<scratch> about:blank
//   node assets/src/record-demo.mjs <frames-dir> http://localhost:4796/
// Each frame is saved as fNN-<hold in ms>.png; join them with ffmpeg's concat demuxer
// (one "duration" line per frame) and palettegen/paletteuse at 10 fps.

// Drives a headless Chrome through the DevTools protocol and saves one PNG per step.
import fs from 'node:fs';

const OUT = process.argv[2];
const BASE = process.argv[3];
const version = await (await fetch('http://127.0.0.1:9333/json/new?' + encodeURIComponent(BASE), { method: 'PUT' })).json();
const ws = new WebSocket(version.webSocketDebuggerUrl);
await new Promise((r) => ws.addEventListener('open', r));
let n = 0;
const waiting = new Map();
ws.addEventListener('message', (e) => {
  const m = JSON.parse(e.data);
  if (m.id && waiting.has(m.id)) { waiting.get(m.id)(m); waiting.delete(m.id); }
});
const send = (method, params = {}) => new Promise((r) => { n += 1; waiting.set(n, r); ws.send(JSON.stringify({ id: n, method, params })); });
const sleep = (ms) => new Promise((r) => setTimeout(r, ms));
const js = async (expr) => (await send('Runtime.evaluate', { expression: expr, awaitPromise: true, returnByValue: true })).result?.result?.value;
let shot = 0;
const snap = async (hold) => {
  await sleep(250);
  const r = await send('Page.captureScreenshot', { format: 'png' });
  shot += 1;
  fs.writeFileSync(`${OUT}/f${String(shot).padStart(2, '0')}-${hold}.png`, Buffer.from(r.result.data, 'base64'));
};
const idle = async () => { for (let i = 0; i < 100; i += 1) { if (await js('!working')) return; await sleep(200); } };

await send('Emulation.setDeviceMetricsOverride', { width: 1200, height: 800, deviceScaleFactor: 1, mobile: false });
await send('Emulation.setEmulatedMedia', { features: [{ name: 'prefers-color-scheme', value: 'light' }] });
await send('Page.navigate', { url: BASE });
await sleep(2500);

// 1. Setup, with a pasted sample.
await js(`document.getElementById('s-samples').value = 'Kiln day. Three bowls cracked, one survived, and the survivor is the ugliest of the four. It is my favourite now.'; true`);
await snap(2500);
// 2. Build the rules.
await js(`document.getElementById('s-go').click(); true`); await sleep(400); await idle(); await sleep(800);
await snap(1500);
// 3. A draft.
await js(`document.getElementById('d-format').value = 'email-broadcast'; document.getElementById('d-go').click(); true`); await sleep(400); await idle(); await sleep(800);
await snap(3000);
// 4. Edit the text in place.
await js(`var t = document.querySelector('textarea.piece'); t.focus(); t.value = t.value.replace('The other day', 'On Wednesday').replace('See you soon,\\n', ''); t.setSelectionRange(0, 0); t.scrollTop = 0; true`);
await snap(2500);
// 5. Type the note, a few frames.
const note = 'Just my name at the end. And say which day it happened.';
for (const cut of [14, 31, note.length]) {
  await js(`var i = document.querySelector('.notebar input'); i.focus(); i.value = ${JSON.stringify(note)}.slice(0, ${cut}); true`);
  await snap(cut === note.length ? 2000 : 600);
}
// 6. Rewrite: what it learned.
await js(`[...document.querySelectorAll('button')].find(b => b.textContent === 'Rewrite it').click(); true`); await sleep(400); await idle(); await sleep(800);
await js(`var d = document.querySelector('details'); d.open = true; d.scrollIntoView(); window.scrollBy(0, -20); true`);
await snap(1200);
await js(`document.querySelector('.learned').scrollIntoView({ block: 'center' }); true`);
await snap(3500);
// 7. The rules, with the learned lines.
await js(`window.scrollTo(0, 0); document.querySelector('[data-tab=rules]').click(); var v = document.getElementById('r-voice'); v.scrollTop = v.scrollHeight; true`);
await snap(3500);
// 8. Use anywhere: the agent block, then the prompt.
await js(`document.querySelector('[data-tab=export]').click(); window.scrollTo(0, 0); true`);
await snap(4000);
await js(`document.querySelector('#x-text').scrollIntoView({ block: 'center' }); true`);
await snap(3500);
ws.close();
process.exit(0);
