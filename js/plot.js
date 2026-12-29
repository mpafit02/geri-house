/* The real plot: shape, road side and north. Metres from the north-west corner, x to the east and y to the north.
   Only the shape is kept here. The parcel number and the exact place are left out on purpose. */
const PLOT = { pts: [[0, 0], [42.98, -.07], [44.05, -42.91], [47.47, -85.61], [16.33, -82.46]], area: 3038, sides: [43.0, 42.9, 42.8, 31.3, 84.1], lat: 35.1, lon: 33.43 };
// cx, cy: where the model's own zero point sits, measured from the north-west corner. The pool side of every house then looks south
const plotAt = (cx, cy, o = {}) => {
  const P = PLOT.pts.map(([x, y]) => [+(x - cx).toFixed(2), +(y + cy).toFixed(2)]), on = (a, b, y) => a[0] + (b[0] - a[0]) * (y - a[1]) / (b[1] - a[1]);
  const west = y => on(P[0], P[4], y), east = y => y > P[2][1] ? on(P[1], P[2], y) : on(P[2], P[3], y);
  return { poly: P, real: 1, west, east, north: x => P[0][1] + (P[1][1] - P[0][1]) * (x - P[0][0]) / (P[1][0] - P[0][0]), south: x => P[4][1] + (P[3][1] - P[4][1]) * (x - P[4][0]) / (P[3][0] - P[4][0]), clip: ([, y0, x1, y1]) => [[west(y0), y0], [x1, y0], [x1, y1], [west(y1), y1]], box: [Math.min(...P.map(p => p[0])), Math.min(...P.map(p => p[1])), Math.max(...P.map(p => p[0])), Math.max(...P.map(p => p[1]))], garden: -30, ...o };
};
// a plain rectangle, for the two designs that are too large for this plot (D and F)
const plotRect = ([a, b, c, d]) => ({ poly: [[a, d], [c, d], [c, (b + d) / 2], [c, b], [a, b]], real: 0, west: () => a, east: () => c, north: () => d, south: () => b, clip: r => [[a, r[1]], [r[2], r[1]], [r[2], r[3]], [a, r[3]]], box: [a, b, c, d], garden: b });
const plotZone = (E, m = .7) => { const L = []; for (let y = E.box[1] + m; y < E.box[3] - m; y += 3) { const z = Math.min(y + 3, E.box[3] - m), a = Math.max(E.west(y), E.west(z)) + m, b = Math.min(E.east(y), E.east(z)) - m; L.push([a, y, b, z]); } return L; };
const plotTrees = (E, front) => [...[12.5, 5.2, -4.5, -13.5, -22].map((y, i) => [E.east(y) - 2.3, y, [1.5, 1.7, 1.6, 1.9, 1.8][i]]), ...[2.4, -13.5, -23].map((y, i) => [E.west(y) + 2.4, y, [1.5, 1.7, 1.8][i]]), ...[[1.5, -21.5, 1.9], [8.5, -25.5, 1.7], [15.5, -20.5, 2.0]], ...front].map(q => q.map(v => +v.toFixed(2)));
const plotOrchard = E => { const L = []; if (E.real) for (let y = E.garden - 4.5, r = 0; y > E.south(12) + 3; y -= 7.2, r++) for (let x = E.west(y) + 4 + (r % 2) * 2.5; x < E.east(y) - 3; x += 7.4) L.push([x, y, 1.55 + ((r * 5 + L.length * 3) % 4) * .1]); return L; };
const inPlot = (E, x, y, m = 0) => x > E.west(y) + m && x < E.east(y) - m && y < E.north(x) - m && y > E.south(x) + m;

