/* Version F3: version F2 without the olive court. The study moves downstairs into that space, the old study becomes a store room,
   and the kitchen gets slit windows and cupboards to the ceiling. Everything not listed here comes from version F2. */
Object.assign(PARTS_D, {
  kslit(w, d, b, c) { // long worktop under a slit window: dishwasher, sink, two rows of cupboards above
    b(.02, 0, w - .02, d - .07, 0, .09, 'black'); b(0, 0, w, d - .02, .09, .87, 'fronts', 1); const n = Math.round(w / .6), q = w / n; for (let k = 1; k < n; k++) b(k * q - .003, d - .021, k * q + .003, d - .015, .1, .84, 'black'); b(0, d - .021, w, d - .015, .835, .85, 'brass');
    b(0, 0, w, d, .87, .91, 'calacatta'); b(0, 0, w, .012, .91, 1.0, 'calacatta'); b(0, 0, .55, .012, 1.0, 1.5, 'calacatta'); b(w - .55, 0, w, .012, 1.0, 1.5, 'calacatta'); const u = w * .5; b(u - .38, .14, u + .38, d - .13, .905, .914, 'steel', 1); c(u, .09, .013, .91, 1.22, 'brass'); b(u - .01, .09, u + .01, .3, 1.2, 1.22, 'brass'); b(u + .62, d - .018, u + 1.2, d - .012, .79, .82, 'screen');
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
  kpull(w, d, b) { b(0, 0, w, d, 0, 3.36, 'fronts', 1); b(w / 2 - .003, d, w / 2 + .003, d + .004, .08, 3.34, 'black', 1); b(0, d, w, d + .004, 2.44, 2.448, 'black'); b(0, d - .01, w, d + .003, 0, .08, 'black'); [w / 2 - .06, w / 2 + .045].forEach(u => b(u, d, u + .015, d + .035, .85, 1.55, 'brass')); },
  buffet(w, d, b, c) { // low sideboard with two lamps
    b(.12, .06, w - .12, d - .06, 0, .16, 'black'); b(0, 0, w, d, .16, .76, 'walnut', 1); for (let u = .02; u < w - .03; u += .05) b(u, d, u + .028, d + .014, .18, .74, 'walnut'); b(-.01, 0, w + .01, d + .02, .76, .79, 'calacatta'); [.26, w - .26].forEach(u => { c(u, d / 2, .075, .79, .82, 'brass', 0); c(u, d / 2, .016, .82, 1.1, 'brass', 0); c(u, d / 2, .13, 1.08, 1.34, 'lamp', 0); }); c(w * .36, d * .55, .16, .79, .86, 'clay', 0); b(w * .62, .1, w * .62 + .34, d - .08, .79, .83, 'b1'); b(w * .62 + .03, .12, w * .62 + .3, d - .1, .83, .86, 'b6');
  },
});
const HOUSE_F3 = (() => {
  const A = HOUSE_F2, g = A.ground, f = A.first, G = 3.4, U = 3.1, LOW = A.loft.low, st = (w, ...e) => ({ ...w, clad: e, cm: 'ashlar' }), I = (t, x0, y0, x1, y1, d = 's', o = {}) => ({ t, x0, y0, x1, y1, f: d, ...o }), R = (n, r, k, at, o = {}) => ({ n, r, f: k, at, ...o });
  const swap = (list, map) => { const used = new Set(), out = list.map(w => { const k = [w.x0, w.y0, w.x1, w.y1].join(); if (!(k in map)) return w; used.add(k); return map[k]; }); Object.keys(map).forEach(k => { if (!used.has(k)) throw Error('no wall ' + k); }); return out; };
  const li = (k, x0, y0, x1, y1, z, n) => ({ k, p: [x0, y0, x1, y1], z, n }), ring = (n, [x0, y0, x1, y1], z, e = .28) => [li('cove', x0 + e, y0 + e, x1 - e, y0 + e, z, n), li('cove', x1 - e, y0 + e, x1 - e, y1 - e, z, n), li('cove', x0 + e, y1 - e, x1 - e, y1 - e, z, n), li('cove', x0 + e, y0 + e, x0 + e, y1 - e, z, n)];
  const office = [9.67, 7.22, 12.3, 10.0], room = (list, n, o) => list.map(r => r.n === n ? { ...r, ...o } : r), hall = A.grid.hall, at = i => i.x0 + ',' + i.y0;
  const side = { a: 6.1, b: 7.02, z0: 0, z1: 2.4, k: 'door', hinge: 'a', side: 1 };
  return {
    ...A, v8: 1, grid: { ...A.grid, Kn: 10.0, office, plan: 'version F3' },
    ground: {
      ...g,
      walls: swap(g.walls, {
        '0,0,6.8,0.3': st(W(0, 0, 6.8, .3, [{ a: 1.15, b: 2.1, z0: 0, z1: 2.5, k: 'glassdoor', hinge: 'a', side: -1 }, slide(3.6, 6.3, 2.9)], G), -1),
        '0,0.3,0.3,10.3': st(W(0, .3, .3, 10.3, [win(.9, 4.6, 1.03, 1.42), side, win(8.3, 9.3, 1.6, 2.5)], G), -1),
        '9.67,10.3,12.3,10.6': st(W(9.67, 10.0, 12.3, 10.3, [win(10.05, 11.95, .78, 2.7)], G), 1),
        '12.3,5.9,12.45,10.3': W(12.3, 5.9, 12.45, 10.3, [gap(6.12, 7.02, 2.8)], G),
        '9.55,7.1,9.67,10.3': W(9.55, 7.1, 9.67, 10.3, [], G), '9.67,7.1,12.3,7.22': W(9.67, 7.1, 12.3, 7.22, [slide(10.2, 11.8, 2.7)], G),
      }),
      rooms: [['Dining', { src: 'Island and table in one line, seats eleven. A low sideboard with a large painting stands in place of the wine wall' }], ['Kitchen', { at: [1.62, 1.95], src: 'Behind the wood and mirror door. Cupboards up to the ceiling on three sides, and a slit window over the worktop' }], ['Garden passage', { src: 'Leads to the study, the guest bedroom, the gym and the shower room' }]]
        .reduce((q, [n, o]) => room(q, n, o), g.rooms).map(r => r.n === 'Olive court' ? R('Study', office, 'wood', [10.98, 8.3], { fx: 'oak', small: 1, src: 'By the front door, so visitors do not walk through the house. Library, figure display and a desk at the window' }) : r),
      items: [...g.items.filter(i => !(i.t === 'winewall' || (i.x1 <= 2.95 && i.y1 <= 5.9 && ['tallwall', 'counter'].includes(i.t)))),
        I('kslit', .3, .3, .95, 5.2, 'e'), I('kcold', .3, 5.25, 1.95, 5.9, 's'), I('kpull', 2.3, .3, 2.95, 1.12, 'w'), I('khob', 2.3, 2.6, 2.95, 4.35, 'w'), I('kovens', 2.3, 4.35, 2.95, 4.97, 'w'),
        I('buffet', 3.45, 5.45, 6.55, 5.88, 's'), I('art', 4.0, 5.86, 6.0, 5.9, 's', { z: 1.45, h: 1.35, n: 2 }), I('mirror', 9.51, 7.6, 9.55, 9.3, 'w', { h: 2.6 }),
        I('library', 9.67, 7.3, 10.02, 9.15, 'e'), I('display', 11.95, 7.3, 12.3, 9.15, 'w'), I('desk', 10.15, 9.3, 11.85, 10.0, 's', { c: 'black' }), I('arm', 10.7, 8.62, 11.3, 9.22, 'n', { c: 'white' }), I('ward', 2.05, 8.2, 2.6, 9.4, 'w')],
      dims: [...g.dims.filter(d => !['4.9,5.05', '14.6,9.5'].includes(d[0] + ',' + d[1])), [4.9, 5.05, 4.9, 5.45, 'R'], [10.02, 7.5, 11.95, 7.5], [14.6, 9.5, 15.9, 9.5], [.94, 8.75, 2.05, 8.75]],
      chains: { ...g.chains, bottom: [[0, 1.15, 2.1, 3.6, 6.3, 7.05, 12.15, 13.0, 15.6, 16.2], ...g.chains.bottom.slice(1)], left: [[0, .9, 4.6, 6.1, 7.02, 8.3, 9.3, 10.6], [0, 10.6]], top: [[0, .9, 1.8, 3.0, 6.4, 7.1, 8.4, 9.35, 10.05, 11.95, 13.6, 15.4, 16.2]] },
      solid: [g.solid[0]],
    },
    first: {
      ...f,
      draw: h => f.draw({ ...h, text: (x, y, s, ...r) => h.text(x, y, s === 'Olive court below' ? 'Roof of the study' : s, ...r) }),
      walls: swap(f.walls, {
        '0,0.3,0.3,10.3': W(0, .3, .3, 10.3, f.walls.find(w => w.x0 === 0 && w.y0 === .3 && w.y1 === 10.3).ops.filter(o => o.a !== 8.05), U),
        '0,10.3,9.67,10.6': W(0, 10.3, 9.67, 10.6, f.walls.find(w => w.x0 === 0 && w.y0 === 10.3).ops.map(o => o.a === .6 ? win(.6, 2.2, 1.95, 2.4) : o), U),
      }),
      rooms: f.rooms.map(r => r.n === 'Study' ? R('Store room', r.r, 'wood', [1.42, 8.75], { fx: 'oak', small: 1, fr: r.fr, low: LOW, a: r.a, txt: ['10.8 m²', 'with the passage'], src: 'In place of the study: about 6 m of shelves and cupboards. The laundry and the drying terrace are next to it' }) : r),
      items: [...f.items.filter(i => !(i.x1 <= 2.6 && i.y0 >= 7.2)), I('shelves', .3, 7.3, .8, 9.75, 'e', { h: 2.4 }), I('shelves', .3, 9.8, 2.03, 10.3, 's', { h: 1.85 }), I('ward', 2.05, 8.25, 2.6, 10.25, 'w')],
      dims: [...f.dims.filter(d => !['0.3,8.85', '0.5,7.57'].includes(d[0] + ',' + d[1])), [.8, 9.45, 2.05, 9.45]],
      chains: { ...f.chains, left: [[0, 1.2, 2.4, 4.62, 5.42, 6.3, 7.05, 10.6], [0, 10.6]] },
    },
    loft: {
      ...A.loft, draw: h => A.loft.draw({ ...h, text: (x, y, s, ...r) => h.text(s.startsWith('Highest here: 1.65') ? h.X(4.9) : x, y, s, ...r) }),
      rooms: [R('Loft store west', [.3, 4.42, 6.75, 10.3], 'wood', [2.0, 6.7], { small: 1, fx: 'oak', fr: [[.3, 4.42, 6.75, 8.12], [.3, 8.12, 2.6, 10.3]], a: 28.9, src: 'Over the walk-in, dressing corner, laundry, passage and store room. 0.7 m high at the sides, 1.65 m in the middle' }), A.loft.rooms[1]],
      items: [...A.loft.items, I('boxes', .5, 8.5, 1.2, 9.9, 'e', { hh: .5 })], chains: { ...A.loft.chains, left: [[-.6, 4.42, 8.12, 10.3, 11.2]] },
    },
    leds: { ...A.leds,
      ground: [...A.leds.ground.filter(l => l.n !== 'Kitchen ceiling'), ...ring('Kitchen ceiling', [.68, .3, 2.57, 5.25], 3.37, .2), li('low', .62, .4, .62, 5.1, 1.475, 'Under the kitchen cupboards'), ...ring('Study ceiling', office, 3.37)],
      first: [...A.leds.first.filter(l => l.n !== 'Study ceiling').map(l => l.n === 'Study passage ceiling' ? { ...l, n: 'Store passage ceiling' } : l), li('cove', 1.42, 7.6, 1.42, 9.6, 2.46, 'Store room ceiling')] },
    doors: A.doors,
    shots: {
      ground: { ...A.shots.ground, Dining: [A.shots.ground.Dining[0], [[6.4, .6, 1.65], [4.4, 5.6, 1.15], 'Table, sideboard and painting']], Kitchen: [[[1.75, .55, 1.65], [1.05, 5.2, 1.25], 'Slit window and fridges'], [[1.2, 5.0, 1.65], [2.75, 2.7, 1.2], 'Hob, hood and ovens']],
        'Entrance hall': [A.shots.ground['Entrance hall'][0], [[7.4, 9.8, 1.65], [9.5, 8.2, 1.4], 'Mirror'], A.shots.ground['Entrance hall'][2]], Study: [[[10.98, 7.45, 1.65], [10.9, 10, 1.15], 'Desk at the window'], [[10.35, 9.2, 1.65], [12.0, 7.9, 1.3], 'Figure display'], [[11.75, 9.2, 1.65], [9.8, 7.9, 1.3], 'Library']] },
      first: (({ Study: _, ...s }) => ({ ...s, 'Store room': [[[1.9, 7.6, 1.65], [.9, 10.0, 1.1], 'Shelves and linen cupboard']] }))(A.shots.first),
    },
    lights: { ground: { ...A.lights.ground, 'Entrance hall': A.lights.ground['Entrance hall'].filter(l => l[0] !== 11), Study: [[11, 8.6, 2.7, .9]], Kitchen: [[1.6, 1.8, 2.6, .8], [1.6, 4.2, 2.6, .7]] }, first: { ...A.lights.first, 'Store room': [[1.4, 8.6, 2.1, .8]] } },
  };
})();
