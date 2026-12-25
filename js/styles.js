/* House E in two other styles. The rooms, sizes and furniture are those of version E (alt4.js). Only the outer walls' openings, the skin, the roof and the finishes change.
   HOUSE_GA: in the manner of Antoni Gaudí, with building methods of today. HOUSE_US: a classic American farmhouse. The 3D parts are in styles-scene.js. */
const [HOUSE_GA, HOUSE_US] = (() => {
  const E = HOUSE_ALT4, thick = w => Math.min(w.x1 - w.x0, w.y1 - w.y0) > .2, hz = w => w.x1 - w.x0 > w.y1 - w.y0, is = (w, x0, y0) => Math.abs(w.x0 - x0) < .01 && Math.abs(w.y0 - y0) < .01;
  const out = (w, k) => hz(w) ? (w.y0 < 3.5 ? [-1] : [1]) : w.x0 === 0 ? [-1] : w.x0 > 12 ? [1] : w.x0 === 5.6 && (k === 'first' || w.y0 > 9) ? [-1] : [1]; // outer side of each outer wall
  const parts = w => w.x0 === 5.6 && w.y0 === .3 && w.y1 > 13 ? [[.3, 3.2, 1], [3.2, 9.1, 0], [9.1, 13.18, 1]].map(([a, b, o]) => ({ ...w, y0: a, y1: b, plain: !o, ops: w.ops.filter(p => p.a >= a && p.b <= b) })) : [w]; // this wall is partly inside, partly outside
  const dress = (k, cm, op) => { const F = E[k]; return F.walls.filter(w => !(w.rail && k === 'first')).flatMap(parts).map(w => thick(w) && !w.plain ? { ...w, clad: out(w, k), cm, ops: w.ops.flatMap(p => op(p, w, k)) } : w); };
  // Gaudí: every opening ends in a soft arch, the tall ones in a parabola. Coloured glass in the arch
  const soft = (p, w, k) => {
    if (p.k === 'arch' && w.y0 === 0) return [[6.15, 8.1], [8.35, 10.25], [10.5, 12.45]].map(([a, b]) => ({ a, b, z0: 0, z1: 2.8, spring: 0, par: 1, k: 'arch' }));
    if (p.k === 'arch') return [{ ...p, spring: .9, z1: 2.75, par: 1 }]; if (!['win', 'slide', 'glassdoor'].includes(p.k)) return [p];
    const w0 = p.b - p.a, z1 = Math.min(p.z1 + (w0 > 3 ? .25 : .1), (k === 'first' ? (w.x0 < 5 ? 2.6 : 2.7) : 2.88), w.h - .1); return [{ ...p, z1, spring: Math.max(p.z0 + .25, z1 - Math.min(.95, w0 * (w0 > 3 ? .27 : .5))), tint: 1 }];
  };
  // America: white sashes with small panes, straight heads
  const panes = (p, w, k) => {
    if (p.k === 'arch') return w.y0 === 0 ? [{ ...p, a: 6.2, b: 12.4, z1: 2.55, spring: 2.545 }] : [{ ...p, z1: 2.45, spring: 2.445 }]; if (!['win', 'slide', 'glassdoor'].includes(p.k)) return [p];
    const w0 = p.b - p.a; return [{ ...p, mun: [Math.max(2, Math.round(w0 / .42)), p.z0 > .3 ? 4 : 5], sash: p.k === 'win' && p.z1 - p.z0 > 1 ? 1 : 0 }];
  };
  const flue = (id, k) => E[k].items.map(i => i.t !== 'stack' ? i : id === 'gaudi' ? { ...i, x0: -.42, y0: 1.25, x1: 0, y1: 2.0, h: 3.35 } : k === 'first' ? { ...i, y0: 1.31, y1: 1.94, h: 3.35 } : i); // the chimney keeps its place, the style gives it a new shape
  const base = (id, cm, op, extra) => ({ ...E, skin: id, loft: undefined, roof: undefined, ...extra,
    ground: { ...E.ground, base: id === 'gaudi' ? { bottom: -.6, top: LEN, left: 0, right: 13 } : { bottom: -1.4, top: LEN, left: -2.05, right: 13 }, box: id === 'gaudi' ? [-2, 15.2, -2.6, 15.4] : [-4, 15.2, -3.4, 15.4], items: flue(id, 'ground'), dims: E.ground.dims.flatMap(d => d[0] === 6.65 && d[2] === 11.95 ? id === 'gaudi' ? [[6.15, .15, 8.1, .15], [8.35, .15, 10.25, .15], [10.5, .15, 12.45, .15]] : [[6.2, .15, 12.4, .15]] : [d]), chains: { ...E.ground.chains, bottom: E.ground.chains.bottom.map(c => c.flatMap(v => v === 6.65 ? id === 'gaudi' ? [6.15, 8.1, 8.35, 10.25, 10.5] : [6.2] : v === 11.95 ? [id === 'gaudi' ? 12.45 : 12.4] : [v])) }, walls: dress('ground', cm, op).map(w => ({ ...w, nw: 0, ops: w.ops.map(p => p.k === 'front' && id === 'usa' ? { ...p, spring: p.z1 - .01 } : p) })), after: h => extra.plan(h, 'ground') }, first: { ...E.first, base: id === 'gaudi' ? { bottom: -.85, top: LEN, left: 0, right: 13 } : { bottom: 0, top: LEN, left: 0, right: 13 }, box: id === 'gaudi' ? [-2, 15.2, -2.9, 15.4] : [-2, 15.2, -2, 15.4], items: flue(id, 'first'), walls: dress('first', cm, op).map(w => ({ ...w, nw: 0 })), after: h => extra.plan(h, 'first') } });
  const circ = ({ X, Y, o, S }, x, y, r) => o.push(`<circle class="stcol" cx="${X(x)}" cy="${Y(y)}" r="${(r * S).toFixed(1)}"/>`), path = ({ X, Y, o }, pts, cls = 'stline') => o.push(`<path class="${cls}" d="M${pts.map(([x, y]) => `${X(x)} ${Y(y)}`).join('L')}"/>`), wave = (x0, x1, f, n = 60) => Array.from({ length: n + 1 }, (_, k) => { const x = x0 + (x1 - x0) * k / n; return f(x); });
  const GA = {
    ribs: [[6.02, -.28], [8.22, -.34], [10.38, -.34], [12.6, -.28]], // leaning columns in front of the veranda
    roofZ: (x, y) => { const u = Math.max(-1, Math.min(1, (x - 9.3) / 4.4)), c = Math.max(0, Math.cos(u * Math.PI / 2)); return 6.32 + (2.0 + .5 * Math.sin(y * .62 + .5) + .18 * Math.sin(y * 1.5)) * c ** .8 + .2 * Math.sin(y * 1.15 + (u > 0 ? 0 : 1.6)) * Math.abs(u) ** 3; },
    balc: x => -.62 - .2 * Math.sin((x - 6.2) * 1.25 + .4), // edge of the narrow balcony of the two bedrooms
    terr: (s, t) => { const L = 5.6 + 2.4, d = s * L, b = .05 + .17 * Math.sin(Math.PI * Math.min(1, t * 1.15)) + .06 * Math.sin(d * 2.1); return d < 5.6 - .4 ? [5.6 - d, .5 - b] : d > 5.6 + .4 ? [-b, .5 + d - 5.6] : (() => { const a = (d - 5.2) / .8 * Math.PI / 2, r = .4; return [r - Math.sin(a) * (r + b), .5 + r - Math.cos(a) * (r + b)]; })(); },
    plan: (h, k) => {
      if (k === 'ground') { GA.ribs.forEach(([x, y]) => circ(h, x, y, .2)); path(h, wave(3.9, 13.4, x => [x, -1.2 + .12 * Math.sin(x * 1.6)], 2).slice(0, 0).concat([[0, 0]]).slice(0, 0)); }
      else { path(h, wave(6.2, 12.4, x => [x, GA.balc(x)]).concat([[12.4, 0], [6.2, 0], [6.2, GA.balc(6.2)]])); path(h, Array.from({ length: 61 }, (_, i) => GA.terr(i / 60, .5))); }
    },
  };
  const US = {
    porch: [[-2.0, 5.7, .02, 10.6], [-.3, -1.35, 5.6, .5]], posts: [[-1.85, 5.85], [-1.85, 7.35], [-1.85, 9.0], [-1.85, 10.45], [-.15, -1.2], [1.75, -1.2], [3.6, -1.2], [5.45, -1.2], [6.05, -.12], [8.25, -.12], [10.35, -.12], [12.55, -.12]],
    plan: (h, k) => { if (k === 'ground') { US.porch.forEach(r => path(h, [[r[0], r[1]], [r[2], r[1]], [r[2], r[3]], [r[0], r[3]], [r[0], r[1]]])); US.posts.forEach(([x, y]) => circ(h, x, y, .11)); } else path(h, [[0, 2.9], [0, .5], [5.6, .5], [5.6, 2.9]]); },
  };
  return [base('gaudi', 'gskin', soft, GA), base('usa', 'siding', panes, { ...US, frame: 'white' })];
})();
HOUSE_GA.ground.after = h => HOUSE_GA.ribs.forEach(([x, y]) => h.o.push(`<circle class="stcol" cx="${h.X(x)}" cy="${h.Y(y)}" r="${(.2 * h.S).toFixed(1)}"/>`));
