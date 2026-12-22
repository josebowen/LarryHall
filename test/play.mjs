// Full click through. node test/play.mjs W H tag [right|wrong]
import p from 'puppeteer-core'; import { mkdirSync } from 'node:fs';
const [W, H, tag, mode = 'wrong', live] = process.argv.slice(2); mkdirSync('test/out', { recursive: true });
const b = await p.launch({ executablePath: '/usr/bin/google-chrome', args: ['--no-sandbox'], protocolTimeout: 120000 }); const g = await b.newPage(); await g.setViewport({ width: +W, height: +H, isMobile: +W < 820, hasTouch: +W < 820 });
const errs = []; g.on('pageerror', (e) => errs.push(e.message)); await g.goto(live || 'file://' + process.cwd() + '/index.html', { waitUntil: 'domcontentloaded' }); await new Promise((r) => setTimeout(r, 900));
let n = 0; const wait = (m) => new Promise((r) => setTimeout(r, m));
const shot = async (name, full = true) => { const o = await g.evaluate(() => { const v = [...document.querySelectorAll('body *')].filter((e) => e.offsetParent && !e.closest('svg')); const s = v.filter((e) => [...e.childNodes].some((c) => c.nodeType === 3 && c.textContent.trim())).map((e) => [parseFloat(getComputedStyle(e).fontSize), e.textContent.trim().slice(0, 22)]).filter((x) => x[0] > 0).sort((a, c) => a[0] - c[0]); return { min: s[0], wide: document.documentElement.scrollWidth - innerWidth, clip: v.filter((e) => e.scrollWidth > e.clientWidth + 3 && e.clientWidth > 40 && getComputedStyle(e).display !== 'inline' && !/auto|scroll/.test(getComputedStyle(e).overflowX) && !['SELECT', 'INPUT'].includes(e.tagName)).map((e) => e.className || e.tagName).slice(0, 4) }; }); console.log(name, JSON.stringify(o)); await g.screenshot({ path: `test/out/${tag}-${String(++n).padStart(2, '0')}-${name}.png`, fullPage: full }); };
const pick = (name, v) => g.evaluate((name, v) => { const e = [...document.querySelectorAll(`input[name="${name}"]`)].find((x) => x.value === String(v)); if (!e) throw Error(name + '=' + v); e.click(); }, name, v);
const press = (sel) => g.evaluate((s) => { const e = document.querySelector(s); if (!e) throw Error('no ' + s); if (e.disabled) throw Error('disabled ' + s); e.click(); }, sel); const dis = (s) => g.evaluate((s) => document.querySelector(s).disabled, s);
const slide = (s, v) => g.evaluate((s, v) => { const e = document.querySelector(s); e.value = v; e.dispatchEvent(new Event('input', { bubbles: true })); }, s, v); const step = () => g.evaluate(() => __demo.view());
const next = async () => { await press('.next [data-go=next]'); await wait(150); };
if (!(await dis('#start'))) throw Error('start open'); await pick('guess', 'many'); await shot('home', false); await press('#start');
let bel = [60, 45, 40, 38], bi = 0;
for (;;) {
  const [k, , id] = await step(); await wait(450);
  if (k === 'case') { await shot('case'); await next(); }
  else if (k === 'know') { const A = await g.evaluate(() => __demo.C.KNOW.map((x) => [x.id, x.a])); for (const [i, a] of A) await pick('k-' + i, mode === 'right' ? a : i === 'pin' ? 'inside' : a); if (!(await dis('#kgo'))) throw Error('kgo open'); await pick('kconf', 2); await shot('know'); await press('#kgo'); await wait(900); await shot('know-out'); await next(); }
  else if (k === 'rule') { const o = await g.evaluate((id) => __demo.C.RULES[id].opts.map((x) => x[0]), id); await pick('rule', mode === 'right' ? o[0] : id === 'vol' || id === 'men' ? o[1] : o[0]); await pick('why', id === 'vol' ? 3 : id === 'ofshe' ? 1 : 0); if (!(await dis('#rgo'))) throw Error('rgo open'); await pick('conf', 1); await shot('rule-' + id); await press('#rgo'); await wait(900); await shot('rule-' + id + '-out'); await next(); }
  else if (k === 'belief') { await slide('#bs', bel[bi++]); if (bi === 1) await shot('belief'); await press('#bgo'); await wait(150); }
  else if (k === 'keene') { await shot('keene'); await next(); }
  else if (k === 'myth') { await pick('myth', mode === 'right' ? 0 : 1); await pick('conf', 2); await shot('myth'); await press('#mgo'); await wait(800); await shot('myth-out'); await next(); }
  else if (k === 'list') { await slide('#ls', mode === 'right' ? 5 : 22); await pick('conf', 1); await shot('list'); await press('#lgo'); await wait(3200); await shot('list-out'); await next(); }
  else if (k === 'claim') { const [d, w] = await g.evaluate((id) => { const c = __demo.C.CLAIMS.find((x) => x.id === id); return [c.best, c.why]; }, id); await pick('doc', mode === 'right' ? d : id === 'count' ? 1 : d); await pick('why', mode === 'right' ? w : 'detail'); await pick('conf', 0); if (id === 'date') await shot('claim'); await press('#cgo'); await wait(700); if (id === 'date' || id === 'count') await shot('claim-out-' + id); await next(); }
  else if (k === 'board') { await shot('board'); await next(); }
  else if (k === 'transfer') { await pick('tr', mode === 'right' ? 'new' : 'poly'); await pick('conf', 1); await press('#tgo'); await wait(700); await shot('transfer-out'); await next(); }
  else { await wait(500); await shot('end'); break; }
}
for (const [d, t] of [['file', 'time'], ['file', 'people'], ['file', 'docs'], ['listen', 'listen'], ['about', 'about']]) { await g.evaluate((d, t) => __demo.drawer(d, t), d, t); await wait(350); await shot('drawer-' + t, false); }
await g.evaluate(() => document.querySelector('#close').click());
if (W === '1600') { console.log(await g.evaluate(() => document.querySelector('#stage').innerText.slice(0, 5200))); await g.evaluate(() => document.querySelector('[data-fu]').click()); await wait(300); console.log('REPORT\n' + await g.evaluate(() => (document.querySelector('.fu textarea') || { value: '(copied)' }).value)); }
console.log('errors', errs); await b.close();
