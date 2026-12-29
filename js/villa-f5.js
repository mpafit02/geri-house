/* Version F5: version F4 with the garage moved against the house. The side door opens straight into it, so nobody gets wet between car and house.
   Upstairs the main suite is turned round: the bathroom has its own door from the bedroom and the suite hall is gone, so the store room is larger. The garage is drawn as a part of the ground floor, but it does not count in the 299.7 m² inside. */
Object.assign(PARTS_D, {
  gcar(w, d, b) { const g = (x0, y0, x1, y1) => b(x0, y0, x1, y1, .001, .005, 'grey', 1); g(0, 0, w, d); g(1.0, .16, 4.3, d - .16); g(1.75, .2, 3.5, d - .2); }, // outline for the plan, the cars themselves are drawn in the 3D scene
});
const HOUSE_F5 = (() => {
  const A = HOUSE_F4, g = A.ground, G = 3.4, H = 2.9, S = A.site, st = (w, ...e) => ({ ...w, clad: e, cm: 'ashlar' }), I = (t, x0, y0, x1, y1, d = 's', o = {}) => ({ t, x0, y0, x1, y1, f: d, ...o });
  const GA = [-7.0, 5.6, 0, 12.6], side = g.walls.find(w => w.x0 === 0 && w.y0 === .3), rest = g.walls.filter(w => w !== side), led = (x0, y0, x1, y1, z, n) => ({ k: 'cove', p: [x0, y0, x1, y1], z, n });
  // ---- first floor: bathroom at the west side with a door from the bedroom, bedroom beside it, store room in the place of the suite hall
  const PF = plotAt(17.19, 22.6, { gaps: [[6.6, 12.9], [18.5, 20.6]] }); // the house stands 10 m from the north and east sides, the garage 7 m from the road
  const f = A.first, LOW = 2.5, U = 3.1, R = (n, r, fl, at, o = {}) => ({ n, r, f: fl, at, small: 1, ...o }), old = i => i.x1 <= 6.75 && i.y0 >= 0 && !['acgrille', 'acreturn', 'cfan'].includes(i.t), slit = (a, b) => win(a, b, 2.05, 2.44);
  const F1 = {
    ...f,
    walls: [
      W(0, 0, 6.8, .3, [{ a: 3.0, b: 6.3, z0: 0, z1: 2.7, k: 'slide' }, win(.85, 1.9, .9, 2.7)], U), W(0, .3, .3, 10.3, [slit(.45, 1.85), win(3.8, 4.48, .9, 2.3)], U),
      W(2.43, .3, 2.55, 4.42, [door(1.35, 2.15, 'b', -1), { a: 3.47, b: 4.22, z0: 0, z1: 2.4, k: 'pocket' }], U), W(.3, 3.35, 2.43, 3.47, [], U), W(2.55, 4.3, 5.75, 4.42, [], U), W(2.88, 4.42, 3.0, 8.12, [], U), W(5.63, 4.42, 5.75, 6.97, [], U),
      ...f.walls.filter(w => !(w.x0 === 0 && (w.y0 === 0 || w.y0 === .3)) && !(w.x0 >= .3 && w.x1 <= 6.75 && w.y0 >= .3 && w.y1 <= 8.13 && !(w.x0 === 5.75 && w.y0 === 6.85))),
    ],
    rooms: [
      R('Main bedroom', [2.55, .3, 6.75, 6.85], 'wood', [5.0, 1.15], { fx: 'oak', low: LOW, lowfr: [[5.75, 4.3, 6.75, 6.85]], fr: [[2.55, .3, 6.75, 4.3], [5.75, 4.3, 6.75, 6.85]], a: 19.4, txt: ['4.20 x 4.00', '19.4 m² in all'], src: 'The bed looks at the pool. You enter from the landing by one door, with no separate hall' }),
      R('Main bathroom', [.3, .3, 2.43, 3.35], 'bath', [1.36, 1.62], { fx: 'slab', txt: ['6.5 m²'], src: 'Opens from the bedroom. The shower takes the whole end wall, 2.13 x 1.10 m, so two people fit. The toilet is on the opposite side of the basins' }),
      R('Dressing corner', [.3, 3.47, 2.88, 5.37], 'wood', [1.55, 4.75], { fx: 'oak', low: LOW, lowfr: [[.3, 4.42, 2.88, 5.37]], fr: [[.3, 3.47, 2.43, 4.42], [.3, 4.42, 2.88, 5.37]], a: 4.5, txt: ['4.5 m²'], src: 'Desk with a lit mirror beside a window, between the bedroom and the walk-in, with a sliding door' }),
      R('Walk-in', [.3, 5.37, 2.88, 10.3], 'wood', [1.59, 7.45], { fx: 'oak', low: LOW, fr: [[.3, 5.37, 2.88, 8.12], [.3, 8.12, 2.6, 10.3]], a: 12.1, txt: ['12.1 m²'], src: 'Wardrobes on both sides and at the end, about 12 m in all with the ones in the dressing corner' }),
      R('Store room', [3.0, 4.42, 6.75, 8.12], 'wood', [4.3, 7.3], { fx: 'oak', low: LOW, fr: [[3.0, 4.42, 5.63, 8.12], [5.63, 6.97, 6.75, 8.12]], a: 11.0, txt: ['11.0 m²'], src: 'Opens from the landing. The old suite hall is now part of the room. Shelves on three sides, and the ladder to the loft' }),
      ...f.rooms.filter(r => !['Main bedroom', 'Main bathroom', 'Suite hall', 'Dressing corner', 'Walk-in', 'Store room'].includes(r.n)),
    ],
    items: [
      I('slats', 2.6, 4.26, 5.72, 4.3, 's', { h: 3 }), I('bed', 3.4, 2.05, 5.3, 4.26, 's', { c: 'cream' }), I('side', 3.05, 3.92, 3.37, 4.26), I('side', 5.33, 3.86, 5.73, 4.26), I('rug', 3.0, 1.3, 5.8, 3.2, 'n', { c: 'greige' }), I('bench', 3.65, 1.5, 5.05, 1.95), I('arm', 2.65, .45, 3.35, 1.15, 'e', { c: 'plum' }), I('mirror', 6.71, 2.0, 6.75, 3.2, 'w', { h: 2.4 }), I('art', 6.71, .7, 6.75, 1.7, 'w', { z: 1.0, h: 1.2, n: 6 }),
      I('shower2', .3, 2.25, 2.43, 3.35, 's', { n: 1 }), I('vanity', .3, .4, .8, 1.9, 'e', { n: 2 }), I('wc', 1.88, .55, 2.43, .93, 'w'),
      I('dresser', .34, 3.47, 1.75, 3.95, 'n'), I('pouf', .8, 4.03, 1.18, 4.41, 'n'),
      I('dress', .3, 4.75, .9, 9.68, 'e', { h: 2.45 }), I('dress', .3, 9.7, 1.98, 10.3, 's', { h: 1.9 }), I('dress', 2.0, 8.25, 2.6, 10.3, 'w', { h: 2.45 }), I('dress', 2.28, 4.5, 2.88, 8.1, 'w', { h: 2.45 }),
      I('shelves', 3.0, 4.42, 5.6, 4.92, 'n', { h: 2.4 }), I('shelves', 3.0, 4.95, 3.5, 8.1, 'e', { h: 2.4 }), I('shelves', 5.13, 4.95, 5.63, 6.9, 'w', { h: 2.4 }),
      ...f.items.filter(i => !old(i)),
    ],
    dims: [[2.55, 2.9, 3.4, 2.9], [5.3, 2.9, 6.71, 2.9], [3.85, .3, 3.85, 1.5, 'R'], [.3, 2.8, 2.43, 2.8], [5.75, 5.6, 6.75, 5.6], [.8, .74, 1.88, .74], [1.75, 3.65, 2.43, 3.65], [.9, 6.6, 2.28, 6.6], [.9, 8.9, 2.0, 8.9], [3.5, 5.6, 5.13, 5.6], [3.75, 4.92, 3.75, 8.12, 'R'], [6.25, 6.97, 6.25, 8.12, 'R'], ...f.dims.filter(d => !(d[0] <= 6.75 && d[1] >= 0))],
    chains: { ...f.chains, bottom: [[0, .85, 1.9, 3.0, 6.3, ...f.chains.bottom[0].slice(5)], f.chains.bottom[1]], left: [[0, .45, 1.85, 3.8, 4.48, 10.6], [0, 10.6]] },
  };
  const ring = (n, [a, b, c, d], z = 3.07, e = .28) => [[a + e, b + e, c - e, b + e], [c - e, b + e, c - e, d - e], [a + e, d - e, c - e, d - e], [a + e, b + e, a + e, d - e]].map(p => ({ k: 'cove', p, z, n })), low = (p, n) => ({ k: 'low', p, z: .06, n });
  const ledF = [...ring('Main bedroom ceiling', [2.55, .3, 6.75, 4.3]), ...ring('Main bathroom ceiling', [.3, .3, 2.43, 3.35]), low([3.35, 2.1, 3.35, 3.9], 'Under the bed'), low([5.35, 2.1, 5.35, 3.8], 'Under the bed'), led(6.25, 4.7, 6.25, 6.55, 2.46, 'Main bedroom entrance ceiling'), led(4.3, 5.2, 4.3, 7.8, 2.46, 'Store room ceiling'), led(1.59, 5.0, 1.59, 8.0, 2.46, 'Walk-in ceiling'), ...A.leds.first.filter(l => !/^(Main bedroom|Main bathroom|Suite hall|Store room) ceiling$|Under the bed/.test(l.n) && !(l.n === 'Walk-in ceiling' && l.p[1] < 8))];
  const S1 = { ...A.shots.first }; delete S1['Suite hall'];
  Object.assign(S1, {
    'Main bedroom': [[[6.35, .6, 1.65], [3.7, 3.9, .95], 'Bed wall'], [[2.9, 1.6, 1.65], [5.6, -4, .5], 'Pool view'], [[6.3, 3.5, 1.65], [2.4, 1.9, 1.1], 'Door to the bathroom'], [[6.25, 6.4, 1.65], [5.2, 1.0, 1.2], 'From the landing door']],
    'Main bathroom': [[[2.1, .55, 1.65], [1.0, 3.2, 1.1], 'Shower for two'], [[2.15, 2.05, 1.65], [.4, .9, 1.15], 'Basins and thin window']],
    'Dressing corner': [[[1.95, 5.1, 1.62], [.8, 3.5, 1.0], 'Desk at the window'], [[1.6, 5.1, 1.6], [1.5, 9.8, 1.2], 'Toward the walk-in']],
    'Walk-in': [[[1.59, 4.9, 1.65], [1.5, 10, 1.1], 'Wardrobes on both sides'], [[1.45, 9.3, 1.65], [1.7, 5, 1.1], 'Toward the dressing corner']],
    'Store room': [[[4.95, 7.85, 1.65], [3.7, 4.7, 1.05], 'Shelves on three walls'], [[3.75, 7.6, 1.65], [6.7, 7.45, 1.2], 'Toward the door']],
  });
  return {
    ...A, first: F1, v10: 1, grid: { ...A.grid, plan: 'version F5', gar: { car: [7.0, 12.0], door: [-2.05, -1.15] } },
    ground: {
      ...g, box: [-10.2, 19.2, -6, 14.0], base: { ...g.base, left: -7.0 },
      walls: [...rest, st(W(0, .3, .3, 5.6, side.ops.filter(o => o.k === 'win'), G), -1), W(0, 5.6, .3, 10.3, side.ops.filter(o => o.k === 'door'), G),
        st(W(-7.0, 5.6, -6.7, 12.6, [{ a: 7.0, b: 12.0, z0: 0, z1: 2.3, k: 'gap' }], H), -1), W(-6.7, 5.6, 0, 5.9, [{ ...door(-2.05, -1.15, 'a', -1), z1: 2.2 }], H), W(-6.7, 12.3, 0, 12.6, [win(-5.6, -1.6, 2.1, 2.49)], H), W(-.3, 10.6, 0, 12.3, [], H)],
      rooms: [...g.rooms.map(r => r.n === 'Side hall' ? { ...r, src: 'Dry way in from the garage. The door between them is a fire door that closes by itself' } : r),
        { n: 'Garage', r: [-6.7, 5.9, 0, 12.3], f: 'stone', at: [-4.1, 6.82], fx: 'stone', small: 1, gar: 1, a: 42.4, fr: [[-6.7, 5.9, 0, 10.6], [-6.7, 10.6, -.3, 12.3]], txt: ['6.70 x 6.40', '42.4 m²'], src: 'Two cars side by side, joined to the house at the side door. Shelves on the house wall. Not in the 299.7 m² inside' }],
      items: [...g.items, I('gcar', -6.45, 7.25, -1.9, 9.13, 'n'), I('gcar', -6.45, 9.75, -1.9, 11.63, 'n'), I('shelves', -.5, 7.3, -.03, 10.5, 'w', { h: 2.2 }), I('ward', -1.7, 11.8, -.33, 12.28, 's')],
      dims: [...g.dims, [-5.9, 5.9, -5.9, 7.25, 'R'], [-1.9, 8.2, -.5, 8.2], [-3.9, 9.13, -3.9, 9.75, 'R'], [-.8, .3, -.8, 5.25, 'R']],
      chains: { ...g.chains, left: [[5.6, 7.0, 12.0, 12.6], [0, 10.6]], bottom: [...g.chains.bottom.slice(0, 2), [-7.0, 0, 16.2]], top: [g.chains.top[0].slice(1)] },
    },
    leds: { ...A.leds, ground: [...A.leds.ground, led(-6.2, 8.2, -.9, 8.2, 2.735, 'Garage ceiling'), led(-6.2, 10.7, -.9, 10.7, 2.735, 'Garage ceiling')], first: ledF },
    site: { ...S, E: PF, walk: [-16.6, 18.7, 11.5, 20.3], garage: GA, drive: [-14.7, 6.9, -7.0, 12.6], side: [-9.2, 12.6, 4.9, 14.2], back: [-2.4, 0, -.8, 5.6] },
    trees: plotTrees(PF, [[13.4, 16, 1.7], [2.4, 16.5, 1.5], [20, 18.6, 1.6]]),
    out: { ...A.out, zone: plotZone(PF), solid: [...A.out.solid.filter(s => !(s[0] < -7.5 && s[1] > 11)), [-7.0, 7.0, -6.7, 12.0, 1], [-6.45, 7.25, -1.9, 11.63, 0]] },
    doors: { ...A.doors, ground: [...A.doors.ground.filter(d => d[0] !== .7), [-1.6, 6.25, .7, 'Go outside', 'out', -1.6, 4.7, -Math.PI / 2]], out: [...A.doors.out.filter(d => d[0] !== -.7), [-1.6, 5.1, 1.0, 'Go inside', 'ground', -1.6, 6.75, 0]] },
    outside: (over, pose) => A.outside(over, pose).map(p => p.id !== 'garage' ? p : { ...p, angs: [pose([-14.2, 15.4, 1.7], [-6.6, 8.6, 1.5], { n: 'Drive and car door', wide: 1 }), pose([-11.5, 17.4, 1.7], [-1.0, 10.4, 2.2], { n: 'Joined to the house', wide: 1 }), pose([-5.0, 2.0, 1.65], [-.6, 6.2, 1.5], { n: 'Garden door', wide: 1 })] }),
    shots: { ...A.shots, ground: { ...A.shots.ground, Garage: [[[-6.3, 6.45, 1.65], [.2, 6.9, 1.2], 'Side door of the house'], [[-.75, 6.5, 1.65], [-6.4, 10.4, .9], 'Two cars'], [[-1.2, 11.2, 1.65], [-.3, 6.2, 1.2], 'Shelves on the house wall']], 'Side hall': [[[3.6, 6.35, 1.65], [-2.5, 6.65, 1.25], 'Toward the garage'], ...(A.shots.ground['Side hall'] || [])] }, first: S1 },
    lights: { ...A.lights, ground: { ...A.lights.ground, Garage: [[-3.4, 7.0, 2.4, .9], [-3.4, 10.6, 2.4, .8]] }, first: { ...(({ 'Suite hall': _, ...q }) => q)(A.lights.first), 'Main bedroom': [[4.4, 2.4, 2.6, .8], [6.25, 5.6, 2.2, .5]], 'Main bathroom': [[1.4, 1.4, 2.6, .8], [1.4, 2.8, 2.4, .5]], 'Dressing corner': [[1.3, 4.3, 2.0, .7]], 'Store room': [[4.3, 6.2, 2.2, .9]] } },
    loft: { ...A.loft, rooms: [{ ...A.loft.rooms[0], src: 'Over the walk-in, dressing corner, entrance of the main bedroom and store room. 0.7 m high at the sides, 1.65 m in the middle' }, ...A.loft.rooms.slice(1)] },
    va: { ...A.va, exterior: [[3.4, 1.2, -1.0], 52, .6], ground: [[4.9, .4, -4.6], 43, 1.5], first: [[4.9, 4.0, -4.6], 43, 1.5] },
  };
})();
