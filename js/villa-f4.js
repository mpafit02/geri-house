/* Version F4: version F3, polished. The study takes the place of the gym and the shower room, the gym moves to the front, the side exit is gone,
   the utility becomes a storage room, the heating plant goes under the stairs, the kitchen uses its corners, and the office and stairs get thin rows of windows.
   Everything not listed here comes from version F3. */
Object.assign(PARTS_D, {
  kcorn(w, d, b, c) { // end wall of the kitchen: the worktop runs round both corners, with swing-out baskets below, lit shelves above it and deep cupboards at the top
    const p = .65, q = w - .65; b(0, 0, w, .02, 0, 3.36, 'oak', 1); [[0, .02], [w - .02, w]].forEach(([a, e]) => b(a, 0, e, d, 0, 3.36, 'oak')); b(p, 0, q, d, .09, .87, 'fronts', 1); b(p, 0, q, d - .06, 0, .09, 'black'); b(.02, .02, p, d, 0, .87, 'oak'); b(q, .02, w - .02, d, 0, .87, 'oak'); b(.02, 0, w - .02, d - .01, .87, .91, 'calacatta');
    [.36, .62].forEach(z => b(p, d, q, d + .003, z, z + .006, 'black')); b((p + q) / 2 - .003, d, (p + q) / 2 + .003, d + .003, .1, .86, 'black'); b(p, d, q, d + .005, .835, .85, 'brass');
    b(0, 0, w, d, 2.24, 3.36, 'fronts', 1); [1].forEach(k => b(p + k * (q - p) / 2 - .003, d, p + k * (q - p) / 2 + .003, d + .004, 2.26, 3.34, 'black')); b(p, d, q, d + .005, 2.24, 2.255, 'brass');
    [1.3, 1.62, 1.93].forEach(z => { b(.03, .02, w - .03, .34, z, z + .022, 'oak'); b(.03, .34, .36, d - .05, z, z + .022, 'oak'); b(w - .36, .34, w - .03, d - .05, z, z + .022, 'oak'); b(.05, .03, w - .05, .05, z - .012, z, 'led'); }); b(.05, .03, w - .05, .05, 2.225, 2.24, 'led');
    b(p + .1, .08, p + .42, .4, .91, 1.2, 'steel'); b(p + .16, .4, p + .36, .42, .95, 1.12, 'screen'); b(q - .42, .1, q - .12, .34, .91, 1.1, 'black'); c((p + q) / 2 + .03, .2, .07, .91, 1.12, 'clay', 0);
    [1.322, 1.642, 1.952].forEach((z, r) => { for (let k = 0; k < 15; k++) { const u = .1 + k * (w - .2) / 14; if ((k * 7 + r * 3) % 5 === 0) b(u - .07, .05, u + .07, .27, z, z + .15, k % 2 ? 'tan' : 'cushion'); else c(u, .17, .042 + ((k + r) % 3) * .008, z, z + .12 + ((k * 2 + r) % 4) * .03, ['cushion', 'clay', 'bot1', 'velvet'][(k + r) % 4], 0); } });
  },
  kbridge(w, d, b) { b(0, 0, w, d, 2.86, 3.36, 'oak'); [1, 2].forEach(k => b(k * w / 3 - .003, d, k * w / 3 + .003, d + .004, 2.88, 3.34, 'walnut')); b(.03, d - .05, w - .03, d - .03, 2.848, 2.86, 'led'); },
  trainer(w, d, b, c) { // cable machine with two weight towers
    b(0, 0, w, .5, 0, .05, 'black'); [0, w - .22].forEach(u => { b(u, 0, u + .22, .3, .05, 2.15, 'black', 1); b(u + .05, .3, u + .17, .31, .3, 1.5, 'steel'); b(u + .09, .31, u + .13, .4, 1.0, 1.06, 'brass'); c(u + .11, .4, .02, .92, 1.0, 'steel', 0); }); b(0, .05, w, .15, 2.1, 2.18, 'black'); b(.25, .14, w - .25, .17, 2.02, 2.05, 'steel'); b(w / 2 - .14, .32, w / 2 + .14, d + .5, .4, .47, 'plum', 1); b(w / 2 - .03, .4, w / 2 + .03, d + .42, .05, .4, 'black');
  },
  cylk(w, d, b, c, i) { c(w / 2, d / 2, w / 2 - .01, .08, i.h, 'white'); c(w / 2, d / 2, w / 2, i.h - .02, i.h, 'grey'); [.12, w - .12].forEach(u => b(u - .03, d / 2 - .03, u + .03, d / 2 + .03, 0, .08, 'black')); c(w * .3, d / 2, .015, i.h, i.h + .16, 'brass', 0); c(w * .7, d / 2, .015, i.h, i.h + .16, 'brass', 0); b(w / 2 - .06, d - .02, w / 2 + .06, d + .005, i.h * .6, i.h * .6 + .08, 'screen'); },
  hbox(w, d, b, c) { b(0, 0, w, d, .75, 1.55, 'white', 1); b(w * .3, d, w * .7, d + .008, 1.3, 1.42, 'screen'); [.15, .35, .55, .75].forEach(k => c(w * k, d / 2, .013, .25, .75, 'brass', 0)); },
  elec(w, d, b) { b(0, 0, w, d, 1.1, 1.95, 'white', 1); b(.04, d, w - .04, d + .006, 1.14, 1.91, 'cushion'); b(.04, d + .006, .06, d + .016, 1.45, 1.6, 'steel'); },
  manif(w, d, b, c) { b(0, 0, w, .03, .25, .95, 'steel'); b(0, 0, w, d, .25, .28, 'steel'); [.42, .78].forEach(z => b(.05, .05, w - .05, .085, z, z + .035, 'brass')); for (let u = .1; u < w - .06; u += .075) { c(u, .067, .009, .02, .42, 'cushion', 0); c(u + .02, .067, .009, .02, .78, 'cushion', 0); c(u, .067, .016, .815, .86, 'white', 0); } },
});
const HOUSE_F4 = (() => {
  const A = HOUSE_F3, g = A.ground, f = A.first, G = 3.4, U = 3.1, st = (w, ...e) => ({ ...w, clad: e, cm: 'ashlar' }), I = (t, x0, y0, x1, y1, d = 's', o = {}) => ({ t, x0, y0, x1, y1, f: d, ...o }), R = (n, r, k, at, o = {}) => ({ n, r, f: k, at, ...o });
  const dr = (a, b, hinge = 'a', side = 1, z1 = 2.6) => ({ ...door(a, b, hinge, side), z1 }), rows = (a, b, ...r) => ({ a, b, z0: r[0][0], z1: r[r.length - 1][1], k: 'win', rows: r }), LO = [1.03, 1.42], HI = [2.6, 2.99]; // thin rows of windows, 0.39 m high like in the kitchen
  const swap = (list, map) => { const used = new Set(), out = list.flatMap(w => { const k = [w.x0, w.y0, w.x1, w.y1].join(); if (!(k in map)) return w; used.add(k); return map[k]; }); Object.keys(map).forEach(k => { if (!used.has(k)) throw Error('no wall ' + k); }); return out; };
  const li = (k, x0, y0, x1, y1, z, n) => ({ k, p: [x0, y0, x1, y1], z, n }), ring = (n, [x0, y0, x1, y1], z, e = .28) => [li('cove', x0 + e, y0 + e, x1 - e, y0 + e, z, n), li('cove', x1 - e, y0 + e, x1 - e, y1 - e, z, n), li('cove', x0 + e, y1 - e, x1 - e, y1 - e, z, n), li('cove', x0 + e, y0 + e, x0 + e, y1 - e, z, n)];
  const gym = [9.67, 7.22, 12.3, 10.0], ops = (list, x, y) => list.find(w => w.x0 === x && w.y0 === y).ops, at = i => i.x0 + ',' + i.y0, East = x => x >= 12.45, GONE = ['Study', 'Gym', 'Shower room', 'Garden passage', 'Guest bedroom', 'Utility', 'Store under stairs'];
  const KIT = ['kslit', 'kpull', 'kshal', 'kcold', 'khob', 'kovens'], drop = i => KIT.includes(i.t) || ['library', 'display', 'mirrorwall', 'treadmill', 'gymrack', 'dumbbells', 'shower', 'tank', 'tallbox', 'boxes', 'shelves', 'counter'].includes(i.t) || (i.t === 'desk') || (East(i.x0) && !['bed', 'side', 'slats'].includes(i.t)) || (i.t === 'arm' && i.y0 > 8) || (i.t === 'ward' && i.x0 === 2.05);
  const { 'Shower room': _a, Study: _b, Gym: _c, 'Store under stairs': _d, 'Guest bedroom': _e, ...gs } = A.shots.ground, { Study: _f, ...gl } = A.lights.ground;
  return {
    ...A, v9: 1, grid: { ...A.grid, plan: 'version F4' },
    ground: {
      ...g, draw: h => { g.draw(h); [[.3, .95], [2.95, 2.3]].forEach(([a, b]) => { h.line(b, 5.25, b, 5.9, 'st dash'); h.line(a, 5.9, b, 5.25, 'st dash'); }); },
      walls: [...swap(g.walls, {
        '0,0.3,0.3,10.3': st(W(0, .3, .3, 10.3, [win(.6, 4.95, 1.03, 1.42), ops(g.walls, 0, .3).find(o => o.k === 'door')], G), -1),
        '0,10.3,9.67,10.6': st(W(0, 10.3, 9.67, 10.6, [rows(.6, 2.3, HI), rows(3.0, 5.25, HI), ...ops(g.walls, 0, 10.3).filter(o => o.a > 7)], G), 1),
        '9.67,10,12.3,10.3': st(W(9.67, 10.0, 12.3, 10.3, [rows(10.0, 12.0, [1.35, 1.74], HI)], G), 1),
        '15.9,0.3,16.2,10.3': st(W(15.9, .3, 16.2, 10.3, [rows(.9, 4.9, LO, HI), win(8.1, 9.8, .5, 2.7)], G), 1),
        '12.45,3.7,15.9,3.82': [], '13.48,3.82,13.6,5.9': [],
        '12.45,5.9,15.9,6.02': W(12.45, 5.9, 15.9, 6.02, [dr(12.52, 13.37, 'a', -1)], G),
        '12.45,7.1,15.9,7.22': W(12.45, 7.1, 13.62, 7.22, [dr(12.55, 13.4, 'a', 1)], G),
      }), W(13.5, 6.02, 13.62, 7.1, [], G)],
      rooms: [...g.rooms.filter(r => !GONE.includes(r.n) && !(r.r[0] === 12.45 && r.r[1] === 3.82) && !(r.r[0] === 12.52)).map(r => r.n === 'Kitchen' ? { ...r, at: [1.62, 1.95], src: 'Behind the wood and mirror door. Cupboards to the ceiling on all sides, a worktop and shelves that run round both corners, and a slit window over the worktop' } : r),
        R('Study', [12.45, .3, 15.9, 5.9], 'wood', [14.2, 4.45], { fx: 'oak', small: 1, src: 'Where the gym and the shower room were. Library, figure display, a desk with the pool in view and a closed cupboard wall. Thin rows of windows to the side' }),
        R('Gym', gym, 'wood', [11.15, 7.62], { fx: 'oak', small: 1, src: 'Where the study was, by the front door. Treadmill, cable machine with a bench, weights and a mirror wall' }),
        R('Passage', [9.55, 6.02, 13.5, 7.1], 'tile', [11.6, 6.78], { small: 1, fx: 'slab', a: 4.1, fr: [[9.55, 6.02, 12.3, 7.1], [12.45, 6.02, 13.5, 7.1]], txt: ['4.1 m²'], src: 'Leads to the gym, the study and the guest bedroom. The side exit is gone' }),
        R('Guest bedroom', [12.45, 7.22, 15.9, 10.3], 'wood', [15.1, 9.35], { fx: 'oak', small: 1, a: 13.4, fr: [[12.45, 7.22, 15.9, 10.3], [13.62, 6.02, 15.9, 7.22]], txt: ['3.45 x 3.08', '13.4 m²'], src: 'Larger by the end of the old garden passage, which now holds the wardrobe' }),
        R('Storage room', [.3, 7.22, 2.6, 10.3], 'tile', [1.5, 8.62], { small: 1, txt: ['7.1 m²'], src: 'The old utility room. Shelves to 2.50 m on three sides. No sink and no machines' }),
        R('Plant room', [2.75, 8.24, 6.75, 10.3], 'tile', [3.85, 9.1], { small: 1, fr: [[2.75, 9.32, 6.75, 10.3], [2.75, 8.24, 5, 9.32]], a: 6.3, txt: ['6.3 m²'], src: 'Under the stairs: hot water cylinder, buffer tank, heat pump indoor unit, floor heating manifold and the electrical board' }),
        { n: '', r: [12.52, 7.1, 13.4, 7.22], f: 'wood', at: 0, fx: 'oak' }, { n: '', r: [12.52, 5.9, 13.37, 6.02], f: 'tile', at: 0, fx: 'slab' }],
      items: [...g.items.filter(i => !drop(i)),
        I('kslit', .3, .3, .95, 5.25, 'e', { e: .28 }), I('kcorn', .3, 5.25, 2.95, 5.9, 's'), I('kcold', 2.3, 2.52, 2.95, 4.02, 'w'), I('khob', 2.3, 4.02, 2.95, 5.25, 'w'), I('kovens', 2.3, .3, 2.95, .92, 'w'), I('kpull', 2.3, .92, 2.95, 1.16, 'w'), I('kbridge', 2.6, 1.16, 2.95, 2.52, 'w'),
        I('shelves', .3, 7.3, .9, 10.28, 'e', { h: 2.5 }), I('shelves', 2.1, 8.25, 2.6, 10.28, 'w', { h: 2.5 }), I('shelves', .92, 9.78, 2.08, 10.28, 's', { h: 2.5 }),
        I('cylk', 2.8, 9.68, 3.4, 10.28, 's', { h: 1.5 }), I('cylk', 3.5, 9.83, 3.95, 10.28, 's', { h: 1.15 }), I('hbox', 4.75, 9.95, 5.2, 10.3, 's'), I('manif', 5.35, 10.18, 6.1, 10.3, 's'), I('elec', 6.24, 10.15, 6.72, 10.3, 's'), I('shelves', 2.78, 8.26, 3.98, 8.58, 'n', { h: 1.3 }),
        I('mirrorwall', 9.67, 7.5, 9.71, 9.8, 'e'), I('treadmill', 9.85, 8.05, 10.65, 9.75, 'n'), I('trainer', 11.5, 8.05, 12.3, 9.45, 'w'), I('dumbbells', 11.2, 9.55, 12.2, 10.0, 's'),
        I('library', 12.45, .4, 12.8, 2.5, 'e'), I('display', 12.45, 2.54, 12.8, 4.95, 'e'), I('rug', 13.3, .9, 15.6, 3.8, 'n', { c: 'greige' }), I('desk', 13.95, 1.25, 14.7, 3.25, 'w', { c: 'black' }), I('arm', 14.85, 1.95, 15.45, 2.55, 'w', { c: 'white' }), I('ward', 13.55, 5.3, 15.9, 5.9, 's'), I('buffet', 15.47, 3.4, 15.9, 5.0, 'w'), I('otree', 15.35, .4, 15.85, .9, 'w'),
        I('ward', 13.75, 6.02, 15.9, 6.62, 'n'), I('desk', 15.3, 7.35, 15.9, 8.55, 'w', { c: 'oak' })],
      dims: [...g.dims.filter(d => !['10.02,7.5', '14.6,9.5', '0.94,8.75', '0.94,9.7', '1.6,0.3', '10.6,6.02'].includes(d[0] + ',' + d[1])), [1.6, .3, 1.6, 5.25, 'R'], [.9, 8.95, 2.1, 8.95], [10.6, 6.02, 10.6, 7.1, 'R'], [10.65, 8.95, 11.5, 8.95], [12.8, 1.6, 13.95, 1.6], [14.7, 1.6, 15.9, 1.6], [13.15, .3, 13.15, 5.9, 'R'], [14.6, 9.85, 15.9, 9.85], [14.3, 6.62, 14.3, 8.5, 'R'], [5.6, 9.32, 5.6, 9.95, 'R']],
      chains: { ...g.chains, left: [[0, .6, 4.95, 6.1, 7.02, 10.6], [0, 10.6]], right: [[0, .9, 4.9, 8.1, 9.8, 10.6]], top: [[0, .6, 2.3, 3.0, 5.25, 7.1, 8.4, 9.35, 10.0, 12.0, 13.6, 15.4, 16.2]] },
    },
    first: {
      ...f,
      walls: swap(f.walls, { '0,10.3,9.67,10.6': W(0, 10.3, 9.67, 10.6, [win(.6, 2.2, 2.05, 2.44), rows(3.0, 6.4, [.6, .99], [2.05, 2.44]), ...ops(f.walls, 0, 10.3).filter(o => o.a > 7)], U) }),
      items: [...f.items.filter(i => i.t !== 'lounger' && !(i.y0 < 0 && i.x0 < 6.9)).map(i => i.t === 'shower2' && i.x0 === 5.65 ? { ...i, n: 1 } : i), I('arm', 2.05, -2.0, 2.75, -1.3, 'e', { c: 'wicker' }), I('arm', 4.15, -2.0, 4.85, -1.3, 'w', { c: 'wicker' }), I('coffee', 3.1, -1.95, 3.8, -1.35, 'n', { c: 'stonetop' }), I('otree', .2, -.75, .7, -.25, 'n')],
      dims: [...f.dims.filter(d => d[0] !== 3.3), [1.2, -2.42, 1.2, 0, 'R']],
    },
    leds: { ...A.leds, ground: [...A.leds.ground.filter(l => !/^(Study|Gym|Shower room|Garden passage|Kitchen) ceiling$|kitchen cupboards/.test(l.n)), ...ring('Kitchen ceiling', [.68, .3, 2.57, 5.0], 3.37, .2), li('low', .62, .4, .62, 5.15, 1.475, 'Under the kitchen cupboards'), ...ring('Study ceiling', [12.45, .3, 15.9, 5.9], 3.37), ...ring('Gym ceiling', gym, 3.37), li('cove', 7.2, 6.55, 13.3, 6.55, 3.37, 'Passage ceiling')] },
    shots: { ...A.shots, ground: { ...gs,
      Kitchen: [[[1.75, .55, 1.65], [1.5, 5.5, 1.3], 'Worktop round the corners'], [[1.62, 3.0, 1.65], [1.62, 5.9, 1.4], 'End wall and both corners'], [[1.2, 1.0, 1.65], [2.75, 3.9, 1.25], 'Fridges and hob'], [[1.25, 3.2, 1.65], [2.7, .5, 1.3], 'Ovens and terrace door']],
      Study: [[[13.0, 5.5, 1.65], [14.9, .6, 1.1], 'From the door toward the pool'], [[15.2, 3.0, 1.65], [12.5, 3.3, 1.3], 'Figure display and library'], [[13.1, .7, 1.65], [15.9, 4.4, 1.5], 'Thin rows of windows'], [[14.2, 1.0, 1.65], [14.7, 5.6, 1.2], 'Cupboard wall']],
      Gym: [[[11.0, 7.45, 1.65], [10.9, 10, 1.35], 'Thin rows of windows'], [[10.85, 7.45, 1.65], [12.0, 9.4, .95], 'Cable machine and weights'], [[11.0, 9.3, 1.65], [9.7, 7.9, 1.3], 'Mirror wall']],
      'Storage room': [[[1.9, 7.5, 1.65], [1.2, 10.2, 1.2], 'Shelves on three sides']],
      'Plant room': [[[6.45, 9.65, 1.6], [4.0, 9.9, .95], 'From the door']],
      Passage: [[[13.0, 6.55, 1.65], [9.7, 6.7, 1.35], 'Toward the entrance hall']],
      'Guest bedroom': [[[15.5, 7.1, 1.65], [12.8, 9.6, .9], 'Bed wall'], [[15.1, 9.9, 1.65], [14.2, 6.3, 1.1], 'Wardrobe and desk']] } },
    lights: { ...A.lights, ground: { ...gl, Study: [[14.2, 1.8, 2.7, .9], [14.2, 4.4, 2.7, .7]], Gym: [[11, 8.6, 2.7, .9]], 'Storage room': [[1.5, 8.8, 2.7, .7]], 'Plant room': [[5.9, 9.8, 2.2, .7], [3.6, 9.2, 1.3, .5]], 'Guest bedroom': [[14.2, 8.4, 2.7, .7]], Passage: [[11.5, 6.5, 2.7, .6]] } },
  };
})();