/* Where the sun stands over Geri: day of the year and clock time in Cyprus (summer time from late March to late October). Angles in radians, az from north to the east */
function sunAt(day, hour) {
  const summer = day >= 87 && day < 304, u = hour - (summer ? 3 : 2), g = 2 * Math.PI / 365 * (day - 1 + (u - 12) / 24), c = Math.cos, s = Math.sin, eq = 229.18 * (.000075 + .001868 * c(g) - .032077 * s(g) - .014615 * c(2 * g) - .040849 * s(2 * g)), d = .006918 - .399912 * c(g) + .070257 * s(g) - .006758 * c(2 * g) + .000907 * s(2 * g) - .002697 * c(3 * g) + .00148 * s(3 * g);
  const h = ((u * 60 + eq + 4 * PLOT.lon) / 4 - 180) * Math.PI / 180, f = PLOT.lat * Math.PI / 180, z = s(f) * s(d) + c(f) * c(d) * c(h), x = -c(d) * s(h), y = c(f) * s(d) - s(f) * c(d) * c(h), alt = Math.asin(z), az = (Math.atan2(x, y) + 2 * Math.PI) % (2 * Math.PI);
  return { alt, az, dir: [x, y, z], summer }; // dir points to the sun: east, north, up
}
const sunDay = n => { const L = [31, 28, 31, 30, 31, 30, 31, 31, 30, 31, 30, 31], M = ['January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September', 'October', 'November', 'December']; let m = 0, d = Math.round(n); while (d > L[m]) d -= L[m++]; return { d, m, t: `${d} ${M[m]}` }; };
const sunTimes = day => { let a = 0, b = 0; for (let h = 3; h < 22; h += 1 / 60) { const up = sunAt(day, h).alt > -.0145; if (up && !a) a = h; if (up) b = h; } return [a, b]; };

/* Site plan parts that every version shares: the plot, the road, north, sizes of the sides */
function plotSVG(E, { X, Y, s, o, t, r1 }) {
  const P = E.poly, pt = p => `${X(p[0])} ${Y(p[1])}`;
  if (E.real) { const d = [P[4][0] - P[0][0], P[4][1] - P[0][1]], L = Math.hypot(...d), u = [d[0] / L, d[1] / L], n = [-u[1], u[0]].map(v => -v), q = (k, w) => [P[0][0] + u[0] * k + n[0] * w, P[0][1] + u[1] * k + n[1] * w]; o.push(`<path class="road" d="M${[q(-2, .9), q(L + 2, .9), q(L + 2, 5.6), q(-2, 5.6)].map(pt).join('L')}Z"/>`); }
  o.push(`<path class="lawn" d="M${P.map(pt).join('L')}Z"/>`);
  if (E.real) { const g = E.garden; o.push(`<path class="dry" d="M${[[E.west(g), g], [E.east(g), g], ...(g > P[2][1] ? [P[2]] : []), P[3], P[4]].map(pt).join('L')}Z"/>`); }
  o.push(`<path class="edge" d="M${P.map(pt).join('L')}Z"/>`);
}
function plotMarks(E, { X, Y, s, o, t }) {
  const P = E.poly; if (!E.real) return; const lab = (a, b, v, w) => { const m = [(a[0] + b[0]) / 2, (a[1] + b[1]) / 2], ang = -Math.atan2(b[1] - a[1], b[0] - a[0]) * 180 / Math.PI, f = ang > 90 || ang < -90 ? ang + 180 : ang, L = Math.hypot(b[0] - a[0], b[1] - a[1]), nx = (b[1] - a[1]) / L * w, ny = -(b[0] - a[0]) / L * w; t(m[0] + nx, m[1] + ny, v, 'side', `transform="rotate(${f.toFixed(1)} ${X(m[0] + nx)} ${Y(m[1] + ny)})"`); };
  lab(P[1], P[0], '43.0 m', .9); lab(P[2], P[1], '42.9 m', 1.0); lab(P[3], P[2], '42.8 m', 1.0); lab(P[4], P[3], '31.3 m', 1.5); lab(P[0], P[4], 'Road side, 84.1 m', 3.3);
  plotOrchard(E).forEach(([x, y, r]) => o.push(`<circle class="fl stone" style="stroke:var(--mute)" cx="${X(x)}" cy="${Y(y)}" r="${(r * s).toFixed(1)}"/>`)); const x = E.poly[4][0] - 13.6, y = E.poly[4][1] + 7; o.push(`<circle class="north" cx="${X(x)}" cy="${Y(y)}" r="${3 * s}"/><path class="nfill" d="M${X(x)} ${Y(y + 2.6)}L${X(x + 1)} ${Y(y - 1.6)}L${X(x)} ${Y(y - .8)}L${X(x - 1)} ${Y(y - 1.6)}Z"/>`); t(x, y + 3.4, 'North', 'side');
}

