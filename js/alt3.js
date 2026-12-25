/* Version C: no basement, no games room and no cinema. The living room grows toward the pool, and there is a store under the stairs.
   Built from version B (alt2.js), so everything not listed here is the same. */
const HOUSE_ALT3 = (() => {
  const B = HOUSE_ALT2, g = B.ground, f = B.first, at = (w, ...k) => k.every((v, i) => Math.abs(v - [w.x0, w.y0, w.x1, w.y1][i]) < .001);
  const drop = (list, ...ks) => { ks.forEach(k => { if (!list.some(w => at(w, ...k))) throw new Error('no wall ' + k); }); return list.filter(w => !ks.some(k => at(w, ...k))); };
  const F0 = .5, living = i => i.x0 < 5 && i.y0 > 3 && i.y0 < 6.9 && ['slats', 'tv', 'rug', 'sofa', 'chaise', 'arm', 'coffee'].includes(i.t), rear = i => i.y0 > 9.9 && i.x0 > 5.65 || i.y0 > 13.4;
  return {
    ...B, v3: 1, front: F0,
    ground: {
      ...g, box: [-2, 15.2, -2, 15.4], base: { bottom: 0, top: LEN, left: 0, right: 13 },
      walls: [
        ...drop(g.walls, [0, 2.9, .3, 9.4], [.3, 2.9, 4.7, 3.2], [4.4, 3.2, 4.7, 3.9], [4.7, 3.6, 5.6, 3.9], [5.6, 0, 5.9, 3.9], [5.6, 9.1, 5.9, LEN], [12.7, LEN, 13, 16.68], [7.6, 9.95, 7.7, 11.0], [5.9, 11.0, 9.9, 11.1], [9.9, 9.95, 10.0, 12.8], [10.0, 12.7, 12.7, 12.8], [9.8, 13.2, 10.05, 13.45],
          [0, 13.48, .3, 16.68], [.3, 13.48, 5.6, 13.78], [0, 16.68, 5.6, 16.98], [5.6, 16.68, 13, 16.98], [5.6, 13.48, 5.7, 16.68]),
        // living room, 2.40 m further toward the pool
        { ...W(0, 2.9, .3, 9.4, [win(6.35, 6.95, 0, 2.6), arch(7.45, 8.8, 2.6, 1.9)]), clad: [-1] }, { ...N(0, F0, .3, 2.9, [win(1.05, 1.65, 0, 2.5)]), clad: [-1] }, { ...N(.3, F0, 5.6, F0 + .3, [slide(.9, 5.0)]), clad: [-1] }, W(5.6, 0, 5.9, 3.9, [slide(1.0, 2.8)]),
        // rear rooms inside the main block
        W(5.6, 9.1, 5.9, 13.18), W(5.6, 13.18, 12.7, LEN, [win(6.5, 8.1, .9, 2.4), slide(10.7, 12.5)]), N(7.6, 9.95, 7.7, 11.25), N(7.7, 11.15, 9.0, 11.25, [door(8.0, 8.75, 'b', 1)]), W(9.0, 9.95, 9.1, 13.18, [door(10.2, 10.95, 'a', 1)]),
        // store under the stairs: the long side follows the underside of the upper flight
        N(9.1, 8.72, 9.2, 9.85, [door(9.0, 9.75, 'a', -1)]), { ...N(9.2, 8.72, 11.42, 8.85), under: [3.02, 1.62] },
      ],
      notes: [[.6, 3.45, 'TV 98" - 2.17 m', -90], [4.46, 3.4, 'Sofa 3.50 m', -90], [2.75, 5.3, 'L part 3.05 m', 0], [5.3, 10.72, 'Plant', -90], [6.75, 10.06, 'Library, 1.70 m', 0], [6.12, 11.35, 'Library, 2.10 m', -90]],
      over: [...g.over.filter(r => r[0] < 5), [7.7, 9.95, 9.0, 11.15]],
      gone: [[.3, 2.9, 4.7, 3.2], [4.4, 3.2, 4.7, 3.9], [4.7, 3.6, 5.6, 3.9]],
      rooms: [
        { n: 'Living', r: [.3, .8, 5.6, 7.1], a: 30.5, fr: [[.3, .8, 5.6, 3.9], [.3, 3.9, 4.7, 7.1]], f: 'tile', at: [2.2, 6.3], src: 'Extended 2.40 m toward the pool' },
        { n: 'Store under stairs', r: [9.2, 7.7, 12.7, 9.85], a: 5.0, fr: [[9.2, 8.82, 12.7, 9.85], [11.42, 7.7, 12.7, 8.82]], f: 'tile', at: [11.0, 9.55], small: 1, txt: ['5.0 m², 2.9 to 1.5 m high'], src: 'New. Full height at the door, lower toward the back' },
        ...g.rooms.filter(r => !['Living', 'Bar store', 'Games room + cinema', 'Study', 'Gym', 'Courtyard'].includes(r.n) && !(r.n === 'Lobby' && r.r[1] > 9.9)).map(r => r.n === 'Stair' ? { ...r, fr: [[5.9, 7.65, 9.1, 9.85], [9.1, 7.65, 12.7, 8.72]] } : r),
        { n: 'Lobby', r: [7.7, 9.95, 9.0, 11.15], f: 'tile', at: [8.35, 10.35], small: 1, src: 'New' },
        { n: 'Study', r: [5.9, 9.95, 9.0, 13.18], a: 8.2, fr: [[5.9, 9.95, 7.6, 13.18], [7.6, 11.25, 9.0, 13.18]], f: 'wood', at: [7.0, 11.0], small: 1, txt: ['L-shaped', '8.2 m²'], src: 'New, library on two walls, garden window' },
        { n: 'Gym', r: [9.1, 9.95, 12.7, 13.18], f: 'tile', at: [10.35, 11.35], small: 1, src: 'Inside the main block, opens to the garden' },
      ],
      items: [
        ...g.items.filter(i => !rear(i) && !living(i)),
        { t: 'slats', x0: .3, y0: 1.95, x1: .34, y1: 5.15, f: 'e', h: 2.95 }, { t: 'tv', x0: .34, y0: 2.05, x1: .75, y1: 5.0, f: 'e', big: 1 }, { t: 'rug', x0: 1.05, y0: 1.75, x1: 4.4, y1: 5.2, f: 'e', c: 'rugblue' },
        { t: 'sofa', x0: 3.72, y0: 2.0, x1: 4.7, y1: 5.5, f: 'w', corner: 3 }, { t: 'chaise', x0: 1.65, y0: 4.52, x1: 3.72, y1: 5.5, f: 's', wing: 1 }, { t: 'coffee', x0: 1.95, y0: 2.8, x1: 3.2, y1: 4.05, f: 'n', c: 'marsala' },
        { t: 'arm', x0: 1.3, y0: 1.0, x1: 2.0, y1: 1.7, f: 'n', c: 'tan' }, { t: 'arm', x0: 2.35, y0: 1.0, x1: 3.05, y1: 1.7, f: 'n', c: 'tan' }, { t: 'arm', x0: .6, y0: 6.1, x1: 1.3, y1: 6.8, f: 's', c: 'plum' },
        { t: 'library', x0: 5.9, y0: 9.95, x1: 7.6, y1: 10.3, f: 'n' }, { t: 'library', x0: 5.9, y0: 10.3, x1: 6.25, y1: 12.4, f: 'e' }, { t: 'desk', x0: 6.55, y0: 12.5, x1: 8.05, y1: 13.18, f: 's', c: 'black' }, { t: 'arm', x0: 7.0, y0: 11.85, x1: 7.6, y1: 12.45, f: 'n', c: 'white' }, { t: 'art', x0: 8.96, y0: 12.1, x1: 9.0, y1: 13.0, f: 'w', z: 1.05, h: 1.0, n: 7 },
        { t: 'gymrack', x0: 9.2, y0: 11.6, x1: 10.55, y1: 13.1, f: 's' }, { t: 'mirrorwall', x0: 9.1, y0: 11.1, x1: 9.14, y1: 13.15, f: 'e' }, { t: 'treadmill', x0: 10.95, y0: 11.55, x1: 12.65, y1: 12.35, f: 'w' }, { t: 'dumbbells', x0: 10.9, y0: 9.95, x1: 12.6, y1: 10.38, f: 'n' }, { t: 'mat', x0: 11.0, y0: 10.55, x1: 12.6, y1: 11.35, f: 'n' },
        { t: 'shelves', x0: 9.5, y0: 9.5, x1: 10.7, y1: 9.85, f: 's', h: 1.85 }, { t: 'boxes', x0: 10.9, y0: 9.1, x1: 11.4, y1: 9.8, f: 'w', hh: 1.2 }, { t: 'boxes', x0: 11.55, y0: 7.85, x1: 12.6, y1: 9.75, f: 'w', hh: 1.0 },
      ],
      dims: [...g.dims.filter(d => !(d[1] > 9.95 && d[0] > 5.6 || d[1] > 13.4 || d[0] === 5.2 || d[0] === 4.9 || d[0] === 4.65 || d[0] < 4 && d[1] > 3 && d[1] < 6.5)),
        [.75, 3.4, 1.95, 3.4], [3.2, 3.4, 3.72, 3.4], [4.7, 2.3, 5.6, 2.3], [4.7, 5.25, 6.0, 5.25], [.75, 5.0, 1.65, 5.0], [3.4, 5.5, 3.4, 6.95, 'R'], [3.95, .8, 3.95, 2.0, 'R'], [2.65, 4.05, 2.65, 4.52, 'R'], [5.2, 3.9, 5.2, 9.06, 'R'], [6.25, 12.05, 7.0, 12.05], [10.55, 12.85, 12.7, 12.85], [10.3, 9.95, 10.3, 11.0, 'R'], [9.35, 8.82, 9.35, 9.85, 'R']],
      chains: { bottom: [[0, .9, 5.0, 5.6, 6.65, 11.95, 13], [0, 5.6, 13]], left: [[F0, 2.9, 6.35, 7.25, 8.95, 11.2], [F0, 11.2]], right: [[0, 3.1, 7.7, 9.9, LEN], [0, LEN]], top: [[0, 3.9, 5.6, 9.05, 13], [0, 13]] },
    },
    first: {
      ...f, box: [-2, 15.2, -2, 15.4], base: { bottom: 0, top: LEN, left: 0, right: 13 },
      walls: [
        ...drop(f.walls, [5.6, .3, 5.9, 13.18], [5.6, 13.48, 5.8, 16.78], [5.6, 16.78, 13, 16.98], [12.8, 13.48, 13, 16.78]),
        W(5.6, .3, 5.9, 13.18, [win(1.5, 2.2, 1.5, 2.3), gap(5.25, 6.35, 2.3)], 2.85), { ...N(0, F0, 5.6, F0 + .08, [], 1.0), rail: 1 }, { ...N(0, F0 + .08, .08, 2.9, [], 1.0), rail: 1 },
      ],
      rooms: [
        ...f.rooms.filter(r => r.n !== 'Roof terrace'),
        { n: 'Master terrace', r: [.08, F0 + .08, 5.6, 2.9], a: 13.4, fr: [[.08, F0 + .08, 5.6, 2.9], [4.7, 2.9, 5.6, 3.6]], f: 'stone', at: [4.65, 1.75], small: 1, open: 1, src: 'New, open air, over the longer living room' },
      ],
      items: [...f.items.filter(i => i.y0 < 13.4), { t: 'arm', x0: .5, y0: 1.2, x1: 1.15, y1: 1.85, f: 'w', c: 'wicker' }, { t: 'arm', x0: 2.45, y0: 1.2, x1: 3.1, y1: 1.85, f: 'e', c: 'wicker' }, { t: 'coffee', x0: 1.45, y0: 1.2, x1: 2.15, y1: 1.85, f: 'n', c: 'stonetop' }],
      dims: [...f.dims, [3.35, F0 + .08, 3.35, 2.9, 'R']],
      chains: { bottom: [[0, .8, 4.1, 5.6, 6.65, 9.0, 9.6, 11.95, 13], [0, 5.6, 13]], left: [[F0, 2.9, 7.05, 9.4], [F0, 9.4]], right: [[0, 5.55, 7.65, 9.9, LEN], [0, LEN]], top: [[5.6, 13]] },
    },
  };
})();
