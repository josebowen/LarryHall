// Pre-projects the state outlines (US Census via us-atlas) and every place on the maps. Run from a folder with us-atlas, topojson-client, topojson-simplify and d3-geo installed.
import { readFileSync, writeFileSync } from 'node:fs';
const topo = JSON.parse(readFileSync(process.argv[2] + '/node_modules/us-atlas/states-10m.json'));
import { createRequire } from 'node:module'; const req = createRequire(process.argv[2] + '/x.js');
const tc = req('topojson-client'), ts = req('topojson-simplify'), d3 = await import(process.argv[2] + '/node_modules/d3-geo/dist/d3-geo.mjs');
const list = JSON.parse(readFileSync('data/list.json'));
const make = (box, W, H, minw, only) => {
  const t = ts.simplify(ts.presimplify(topo), minw); const fc = tc.feature(t, t.objects.states); fc.features = fc.features.filter((f) => only.includes(f.properties.name));
  const p = d3.geoConicEqualArea().rotate([-(box[0] + box[2]) / -2 * -1, 0]).parallels([37, 43]);
  p.rotate([-(box[0] + box[2]) / 2, 0]);
  p.fitExtent([[0, 0], [W, H]], { type: 'MultiPoint', coordinates: [[box[0], box[1]], [box[2], box[1]], [box[0], box[3]], [box[2], box[3]]] });
  p.clipExtent([[-40, -40], [W + 40, H + 40]]); const path = d3.geoPath(p).digits(1);
  return { W, H, states: fc.features.map((f) => [f.properties.name, path(f), path.centroid(f).map((x) => +x.toFixed(0))]), at: (la, lo) => p([lo, la]).map((x) => +x.toFixed(1)) };
};
const wide = make([-97.5, 32, -74.5, 45.6], 1000, 700, 0.0012, ['Illinois', 'Indiana', 'Ohio', 'Michigan', 'Wisconsin', 'Kentucky', 'Missouri', 'Iowa', 'Tennessee', 'Georgia', 'Pennsylvania', 'Virginia', 'West Virginia', 'Kansas', 'Alabama', 'North Carolina', 'South Carolina', 'Minnesota', 'Arkansas', 'Mississippi', 'Nebraska', 'Maryland', 'New York', 'Oklahoma', 'South Dakota', 'Delaware', 'New Jersey', 'District of Columbia']);
const near = make([-88.6, 39.3, -84.7, 41.3], 1000, 620, 0.00005, ['Illinois', 'Indiana', 'Ohio', 'Michigan', 'Wisconsin']);
const places = { Wabash: [40.798, -85.821], Marion: [40.558, -85.659], 'Gas City': [40.487, -85.613], Georgetown: [39.975, -87.636], Perrysville: [40.052, -87.436], Logansport: [40.754, -86.357], Indianapolis: [39.768, -86.158] };
const o = { wide: { W: 1000, H: 700, states: wide.states, pts: list.map((r) => (r[6] == null ? null : wide.at(r[6], r[7]))) }, near: { W: 1000, H: 620, states: near.states, pts: Object.fromEntries(Object.entries(places).map(([k, v]) => [k, near.at(...v)])) } };
writeFileSync('src/geo.js', 'export const GEO = ' + JSON.stringify(o) + ';\nexport const LIST = ' + JSON.stringify(list.map((r) => r.slice(0, 6))) + ';\n');
const c = {}; list.forEach((r) => { c[r[4]] = (c[r[4]] || 0) + 1; }); console.log(list.length, c, o.near.pts, readFileSync('src/geo.js').length);