/* 3D parts: land with a hole for the plot, road, walls and fence along the real edges, dry trees at the far end */
function plotScene(E, k) {
  const { THREE, M, FL, Batch, group, holes = [], far = 230, land, olive, cyp, gaps = [], low = -.06, lawn = -.03 } = k, P = E.poly, mat = (m, pts, hs, z, sh = 1) => {
    const S = new THREE.Shape(pts.map(p => new THREE.Vector2(...p))); hs.forEach(h => S.holes.push(new THREE.Path(h.map(p => new THREE.Vector2(...p))))); const g = new THREE.ShapeGeometry(S), p = g.attributes.position, u = g.attributes.uv; for (let i = 0; i < p.count; i++) u.setXY(i, p.getX(i), p.getY(i)); g.rotateX(-Math.PI / 2); g.translate(0, z, 0); const me = new THREE.Mesh(g, m); me.receiveShadow = !!sh; return me;
  }, box = r => [[r[0], r[1]], [r[2], r[1]], [r[2], r[3]], [r[0], r[3]]];
  const out = { mat, box, far: () => mat(land, [[-far, -far], [far, -far], [far, far], [-far, far]], [P], low), whole: () => mat(FL.lawn, P, [], low + .01), lawn: () => { const g = new THREE.Group(), d = E.garden; if (!E.real) { g.add(mat(FL.lawn, P, holes.map(box), lawn)); return g; }
    g.add(mat(FL.lawn, [P[0], P[1], [E.east(d), d], [E.west(d), d]], holes.map(box), lawn), mat(land, [[E.west(d), d], [E.east(d), d], ...(d > P[2][1] ? [P[2]] : []), P[3], P[4]], [], lawn - .005)); return g; } };
  const seg = (B, m, a, b, t, z0, z1) => { const L = Math.hypot(b[0] - a[0], b[1] - a[1]), g = new THREE.BoxGeometry(L, z1 - z0, t); g.rotateY(Math.atan2(b[1] - a[1], b[0] - a[0])); g.translate((a[0] + b[0]) / 2, (z0 + z1) / 2, -(a[1] + b[1]) / 2); B.add(m, g); };
  out.edges = B => { // road side: wall with piers at the openings as far as the garden goes, mesh fence on the rest
    const W = y => [E.west(y) + .15, y], top = E.poly[0][1], end = E.garden; let c = top; [...gaps].sort((a, b) => b[1] - a[1]).forEach(([a, b]) => { if (c - b > .1) { seg(B, M.plaster, W(c), W(b), .22, 0, 1.6); seg(B, M.travertine || M.stonetop, W(c), W(b), .3, 1.6, 1.65); } [a, b].forEach(y => { const [x] = W(y); B.box(M.ashlar || M.rubble, x - .28, y - .25, 0, x + .28, y + .25, 2.0); }); c = a; }); seg(B, M.plaster, W(c), W(end), .22, 0, 1.6); seg(B, M.travertine || M.stonetop, W(c), W(end), .3, 1.6, 1.65);
    const run = (a, b) => { const L = Math.hypot(b[0] - a[0], b[1] - a[1]), n = Math.round(L / 3); if (!n) return; for (let i = 0; i <= n; i++) { const x = a[0] + (b[0] - a[0]) * i / n, y = a[1] + (b[1] - a[1]) * i / n; B.cyl(M.hood, x, y, 0, 1.8, .025, .025, 6); } for (let z = .15; z < 1.8; z += .33) B.rod(M.hood, [a[0], a[1], z], [b[0], b[1], z], .007, 4); }, i = .12, Q = [[P[0][0] + i, P[0][1] - i], [P[1][0] - i, P[1][1] - i], [P[2][0] - i, P[2][1]], [P[3][0] - i, P[3][1] + i], [P[4][0] + i, P[4][1] + i]];
    run(Q[0], Q[1]); run(Q[1], Q[2]); run(Q[2], Q[3]); run(Q[3], Q[4]); run(Q[4], [E.west(end) + i, end]);
    const d = [P[4][0] - P[0][0], P[4][1] - P[0][1]], L = Math.hypot(...d), u = [d[0] / L, d[1] / L], n = [u[1], -u[0]], q = (v, w) => [P[0][0] + u[0] * v + n[0] * w, P[0][1] + u[1] * v + n[1] * w]; if (!M.roadm) M.roadm = new THREE.MeshStandardMaterial({ color: new THREE.Color('#8f8a80').convertSRGBToLinear(), roughness: 1 }); return mat(M.roadm, [q(-130, .5), q(L + 110, .5), q(L + 110, 5.6), q(-130, 5.6)], [], -.04);
  };
  out.orchard = B => plotOrchard(E).forEach(q => olive(B, ...q));
  out.row = (B, step = 1.75, h = () => 4.6) => { if (!cyp) return; for (let y = E.poly[1][1] - 1.4; y > E.garden; y -= step) cyp(E.east(y) - 1.0, y, h()); };
  return out;
}
