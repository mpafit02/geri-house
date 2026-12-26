/* Version F3: version F2 without the olive court. The study moves downstairs into that space, the old study becomes a store room,
   the kitchen gets slit windows and cupboards on all sides, and the laundry with its drying terrace sits at the landing. Everything not listed here comes from version F2. */
Object.assign(PARTS_D, {
  kslit(w, d, b, c, i) { // long worktop under a slit window: dishwasher, sink, two rows of cupboards above
    b(.02, 0, w - .02, d - .07, 0, .09, 'black'); b(0, 0, w, d - .02, .09, .87, 'fronts', 1); const n = Math.round(w / .6), q = w / n; for (let k = 1; k < n; k++) b(k * q - .003, d - .021, k * q + .003, d - .015, .1, .84, 'black'); b(0, d - .021, w, d - .015, .835, .85, 'brass');
    b(0, 0, w, d, .87, .91, 'calacatta'); b(0, 0, w, .012, .91, 1.0, 'calacatta'); const e = i.e || .55; b(0, 0, e, .012, 1.0, 1.5, 'calacatta'); b(w - e, 0, w, .012, 1.0, 1.5, 'calacatta'); const u = w * .5; b(u - .38, .14, u + .38, d - .13, .905, .914, 'steel', 1); c(u, .09, .013, .91, 1.22, 'brass'); b(u - .01, .09, u + .01, .3, 1.2, 1.22, 'brass'); b(u + .62, d - .018, u + 1.2, d - .012, .79, .82, 'screen');
    b(0, 0, w, .38, 1.5, 3.36, 'oak', 1); for (let k = 1; k < n; k++) b(k * q - .003, .38, k * q + .003, .384, 1.51, 3.34, 'walnut'); b(0, .38, w, .385, 2.44, 2.455, 'walnut'); b(.02, .3, w - .02, .33, 1.488, 1.5, 'led'); c(w * .14, .2, .06, .91, 1.13, 'clay', 0); [0, 1, 2].forEach(k => c(w * .86 + k * .1, .16, .035, .91, 1.05 + k * .03, 'cushion', 0)); b(w * .27, .16, w * .27 + .36, .2, .91, 1.2, 'walnut');
  },
  khob(w, d, b, c) { // hob with a hood built into the cupboards
    b(.02, 0, w - .02, d - .07, 0, .09, 'black'); b(0, 0, w, d - .02, .09, .87, 'fronts', 1); [1, 2].forEach(k => b(k * w / 3 - .003, d - .021, k * w / 3 + .003, d - .015, .1, .84, 'black')); b(w / 3, d - .021, w * 2 / 3, d - .015, .47, .476, 'black'); b(0, d - .021, w, d - .015, .835, .85, 'brass'); b(0, 0, w, d, .87, .91, 'calacatta'); b(0, 0, w, .012, .91, 1.62, 'calacatta');
    b(w / 2 - .4, .1, w / 2 + .4, d - .08, .91, .916, 'screen', 1); [[-.2, .24], [.2, .24], [-.2, .46], [.2, .46]].forEach(([a, v]) => c(w / 2 + a, v, .085, .916, .918, 'grey', 0)); c(w / 2 - .2, .24, .1, .92, 1.03, 'steel', 0); c(w * .1, .16, .045, .91, 1.14, 'bot1', 0); c(w * .16, .14, .035, .91, 1.1, 'clay', 0);
    b(0, 0, w, .38, 1.62, 3.36, 'oak', 1); b(w / 2 - .42, .02, w / 2 + .42, .42, 1.585, 1.63, 'steel'); [w / 2 - .42, w / 2 + .42].forEach(u => b(u - .003, .38, u + .003, .384, 1.63, 3.34, 'walnut')); b(0, .38, w, .385, 2.44, 2.455, 'walnut'); [[.02, w / 2 - .45], [w / 2 + .45, w - .02]].forEach(([p, q]) => b(p, .3, q, .33, 1.608, 1.62, 'led'));
  },
  kovens(w, d, b) { // oven, steam oven and coffee machine at hand height, cupboards above and drawers below
    b(0, 0, w, d, 0, 3.36, 'walnut', 1); [[.68, 1.27], [1.31, 1.76], [1.8, 2.2]].forEach(([p, q], k) => { b(.02, d, w - .02, d + .014, p, q, 'screen'); if (k < 2) b(.07, d + .014, w - .07, d + .034, q - .08, q - .062, 'steel'); else b(w / 2 - .1, d, w / 2 + .1, d + .016, p + .08, p + .24, 'steel'); }); [.38, .64, 2.24, 2.44].forEach(z => b(0, d, w, d + .003, z, z + .006, 'black')); b(w / 2 - .12, d, w / 2 + .12, d + .02, .54, .555, 'brass');
  },
  kcold(w, d, b) { // full-height fridge and freezer side by side behind matching doors
    b(0, 0, w, d, 0, 3.36, 'walnut', 1); b(w / 2 - .004, d, w / 2 + .004, d + .004, .08, 3.34, 'black', 1); b(0, d, w, d + .004, 2.2, 2.208, 'black'); b(0, d - .01, w, d + .003, 0, .08, 'black'); [w / 2 - .09, w / 2 + .07].forEach(u => b(u, d, u + .02, d + .045, .75, 1.75, 'brass')); b(w * .22, d, w * .22 + .18, d + .004, 1.32, 1.44, 'screen'); b(w / 2 + .3, d, w / 2 + .48, d + .004, 1.1, 1.42, 'screen');
  },
  kshal(w, d, b, c) { // shallow larder on the end wall: lit shelves in the middle, doors below and above. Its ends stand in the two corners
    const p = .65, q = w - .65; b(0, 0, w, .02, 0, 3.36, 'oak', 1); b(p, 0, q, d, 0, .9, 'fronts', 1); b(p, 0, q, d, 2.2, 3.36, 'fronts', 1); [p, q - .03].forEach(u => b(u, 0, u + .03, d, .9, 2.2, 'oak')); b(p, 0, q, d + .01, .88, .91, 'calacatta'); [1, 2].forEach(k => { const u = p + k * (q - p) / 3; b(u - .003, d, u + .003, d + .004, .08, .86, 'black'); b(u - .003, d, u + .003, d + .004, 2.22, 3.34, 'black'); });
    b(p, d - .01, q, d + .003, 0, .08, 'black'); [1.32, 1.76].forEach(z => { b(p + .03, .02, q - .03, d - .03, z, z + .025, 'oak'); b(p + .04, .03, q - .04, .05, z - .012, z, 'led'); }); b(p + .04, .03, q - .04, .05, 2.188, 2.2, 'led');
    [.91, 1.345, 1.785].forEach((z, r) => { for (let k = 0; k < 8; k++) c(p + .12 + k * .155, .17, .045 + ((k + r) % 3) * .008, z, z + .13 + ((k * 2 + r) % 4) * .035, ['cushion', 'clay', 'bot1', 'velvet'][(k + r) % 4], 0); });
  },
  coats(w, d, b) { // open coat rail with a bench and shoes, instead of a cloak room
    b(0, 0, w, .03, 0, 2.45, 'oak', 1); [0, w - .03].forEach(u => b(u, 0, u + .03, d, 0, 2.45, 'oak', 1)); b(0, 0, w, d, 2.05, 2.08, 'oak'); b(0, 0, w, d, 2.42, 2.45, 'oak'); b(.03, .02, w - .03, d - .02, .42, .46, 'oak', 1); b(.04, .06, w - .04, d - .04, .46, .52, 'velvet'); b(.03, .04, w - .03, d - .06, .16, .18, 'oak'); b(.05, .04, w - .05, .06, 2.035, 2.05, 'led'); b(.04, .26, w - .04, .285, 1.94, 1.965, 'brass');
    const n = Math.floor((w - .2) / .11), K = ['black', 'cushion', 'clay', 'grey', 'velvet', 'walnut']; for (let k = 0; k < n; k++) b(.1 + k * .11, .1, .16 + k * .11, .46, 1.0 - (k % 3) * .09, 1.9, K[k % 6], 1);
    [0, 1].forEach(r => { for (let k = 0; k < 3; k++) { const u = .08 + k * (w - .16) / 3, z = r ? .18 : 0; b(u, .16, u + .09, .44, z, z + .09, K[(k + r) % 6], 1); b(u + .11, .16, u + .2, .44, z, z + .09, K[(k + r) % 6], 1); } }); [[.08, .4, 'cushion'], [.44, .74, 'clay']].forEach(([p, q, m]) => b(p, .08, q, d - .1, 2.08, 2.3, m, 1));
  },
  kpull(w, d, b) { b(0, 0, w, d, 0, 3.36, 'fronts', 1); b(w / 2 - .003, d, w / 2 + .003, d + .004, .08, 3.34, 'black', 1); b(0, d, w, d + .004, 2.44, 2.448, 'black'); b(0, d - .01, w, d + .003, 0, .08, 'black'); [w / 2 - .06, w / 2 + .045].forEach(u => b(u, d, u + .015, d + .035, .85, 1.55, 'brass')); },
  lcup(w, d, b, c) { // laundry behind folding doors: dryer on the washing machine, and a sink with a worktop beside them
    const m = w * .52; b(0, 0, w, .015, 0, 2.3, 'cushion', 1); b(m, 0, m + .025, d - .02, 0, 2.3, 'oak', 1); b(0, 0, w, d - .02, 2.28, 2.3, 'oak');
    [[.02, .86, 'screen'], [.88, 1.72, 'grey']].forEach(([z, t, k]) => { b(.01, .03, m - .01, d - .04, z, t, 'white', 1); b(.05, d - .041, m - .05, d - .034, t - .12, t - .03, 'cushion'); b(.32, d - .035, m - .06, d - .03, t - .1, t - .05, 'screen'); const a = m / 2, y = z + .36; [[.2, .03], [.23, .02], [.2, -.0]].forEach(([q, e], n) => { if (n < 2) for (let i = 0; i < 64; i++) { const h = Math.sqrt(1 - ((i + .5) / 32 - 1) ** 2) * q, v = y - q + (i + .5) * q / 32; b(a - h, d - .04, a + h, d - .012 - e * .4, v - q / 64, v + q / 64, n ? 'steel' : k); } }); });
    b(.02, .03, m - .01, d - .04, 1.76, 2.26, 'oak'); b(m + .025, .02, w - .01, d - .04, .08, .87, 'fronts', 1); b(m + .025, 0, w, d - .02, .87, .91, 'calacatta', 1); const u = (m + w) / 2; b(u - .2, .14, u + .2, d - .16, .905, .914, 'steel', 1); c(u, .08, .013, .91, 1.2, 'brass'); b(u - .01, .08, u + .01, .26, 1.18, 1.2, 'brass'); b(m + .025, 0, w - .01, .34, 1.5, 2.26, 'oak'); b(m + .04, .28, w - .03, .31, 1.488, 1.5, 'led'); [0, 1].forEach(k => b(m + .06 + k * .13, .04, m + .15 + k * .13, .13, .91, 1.13 + k * .03, k ? 'velvet' : 'cushion'));
    [[-.03, 0], [-.065, -.035], [w, w + .03], [w + .035, w + .065]].forEach(([p, q]) => b(p, d + .125, q, d + .43, .03, 2.27, 'oak')); // doors folded back
  },
  buffet(w, d, b, c) { // low sideboard with two lamps
    b(.12, .06, w - .12, d - .06, 0, .16, 'black'); b(0, 0, w, d, .16, .76, 'walnut', 1); for (let u = .02; u < w - .03; u += .05) b(u, d, u + .028, d + .014, .18, .74, 'walnut'); b(-.01, 0, w + .01, d + .02, .76, .79, 'calacatta'); [.26, w - .26].forEach(u => { c(u, d / 2, .075, .79, .82, 'brass', 0); c(u, d / 2, .016, .82, 1.1, 'brass', 0); c(u, d / 2, .13, 1.08, 1.34, 'lamp', 0); }); c(w * .36, d * .55, .16, .79, .86, 'clay', 0); b(w * .62, .1, w * .62 + .34, d - .08, .79, .83, 'b1'); b(w * .62 + .03, .12, w * .62 + .3, d - .1, .83, .86, 'b6');
  },
});
const HOUSE_F3 = (() => {
  const A = HOUSE_F2, g = A.ground, f = A.first, G = 3.4, U = 3.1, LOW = A.loft.low, st = (w, ...e) => ({ ...w, clad: e, cm: 'ashlar' }), I = (t, x0, y0, x1, y1, d = 's', o = {}) => ({ t, x0, y0, x1, y1, f: d, ...o }), dr = (a, b, hinge = 'a', side = 1, z1 = 2.4) => ({ ...door(a, b, hinge, side), z1 }), rail = (a, b, c, d, h = 1.05) => ({ ...W(a, b, c, d, [], h), rail: 1 }), R = (n, r, k, at, o = {}) => ({ n, r, f: k, at, ...o });
  const swap = (list, map) => { const used = new Set(), out = list.flatMap(w => { const k = [w.x0, w.y0, w.x1, w.y1].join(); if (!(k in map)) return w; used.add(k); return map[k]; }); Object.keys(map).forEach(k => { if (!used.has(k)) throw Error('no wall ' + k); }); return out; };
  const li = (k, x0, y0, x1, y1, z, n) => ({ k, p: [x0, y0, x1, y1], z, n }), ring = (n, [x0, y0, x1, y1], z, e = .28) => [li('cove', x0 + e, y0 + e, x1 - e, y0 + e, z, n), li('cove', x1 - e, y0 + e, x1 - e, y1 - e, z, n), li('cove', x0 + e, y1 - e, x1 - e, y1 - e, z, n), li('cove', x0 + e, y0 + e, x0 + e, y1 - e, z, n)];
  const office = [9.67, 7.22, 12.3, 10.0], room = (list, n, o) => list.map(r => r.n === n ? { ...r, ...o } : r), hall = [8.02, 7.16, 9.55, 10.3], moved = v => v === 8.12 ? 8.02 : v; // the landing is 0.10 m narrower than in F2, to stay below 300 m²
  const side = { a: 6.1, b: 7.02, z0: 0, z1: 2.4, k: 'door', hinge: 'a', side: 1 };
  return {
    ...A, v8: 1, grid: { ...A.grid, dry: null, hall, Kn: 10.0, office, lcup: [9.67, 7.22, 11.09, 7.96], plan: 'version F3' },
    ground: {
      ...g, draw: h => { g.draw({ ...h, line: (x, ...a) => x === -1.5 || h.line(x, ...a), rect: (q, c) => h.rect(q === A.grid.hall ? hall : q, c) }); h.text(h.X(6.05), h.Y(7.2), 'Coats', 'nm s'); },
      walls: swap(g.walls, {
        '0,0,6.8,0.3': st(W(0, 0, 6.8, .3, [{ a: 1.15, b: 2.1, z0: 0, z1: 2.5, k: 'glassdoor', hinge: 'a', side: -1 }, slide(3.6, 6.3, 2.9)], G), -1),
        '0,0.3,0.3,10.3': st(W(0, .3, .3, 10.3, [win(.6, 4.3, 1.03, 1.42), side, win(8.3, 9.3, 1.6, 2.5)], G), -1),
        '0.3,5.9,6.75,6.02': W(.3, 5.9, 6.75, 6.02, [], G), '4.6,7.22,4.72,8.12': W(5.05, 7.22, 5.17, 8.12, [], G),
        '0.3,7.1,6.75,7.22': W(.3, 7.1, 5.17, 7.22, [{ a: 1.5, b: 2.4, z0: 0, z1: 2.6, k: 'door', hinge: 'a', side: 1 }, { a: 3.5, b: 4.3, z0: 0, z1: 2.4, k: 'door', hinge: 'b', side: 1 }], G),
        '9.67,10.3,12.3,10.6': st(W(9.67, 10.0, 12.3, 10.3, [win(10.05, 11.95, .78, 2.7)], G), 1),
        '12.3,5.9,12.45,10.3': W(12.3, 5.9, 12.45, 10.3, [gap(6.12, 7.02, 2.8)], G),
        '9.55,7.1,9.67,10.3': W(9.55, 7.1, 9.67, 10.3, [], G), '9.67,7.1,12.3,7.22': W(9.67, 7.1, 12.3, 7.22, [slide(10.2, 11.8, 2.7)], G),
      }),
      rooms: [['Dining', { src: 'Island and table in one line, seats eleven. A low sideboard with a large painting stands in place of the wine wall' }], ['Kitchen', { at: [1.62, 1.95], src: 'Behind the wood and mirror door. Cupboards up to the ceiling on all four sides, and a slit window over the worktop' }], ['Guest WC', { r: [2.72, 7.22, 5.05, 8.12], at: [3.85, 7.45], txt: ['2.1 m²'], src: 'Off the side hall' }], ['Side hall', { at: [3.2, 6.55], fr: [[.3, 6.02, 6.75, 7.1], [5.17, 7.1, 6.75, 8.12]], a: 8.6, txt: ['8.6 m²'], src: 'Everyday entrance from the garage, with an open place for coats and shoes' }], ['Garden passage', { src: 'Leads to the study, the guest bedroom, the gym and the shower room' }]]
        .reduce((q, [n, o]) => room(q, n, o), g.rooms).filter(r => r.n !== 'Cloaks').map(r => r.n === 'Olive court' ? R('Study', office, 'wood', [10.98, 8.3], { fx: 'oak', small: 1, src: 'By the front door, so visitors do not walk through the house. Library, figure display and a desk at the window' }) : r),
      items: [...g.items.filter(i => !(i.t === 'winewall' || (i.x1 <= 2.95 && i.y1 <= 5.9 && ['tallwall', 'counter'].includes(i.t)) || (i.t === 'ward' && i.x0 === 4.8) || (i.t === 'vanity' && i.x0 === 4.1))),
        I('kslit', .3, .3, .95, 4.6, 'e', { e: .28 }), I('kpull', .3, 4.6, .95, 5.55, 'e'), I('kshal', .3, 5.55, 2.95, 5.9, 's'), I('kcold', 2.3, 3.95, 2.95, 5.55, 'w'), I('khob', 2.3, 2.6, 2.95, 3.95, 'w'), I('kovens', 2.3, .3, 2.95, .92, 'w'), I('kpull', 2.3, .92, 2.95, 1.14, 'w'),
        I('vanity', 4.55, 7.3, 5.05, 8.05, 'w', { n: 1 }), I('ward', 5.17, 7.54, 5.9, 8.12, 's'), I('coats', 5.9, 7.54, 6.75, 8.12, 's'), I('mirror', 5.4, 6.02, 6.4, 6.06, 'n', { h: 2.3 }),
        I('buffet', 3.45, 5.45, 6.55, 5.88, 's'), I('art', 4.0, 5.86, 6.0, 5.9, 's', { z: 1.45, h: 1.35, n: 2 }), I('mirror', 9.51, 7.6, 9.55, 9.3, 'w', { h: 2.6 }),
        I('library', 9.67, 7.3, 10.02, 9.15, 'e'), I('display', 11.95, 7.3, 12.3, 9.15, 'w'), I('desk', 10.15, 9.3, 11.85, 10.0, 's', { c: 'black' }), I('arm', 10.7, 8.62, 11.3, 9.22, 'n', { c: 'white' }), I('ward', 2.05, 8.2, 2.6, 9.4, 'w')],
      dims: [...g.dims.filter(d => !['4.9,5.05', '14.6,9.5', '1.6,0.3'].includes(d[0] + ',' + d[1])), [1.6, .3, 1.6, 5.55, 'R'], [5.9, 6.06, 5.9, 7.54, 'R'], [3.27, 7.95, 4.55, 7.95], [4.9, 5.05, 4.9, 5.45, 'R'], [10.02, 7.5, 11.95, 7.5], [14.6, 9.5, 15.9, 9.5], [.94, 8.75, 2.05, 8.75]],
      chains: { ...g.chains, bottom: [[0, 1.15, 2.1, 3.6, 6.3, 7.05, 12.15, 13.0, 15.6, 16.2], ...g.chains.bottom.slice(1)], left: [[0, .6, 4.3, 6.1, 7.02, 8.3, 9.3, 10.6], [0, 10.6]], top: [[0, .9, 1.8, 3.0, 6.4, 7.1, 8.4, 9.35, 10.05, 11.95, 13.6, 15.4, 16.2]] },
      solid: [g.solid[0]],
    },
    first: {
      ...f, base: { ...f.base, left: 0 }, box: [-2.4, 19.2, -5.6, 13.2],
      draw: h => f.draw({ ...h, text: (x, y, t, ...q) => t === 'Olive court below' || h.text(x, y, t, ...q), line: (x, y, X, Y, c) => h.line(moved(x), y, moved(X), Y, c), rect: (q, c) => q[0] === 9.67 || h.rect(q === A.grid.hall ? hall : q, c) }),
      walls: [...swap(f.walls.filter(w => !w.scr), {
        '0,0.3,0.3,10.3': W(0, .3, .3, 10.3, [win(1.2, 2.4, .9, 2.6), win(4.62, 5.3, .9, 2.3)], U),
        '0,10.3,9.67,10.6': W(0, 10.3, 9.67, 10.6, f.walls.find(w => w.x0 === 0 && w.y0 === 10.3).ops.map(o => o.a === .6 ? win(.6, 2.2, 1.95, 2.4) : o), U),
        '9.55,7.1,9.67,10.3': W(9.55, 7.1, 9.67, 10.3, [win(8.1, 10.1, 1.9, 2.7)], U),
        '9.67,7.1,12.3,7.22': W(9.67, 7.1, 12.3, 7.22, [gap(9.72, 10.92, 2.3), { a: 11.15, b: 12.1, z0: 0, z1: 2.5, k: 'glassdoor', hinge: 'b', side: 1 }], U),
        '6.75,5.9,6.9,10.3': W(6.75, 5.9, 6.9, 10.3, [dr(6.02, 6.82, 'b', -1), dr(7.15, 7.95, 'b', -1), gap(8.3, 10.25, 2.8)], U),
        '0.3,5.57,2.72,5.69': [], '2.6,5.69,2.72,7.1': [], '0.3,7.1,6.75,7.22': [],
        '8.04,7.08,8.12,10.3': rail(7.94, 7.08, 8.02, 10.3), '8.12,7.08,9.55,7.16': rail(8.02, 7.08, 9.55, 7.16),
      }), W(3.0, 5.37, 5.75, 5.49, [], U), W(5.63, 5.49, 5.75, 6.97, [], U), W(5.75, 6.85, 6.75, 6.97, [], U), W(2.88, 5.37, 3.0, 8.12, [], U), W(3.33, 4.42, 3.45, 5.37, [dr(4.5, 5.3, 'a', -1)], U),
      W(9.67, 7.84, 11.09, 7.96, [], 2.55), W(10.97, 7.22, 11.09, 7.84, [], 2.55), { ...rail(9.67, 10.2, 12.3, 10.28, 2.1), scr: 1 }],
      rooms: [...f.rooms.filter(r => !['Walk-in', 'Dressing corner', 'Laundry', 'Drying terrace', 'Study', 'Landing'].includes(r.n)).slice(0, 2),
        R('Suite hall', [3.45, 4.42, 6.75, 6.85], 'wood', [4.95, 5.1], { small: 1, fx: 'oak', low: LOW, fr: [[3.45, 4.42, 6.75, 5.37], [5.75, 5.37, 6.75, 6.85]], a: 4.6, txt: ['4.6 m²'], src: 'Short way from the landing to the bedroom, the bathroom and the walk-in, without crossing the walk-in' }),
        R('Walk-in', [.3, 5.37, 2.88, 10.3], 'wood', [1.59, 7.45], { small: 1, fx: 'oak', low: LOW, fr: [[.3, 5.37, 2.88, 8.12], [.3, 8.12, 2.6, 10.3]], a: 12.1, txt: ['12.1 m²'], src: 'Wardrobes on both sides and at the end, about 10 m in all. Nobody crosses it on the way to the bedroom' }),
        R('Dressing corner', [.3, 4.42, 3.33, 5.37], 'wood', [2.0, 5.2], { small: 1, fx: 'oak', low: LOW, txt: ['2.9 m²'], src: 'Desk with a lit mirror, a cupboard and a window, at the door of the walk-in' }),
        R('Store room', [3.0, 5.49, 6.75, 8.12], 'wood', [4.35, 7.35], { fx: 'oak', small: 1, low: LOW, fr: [[3.0, 5.49, 5.63, 8.12], [5.63, 6.97, 6.75, 8.12]], a: 8.2, txt: ['8.2 m²'], src: 'Opens from the landing. The old corridor is now part of the room. Shelves on three sides, and the ladder to the loft' }),
        { ...f.rooms.find(r => r.n === 'Landing'), fr: [[6.9, 5.95, 12.3, 7.1], [6.9, 7.1, 7.94, 10.3]], a: 9.5, txt: ['9.5 m²'], src: 'Links the stair, the suite, the store room, the laundry and the two bedrooms' },
        R('Laundry', [9.72, 7.22, 10.92, 7.84], 'tile', [10.32, 7.53], { small: 1, txt: [], src: 'Behind folding doors on the landing: washing machine, dryer on top, sink and cupboards. The door to the drying terrace is beside it' }),
        R('Drying terrace', [9.67, 7.22, 12.3, 10.2], 'stone', [10.6, 9.0], { open: 1, small: 1, fr: [[9.67, 7.96, 12.3, 10.2], [11.09, 7.22, 12.3, 7.96]], a: 6.8, txt: ['6.8 m²'], src: 'Open air, on the roof of the study. Two rows of timber slats 2.10 m high hide the clothes from the front door and let the air through' }),
        ...f.rooms.slice(f.rooms.findIndex(r => r.n === 'Landing') + 1).filter(r => r.n !== 'Drying terrace')],
      items: [...f.items.filter(i => !(i.x1 <= 6.75 && i.y0 >= 4.4) && !['dryrack'].includes(i.t)),
        I('dress', .3, 5.6, .9, 9.68, 'e', { h: 2.45 }), I('dress', .3, 9.7, 1.98, 10.3, 's', { h: 1.9 }), I('dress', 2.0, 8.25, 2.6, 10.3, 'w', { h: 2.45 }), I('dress', 2.28, 5.62, 2.88, 8.1, 'w', { h: 2.45 }), I('dresser', .34, 4.42, 2.3, 4.9, 'n'), I('pouf', .75, 4.98, 1.13, 5.36, 'n'),
        I('shelves', 3.0, 5.49, 5.6, 5.99, 'n', { h: 2.4 }), I('shelves', 3.0, 6.02, 3.5, 8.1, 'e', { h: 2.4 }), I('shelves', 5.2, 6.02, 5.63, 6.9, 'w', { h: 2.0 }), I('art', 3.9, 5.33, 5.2, 5.37, 's', { z: 1.0, h: 1.2, n: 6 }),
        I('lcup', 9.72, 7.22, 10.92, 7.84, 's'), I('dryrack', 9.9, 9.35, 11.9, 9.93, 's'), I('dryrack', 9.8, 8.15, 10.95, 8.45, 's')],
      dims: [...f.dims.filter(d => !(d[2] <= 6.75 && d[1] >= 4.42) && d[1] !== 8.8 && d[1] !== 7.75), [3.9, 4.42, 3.9, 5.37, 'R'], [5.75, 6.3, 6.75, 6.3], [.9, 6.6, 2.28, 6.6], [.9, 8.9, 2.0, 8.9], [3.5, 6.5, 5.2, 6.5], [5.0, 5.99, 5.0, 8.12, 'R'], [6.25, 6.97, 6.25, 8.12, 'R'], [6.9, 8.8, 7.94, 8.8], [8.02, 7.75, 9.55, 7.75], [11.6, 7.22, 11.6, 9.35, 'R']],
      chains: { ...f.chains, left: [[0, 1.2, 2.4, 4.62, 5.3, 10.6], [0, 10.6]] },
    },
    loft: {
      ...A.loft, draw: h => A.loft.draw({ ...h, text: (x, y, s, ...r) => h.text(s.startsWith('Highest here: 1.65') ? h.X(4.9) : x, y, s, ...r) }),
      rooms: [R('Loft store west', [.3, 4.42, 6.75, 10.3], 'wood', [2.0, 6.7], { small: 1, fx: 'oak', fr: [[.3, 4.42, 6.75, 8.12], [.3, 8.12, 2.6, 10.3]], a: 28.9, src: 'Over the walk-in, dressing corner, suite hall and store room. 0.7 m high at the sides, 1.65 m in the middle' }), A.loft.rooms[1]],
      items: [...A.loft.items, I('boxes', .5, 8.5, 1.2, 9.9, 'e', { hh: .5 })], chains: { ...A.loft.chains, left: [[-.6, 4.42, 8.12, 10.3, 11.2]] },
    },
    leds: { ...A.leds,
      ground: [...A.leds.ground.filter(l => l.n !== 'Kitchen ceiling').map(l => l.n === 'Edge of the landing' ? li('low', 8.06, 7.2, 8.06, 10.25, 3.42, l.n) : l), ...ring('Kitchen ceiling', [.68, .3, 2.57, 5.25], 3.37, .2), li('low', .62, .4, .62, 4.5, 1.475, 'Under the kitchen cupboards'), ...ring('Study ceiling', office, 3.37)],
      first: [...A.leds.first.filter(l => !['Study ceiling', 'Study passage ceiling', 'Walk-in ceiling', 'Laundry ceiling'].includes(l.n)), li('cove', 3.7, 4.9, 6.25, 4.9, 2.46, 'Suite hall ceiling'), li('cove', 6.25, 4.9, 6.25, 6.6, 2.46, 'Suite hall ceiling'), li('cove', 1.59, 5.8, 1.59, 8.0, 2.46, 'Walk-in ceiling'), li('cove', 1.45, 8.3, 1.45, 9.5, 2.46, 'Walk-in ceiling'), li('cove', 4.35, 6.3, 4.35, 7.8, 2.46, 'Store room ceiling')] },
    doors: A.doors,
    shots: {
      ground: { ...A.shots.ground, Dining: [A.shots.ground.Dining[0], [[6.4, .6, 1.65], [4.4, 5.6, 1.15], 'Table, sideboard and painting']], Kitchen: [[[1.75, .55, 1.65], [1.45, 5.5, 1.2], 'Slit window and end wall'], [[1.2, 4.9, 1.65], [2.75, 2.9, 1.25], 'Hob, hood and fridges'], [[1.25, 2.6, 1.65], [2.7, .5, 1.2], 'Ovens and terrace door']], 'Side hall': [[[5.3, 6.4, 1.65], [6.25, 7.8, 1.15], 'Coats and shoes'], [[6.5, 6.55, 1.65], [.5, 6.6, 1.3], 'Toward the garage door']], 'Guest WC': [[[2.95, 7.95, 1.6], [4.9, 7.5, 1.0], 'Basin'], [[4.45, 7.95, 1.6], [2.8, 7.5, .8], 'Toilet']],
        'Entrance hall': [A.shots.ground['Entrance hall'][0], [[7.4, 9.8, 1.65], [9.5, 8.2, 1.4], 'Mirror'], A.shots.ground['Entrance hall'][2]], Study: [[[10.98, 7.45, 1.65], [10.9, 10, 1.15], 'Desk at the window'], [[10.35, 9.2, 1.65], [12.0, 7.9, 1.3], 'Figure display'], [[11.75, 9.2, 1.65], [9.8, 7.9, 1.3], 'Library']] },
      first: (({ Study: _, ...q }) => ({ ...q, Landing: [...q.Landing, [[12.05, 6.3, 1.65], [11.2, 8.9, 1.2], 'Door to the drying terrace']], 'Suite hall': [[[6.4, 4.9, 1.65], [3.5, 4.9, 1.3], 'Doors to the bedroom and walk-in'], [[3.85, 4.75, 1.65], [6.7, 5.2, 1.3], 'Toward the landing']], 'Walk-in': [[[1.59, 5.5, 1.65], [1.5, 10, 1.1], 'Wardrobes on both sides'], [[1.45, 9.3, 1.65], [1.7, 5, 1.1], 'Toward the dressing corner']], 'Dressing corner': [[[2.3, 5.35, 1.62], [.7, 4.55, 1.0], 'Desk at the window'], [[1.75, 5.55, 1.5], [.95, 4.5, 1.25], 'Mirror']],
        'Store room': [[[5.05, 7.9, 1.65], [3.7, 5.7, 1.05], 'Shelves on two walls'], [[3.75, 6.25, 1.65], [6.5, 7.6, 1.15], 'Toward the door']], Laundry: [[[10.32, 6.3, 1.6], [10.32, 7.8, 1.1], 'Washing machine, dryer and sink'], [[12.0, 6.15, 1.65], [9.9, 7.7, 1.15], 'From the bedroom side']], 'Drying terrace': [[[11.75, 7.5, 1.65], [10.6, 9.8, .8], 'Behind the slats'], [[11.6, 9.05, 1.65], [10.6, 7.4, 1.3], 'Toward the laundry']] }))(A.shots.first),
    },
    lights: { ground: { ...A.lights.ground, 'Entrance hall': A.lights.ground['Entrance hall'].filter(l => l[0] !== 11), Study: [[11, 8.6, 2.7, .9]], Kitchen: [[1.6, 1.8, 2.6, .8], [1.6, 4.2, 2.6, .7]] }, first: { ...A.lights.first, 'Walk-in': [[1.6, 7.0, 2.2, .8], [1.45, 9.0, 2.2, .6]], 'Suite hall': [[5.6, 4.9, 2.2, .7], [6.25, 6.3, 2.2, .5]], 'Store room': [[4.4, 7.0, 2.2, .9]], Laundry: [[10.3, 6.4, 2.5, .8]] } },
  };
})();
