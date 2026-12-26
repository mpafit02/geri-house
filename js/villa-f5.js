/* Version F5: version F4 with the garage moved against the house. The side door opens straight into it, so nobody gets wet between car and house.
   The rooms of the house do not change. The garage is drawn as a part of the ground floor, but it does not count in the 299.7 m² inside. */
Object.assign(PARTS_D, {
  gcar(w, d, b) { const g = (x0, y0, x1, y1) => b(x0, y0, x1, y1, .001, .005, 'grey', 1); g(0, 0, w, d); g(1.0, .16, 4.3, d - .16); g(1.75, .2, 3.5, d - .2); }, // outline for the plan, the cars themselves are drawn in the 3D scene
});
const HOUSE_F5 = (() => {
  const A = HOUSE_F4, g = A.ground, G = 3.4, H = 2.9, S = A.site, st = (w, ...e) => ({ ...w, clad: e, cm: 'ashlar' }), I = (t, x0, y0, x1, y1, d = 's', o = {}) => ({ t, x0, y0, x1, y1, f: d, ...o });
  const GA = [-7.0, 5.6, 0, 12.6], side = g.walls.find(w => w.x0 === 0 && w.y0 === .3), rest = g.walls.filter(w => w !== side), led = (x0, y0, x1, y1, z, n) => ({ k: 'cove', p: [x0, y0, x1, y1], z, n });
  return {
    ...A, v10: 1, grid: { ...A.grid, plan: 'version F5', gar: { car: [7.0, 12.0], door: [-2.05, -1.15] } },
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
    leds: { ...A.leds, ground: [...A.leds.ground, led(-6.2, 8.2, -.9, 8.2, 2.735, 'Garage ceiling'), led(-6.2, 10.7, -.9, 10.7, 2.735, 'Garage ceiling')] },
    site: { ...S, garage: GA, drive: [-20, 6.9, -7.0, 12.6], side: [-9.2, 12.6, 4.9, 14.2], back: [-2.4, 0, -.8, 5.6] },
    trees: A.trees.map(t => t[0] === -14.5 ? [-15, 2.6, 1.7] : t),
    out: { ...A.out, solid: [...A.out.solid.filter(s => !(s[0] < -7.5 && s[1] > 11)), [-7.0, 7.0, -6.7, 12.0, 1], [-6.45, 7.25, -1.9, 11.63, 0]] },
    doors: { ...A.doors, ground: [...A.doors.ground.filter(d => d[0] !== .7), [-1.6, 6.25, .7, 'Go outside', 'out', -1.6, 4.7, -Math.PI / 2]], out: [...A.doors.out.filter(d => d[0] !== -.7), [-1.6, 5.1, 1.0, 'Go inside', 'ground', -1.6, 6.75, 0]] },
    outside: (over, pose) => A.outside(over, pose).map(p => p.id !== 'garage' ? p : { ...p, angs: [pose([-17.4, 14.6, 1.7], [-7, 9.4, 1.6], { n: 'Drive and car door', wide: 1 }), pose([-11.5, 17.4, 1.7], [-1.0, 10.4, 2.2], { n: 'Joined to the house', wide: 1 }), pose([-5.0, 2.0, 1.65], [-.6, 6.2, 1.5], { n: 'Garden door', wide: 1 })] }),
    shots: { ...A.shots, ground: { ...A.shots.ground, Garage: [[[-6.3, 6.45, 1.65], [.2, 6.9, 1.2], 'Side door of the house'], [[-.75, 6.5, 1.65], [-6.4, 10.4, .9], 'Two cars'], [[-1.2, 11.2, 1.65], [-.3, 6.2, 1.2], 'Shelves on the house wall']], 'Side hall': [[[3.6, 6.35, 1.65], [-2.5, 6.65, 1.25], 'Toward the garage'], ...(A.shots.ground['Side hall'] || [])] } },
    lights: { ...A.lights, ground: { ...A.lights.ground, Garage: [[-3.4, 7.0, 2.4, .9], [-3.4, 10.6, 2.4, .8]] } },
    va: { ...A.va, exterior: [[3.4, 1.2, -1.0], 52, .6], ground: [[4.9, .4, -4.6], 43, 1.5], first: [[4.9, 4.0, -4.6], 43, 1.5] },
  };
})();
