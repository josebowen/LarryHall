// Copy and answer checks. node test/check.mjs
import * as C from '../src/content.js'; import { LIST } from '../src/geo.js'; import { readFileSync } from 'node:fs';
let bad = 0; const no = (m) => { bad++; console.log('FAIL', m); }; const strip = (s) => String(s).replace(/<[^>]+>/g, '');
const main = readFileSync('src/main.js', 'utf8'), cont = readFileSync('src/content.js', 'utf8');
for (const [n, s] of [['content', cont], ['main', main]]) for (const m of s.matchAll(/[^\n]{0,40}[\u2013\u2014][^\n]{0,30}/g)) no(n + ' dash: ' + m[0]);
const len = (n, a) => { const L = a.map((x) => x.length), r = Math.max(...L) / Math.min(...L); console.log(n.padEnd(12), L.join(' '), r.toFixed(2)); if (r > 1.2) no(n + ' lengths ' + a.join(' | ')); };
for (const [id, r] of Object.entries(C.RULES)) { len(id, r.opts.map((o) => o[1])); len(id + ' why', r.why.map((o) => o[1])); const k = r.why.map((w) => w[0]); if (!k.includes('court') || !k.includes('off') || !k.includes('arg')) no(id + ' kinds'); if (r.why.some((w) => strip(w[2]).length < 60)) no(id + ' thin feedback'); }
len('whys', C.WHYS.map((w) => w[1])); len('transfer', C.TRANSFER.opts.map((w) => w[1]));
const K = {}; LIST.forEach((r) => { K[r[4]] = (K[r[4]] || 0) + 1; }); console.log('list', LIST.length, K); if (LIST.length !== 51 || K.said + K.item !== 5) no('list count');
for (const k of Object.keys(K)) if (!C.KINDS[k]) no('kind ' + k);
console.log('answers used', C.KNOW.map((k) => k.a).join(' '), '|', C.CLAIMS.map((k) => k.best).join(' '));
for (const s of Object.values(C.SRC)) if (!/^https:/.test(s.u)) no(s.u); if (/setInterval|hint/i.test(main)) no('timer or hint');
console.log(bad ? bad + ' problems' : 'all checks pass');
