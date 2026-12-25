/* Version C: no basement, no games room and no cinema. The living room grows toward the pool, and there is a store under the stairs.
   Built from version B (alt2.js), so everything not listed here is the same. */
const HOUSE_ALT3 = (() => {
  const B = HOUSE_ALT2, g = B.ground, f = B.first, at = (w, ...k) => k.every((v, i) => Math.abs(v - [w.x0, w.y0, w.x1, w.y1][i]) < .001);
  const drop = (list, ...ks) => { ks.forEach(k => { if (!list.some(w => at(w, ...k))) throw new Error('no wall ' + k); }); return list.filter(w => !ks.some(k => at(w, ...k))); };
  const roof = B.roof, GAR = [-14.6, 11.5, -7.6, 18], loop = (k, x0, y0, x1, y1, z, n) => [[x0, y0, x1, y0], [x1, y0, x1, y1], [x0, y1, x1, y1], [x0, y0, x0, y1]].map(p => ({ k, p, z, n })), li = (k, x0, y0, x1, y1, z, n) => ({ k, p: [x0, y0, x1, y1], z, n });
  const F0 = .5, living = i => i.x0 < 5 && i.y0 > 3 && i.y0 < 6.9 && ['slats', 'tv', 'rug', 'sofa', 'chaise', 'arm', 'coffee'].includes(i.t), rear = i => i.y0 > 9.9 && i.x0 > 5.65 || i.y0 > 13.4;
  return {
    ...B, v3: 1, front: F0, fire: ['ground', .7, 1.62], va: { exterior: [[2.6, 1.8, -6.5], 47, .6] }, site: { ...B.site, garage: GAR, drive: [-20.4, 11.9, -14.6, 17.6] },
    ground: {
      ...g, box: [-2, 15.2, -2, 15.4], base: { bottom: 0, top: LEN, left: 0, right: 13 },
      walls: [
        ...drop(g.walls, [0, 2.9, .3, 9.4], [.3, 2.9, 4.7, 3.2], [4.4, 3.2, 4.7, 3.9], [4.7, 3.6, 5.6, 3.9], [5.6, 0, 5.9, 3.9], [5.6, 9.1, 5.9, LEN], [12.7, LEN, 13, 16.68], [7.6, 9.95, 7.7, 11.0], [5.9, 11.0, 9.9, 11.1], [9.9, 9.95, 10.0, 12.8], [10.0, 12.7, 12.7, 12.8], [9.8, 13.2, 10.05, 13.45], [5.9, 9.85, 12.7, 9.95],
          [0, 13.48, .3, 16.68], [.3, 13.48, 5.6, 13.78], [0, 16.68, 5.6, 16.98], [5.6, 16.68, 13, 16.98], [5.6, 13.48, 5.7, 16.68]),
        // living room, 2.40 m further toward the pool
        { ...W(0, 2.9, .3, 9.4, [win(6.35, 6.95, 0, 2.6), arch(7.45, 8.8, 2.6, 1.9)]), clad: [-1] }, { ...N(0, F0, .3, 2.9), clad: [-1] }, { ...N(.3, F0, 5.6, F0 + .3, [slide(.9, 5.0)]), clad: [-1] }, W(5.6, 0, 5.9, 3.9, [slide(1.0, 2.8)]),
        // rear rooms inside the main block
        W(5.6, 9.1, 5.9, 13.18), W(5.6, 13.18, 12.7, LEN, [win(6.5, 8.1, .9, 2.4), slide(10.7, 12.5)]), W(5.9, 9.85, 12.7, 9.95, [door(7.95, 8.75, 'a', 1)]), W(9.0, 9.95, 9.1, 13.18, [door(10.1, 10.85, 'a', 1)]),
        // store under the stairs: the long side follows the underside of the upper flight
        N(9.1, 8.72, 9.2, 9.85, [door(9.0, 9.75, 'a', -1)]), { ...N(9.2, 8.72, 11.42, 8.85), under: [3.02, 1.62] },
      ],
      notes: [[8.88, 12.05, 'Glass display 2.20 m', -90], [.6, 3.82, 'TV 98" - 2.17 m', -90], [.6, 1.62, 'Fire 1.0 m', -90], [-.22, 1.62, 'Chimney', -90], [4.46, 3.4, 'Sofa 3.50 m', -90], [2.75, 5.3, 'L part 3.05 m', 0], [5.3, 10.72, 'Plant', -90], [6.95, 10.06, 'Library, 1.90 m', 0], [6.12, 11.65, 'Library, 2.70 m', -90]],
      over: g.over.filter(r => r[0] < 5),
      gone: [[.3, 2.9, 4.7, 3.2], [4.4, 3.2, 4.7, 3.9], [4.7, 3.6, 5.6, 3.9]],
      rooms: [
        { n: 'Living', r: [.3, .8, 5.6, 7.1], a: 30.5, fr: [[.3, .8, 5.6, 3.9], [.3, 3.9, 4.7, 7.1]], f: 'tile', at: [2.1, 6.8], src: 'Extended 2.40 m toward the pool. TV and fireplace share the outer wall' },
        { n: 'Store under stairs', r: [9.2, 7.7, 12.7, 9.85], a: 5.0, fr: [[9.2, 8.82, 12.7, 9.85], [11.42, 7.7, 12.7, 8.82]], f: 'tile', at: [11.0, 9.55], small: 1, txt: ['5.0 m², 2.9 to 1.5 m high'], src: 'New. Full height at the door, lower toward the back' },
        ...g.rooms.filter(r => !['Living', 'Bar store', 'Games room + cinema', 'Study', 'Gym', 'Courtyard'].includes(r.n) && !(r.n === 'Lobby' && r.r[1] > 9.9)).map(r => r.n === 'Stair' ? { ...r, fr: [[5.9, 7.65, 9.1, 9.85], [9.1, 7.65, 12.7, 8.72]] } : r),
        { n: 'Study', r: [5.9, 9.95, 9.0, 13.18], f: 'wood', at: [7.2, 11.3], small: 1, src: 'New, straight from the hall. Library on two walls, glass display wall for figures, garden window' },
        { n: 'Gym', r: [9.1, 9.95, 12.7, 13.18], f: 'tile', at: [10.35, 11.35], small: 1, src: 'Reached through the corner of the study, and from the garden' },
      ],
      items: [
        ...g.items.filter(i => !rear(i) && !living(i) && i.t !== 'fire360'), { t: 'stack', x0: -.55, y0: .95, x1: 0, y1: 2.3, f: 'e', h: 3.35 },
        { t: 'firefront', x0: .3, y0: .95, x1: .75, y1: 2.3, f: 'e' }, { t: 'slats', x0: .3, y0: 2.3, x1: .34, y1: 5.4, f: 'e', h: 2.95 }, { t: 'tv', x0: .34, y0: 2.32, x1: .75, y1: 5.3, f: 'e', big: 1 }, { t: 'rug', x0: 1.05, y0: 1.75, x1: 4.4, y1: 5.2, f: 'e', c: 'rugblue' },
        { t: 'sofa', x0: 3.72, y0: 2.0, x1: 4.7, y1: 5.5, f: 'w', corner: 3 }, { t: 'chaise', x0: 1.65, y0: 4.52, x1: 3.72, y1: 5.5, f: 's', wing: 1 }, { t: 'coffee', x0: 1.95, y0: 2.8, x1: 3.2, y1: 4.05, f: 'n', c: 'marsala' },
        { t: 'arm', x0: 2.45, y0: .95, x1: 3.2, y1: 1.7, f: 'n', c: 'tan' }, { t: 'arm', x0: .5, y0: 5.95, x1: 1.25, y1: 6.7, f: 'e', c: 'plum' }, { t: 'lampf', x0: .4, y0: 5.5, x1: .74, y1: 5.84, f: 'e' }, { t: 'hallbench', x0: 1.9, y0: 5.55, x1: 3.5, y1: 5.87, f: 'n' },
        { t: 'library', x0: 5.9, y0: 9.95, x1: 7.8, y1: 10.3, f: 'n' }, { t: 'library', x0: 5.9, y0: 10.3, x1: 6.25, y1: 13.0, f: 'e' }, { t: 'desk', x0: 6.5, y0: 12.48, x1: 8.2, y1: 13.18, f: 's', c: 'black' }, { t: 'arm', x0: 7.05, y0: 11.83, x1: 7.65, y1: 12.43, f: 'n', c: 'white' }, { t: 'display', x0: 8.65, y0: 10.95, x1: 9.0, y1: 13.15, f: 'w' },
        { t: 'gymrack', x0: 9.2, y0: 11.6, x1: 10.55, y1: 13.1, f: 's' }, { t: 'mirrorwall', x0: 9.1, y0: 11.1, x1: 9.14, y1: 13.15, f: 'e' }, { t: 'treadmill', x0: 10.95, y0: 11.55, x1: 12.65, y1: 12.35, f: 'w' }, { t: 'dumbbells', x0: 10.9, y0: 9.95, x1: 12.6, y1: 10.38, f: 'n' }, { t: 'mat', x0: 11.0, y0: 10.55, x1: 12.6, y1: 11.35, f: 'n' },
        { t: 'shelves', x0: 9.5, y0: 9.5, x1: 10.7, y1: 9.85, f: 's', h: 1.85 }, { t: 'boxes', x0: 10.9, y0: 9.1, x1: 11.4, y1: 9.8, f: 'w', hh: 1.2 }, { t: 'boxes', x0: 11.55, y0: 7.85, x1: 12.6, y1: 9.75, f: 'w', hh: 1.0 },
      ],
      dims: [...g.dims.filter(d => !(d[1] === 7.18 || d[1] === 7.12 || d[1] === 7.45 || d[1] > 9.95 && d[0] > 5.6 || d[1] > 13.4 || d[0] === 5.2 || d[0] === 4.9 || d[0] === 4.65 || d[0] < 4 && d[1] > 3 && d[1] < 6.5)),
        [.75, 3.4, 1.95, 3.4], [3.2, 3.4, 3.72, 3.4], [4.7, 2.3, 5.6, 2.3], [4.7, 5.25, 6.0, 5.25], [.75, 5.0, 1.65, 5.0], [2.95, 5.87, 2.95, 8.6, 'R'], [.75, 1.3, 2.45, 1.3], [3.95, .8, 3.95, 2.0, 'R'], [2.65, 4.05, 2.65, 4.52, 'R'], [2.75, 1.7, 2.75, 2.8, 'R'], [5.2, 3.9, 5.2, 9.06, 'R'], [6.25, 12.05, 7.05, 12.05], [7.65, 12.1, 8.65, 12.1], [8.45, 9.95, 8.45, 10.95, 'L'], [10.55, 12.85, 12.7, 12.85], [10.3, 9.95, 10.3, 11.0, 'R'], [9.35, 8.82, 9.35, 9.85, 'R']],
      chains: { bottom: [[0, .9, 5.0, 5.6, 6.65, 11.95, 13], [0, 5.6, 13]], left: [[F0, .95, 2.3, 6.35, 7.25, 8.95, 11.2], [F0, 11.2]], right: [[0, 3.1, 7.7, 9.9, LEN], [0, LEN]], top: [[0, 3.9, 5.6, 9.05, 13], [0, 13]] },
    },
    first: {
      ...f, box: [-2, 15.2, -2, 15.4], base: { bottom: 0, top: LEN, left: 0, right: 13 },
      walls: [
        ...drop(f.walls, [.3, 7.0, 5.6, 7.1], [.3, 2.9, 4.7, 3.2], [4.4, 3.2, 4.7, 3.9], [4.7, 3.6, 5.6, 3.9], [5.6, .3, 5.9, 13.18], [5.6, 13.48, 5.8, 16.78], [5.6, 16.78, 13, 16.98], [12.8, 13.48, 13, 16.78]),
        N(.3, 7.0, 5.6, 7.1, [{ ...gap(.4, 1.2, 2.1), k: 'pocket' }, { ...gap(4.1, 4.85, 2.1), k: 'pocket' }], 2.6), N(.3, 2.9, 5.6, 3.2, [slide(.8, 4.9, 2.35)], 3.2), W(5.6, .3, 5.9, 13.18, [win(1.5, 2.2, 1.5, 2.3), gap(5.25, 6.35, 2.3)], 2.85), { ...N(0, F0, 5.6, F0 + .08, [], 1.0), rail: 1 }, { ...N(0, F0 + .08, .08, 2.9, [], 1.0), rail: 1 },
      ],
      rooms: [
        ...f.rooms.filter(r => r.n !== 'Roof terrace').map(r => r.n === 'Master bedroom' ? { ...r, a: 20.1, fr: 0, at: [3.35, 4.4], src: 'Squared off: the corner with the small window is now a dressing table and cupboard' } : r.n === 'En suite' ? { ...r, at: [1.42, 7.72], src: 'Shower over the full wall, 2.00 x 1.10, with the toilet opposite and a sliding door' } : r.n === 'Walk-in' ? { ...r, src: 'Closets on three walls. The mirror moved to the bedroom, beside the door' } : r),
        { n: 'Master terrace', r: [.08, F0 + .08, 5.6, 2.9], f: 'stone', at: [4.65, 2.5], small: 1, open: 1, src: 'New, open air, over the longer living room' },
      ],
      items: [...f.items.filter(i => i.y0 < 13.4 && i.t !== 'flue' && !(i.y0 >= 7.1 && i.x1 <= 3.3 && ['shower', 'wc', 'vanity'].includes(i.t)) && !(i.x0 > 4.4 && i.x1 <= 5.6 && i.y0 < 5.2) && !(i.x0 >= 5.0 && i.x1 <= 5.6 && i.y0 > 7.1 && i.y1 < 9.2)), { t: 'stack', x0: -.55, y0: .95, x1: 0, y1: 2.3, f: 'e', h: 4.0 },
        // master bathroom: shower across the whole wall, toilet on the opposite wall, two basins between them
        { t: 'shower2', x0: 2.2, y0: 7.1, x1: 3.3, y1: 9.1, f: 'w' }, { t: 'wc', x0: .3, y0: 7.93, x1: .85, y1: 8.31, f: 'e' }, { t: 'vanity', x0: .35, y0: 8.6, x1: 2.05, y1: 9.1, f: 's', n: 2 },
        // the two chairs face each other across the table, with the pool on one side
        { t: 'arm', x0: .75, y0: 1.2, x1: 1.45, y1: 1.9, f: 'e', c: 'wicker' }, { t: 'arm', x0: 2.75, y0: 1.2, x1: 3.45, y1: 1.9, f: 'w', c: 'wicker' }, { t: 'coffee', x0: 1.72, y0: 1.22, x1: 2.48, y1: 1.88, f: 'n', c: 'stonetop' }, { t: 'planter', x0: .2, y0: .7, x1: 1.4, y1: 1.0, f: 'n' }, { t: 'planter', x0: 4.25, y0: .7, x1: 5.45, y1: 1.0, f: 'n' },
        { t: 'dresser', x0: 5.05, y0: 3.4, x1: 5.6, y1: 5.15, f: 'w' }, { t: 'pouf', x0: 4.55, y0: 3.72, x1: 4.97, y1: 4.14, f: 'w' }, { t: 'ward', x0: 3.4, y0: 7.12, x1: 3.95, y1: 8.45, f: 'e' }, { t: 'ward', x0: 5.0, y0: 7.12, x1: 5.6, y1: 9.1, f: 'w' }, { t: 'mirror', x0: 4.95, y0: 6.96, x1: 5.55, y1: 7.0, f: 's', h: 2.3 }],
      dims: [...f.dims.filter(d => !(d[0] === 3.5 && d[1] === 5.7)), [3.62, F0 + .08, 3.62, 2.9, 'R'], [1.45, 1.4, 1.72, 1.4], [3.5, 5.7, 5.6, 5.7], [3.98, 5.0, 5.05, 5.0], [3.95, 7.42, 5.0, 7.42], [3.15, 7.1, 3.15, 9.1, 'L'], [2.2, 7.3, 3.3, 7.3], [.85, 8.12, 2.2, 8.12], [1.9, 7.1, 1.9, 8.6, 'R']],
      chains: { bottom: [[0, .8, 4.9, 5.6, 6.65, 9.0, 9.6, 11.95, 13], [0, 5.6, 13]], left: [[F0, 2.9, 7.05, 9.4], [F0, 9.4]], right: [[0, 5.55, 7.65, 9.9, LEN], [0, LEN]], top: [[5.6, 13]] },
    },
    roof: {
      ...roof, walls: [N(0, 2.9, 5.6, 3.2, [], .4), ...roof.walls.filter(w => !(w.y0 < 3.7 && w.x0 !== 0) && !(w.x0 === 0 && w.y0 === 2.9))], rooms: roof.rooms.map(r => /Flat/.test(r.n) ? { ...r, fr: 0 } : r),
      items: roof.items.filter(i => i.t !== 'flue').concat({ t: 'stack', x0: -.55, y0: .95, x1: 0, y1: 2.3, f: 'e', h: .8 }), notes: roof.notes.filter(n => n[2] !== 'Chimney').concat([[-.95, 1.62, 'Chimney', -90]]), box: [-2, 9.6, 0, 12.6],
      dims: roof.dims.filter(d => d[0] !== 3.9 && d[0] !== 3.66), chains: { bottom: [[0, 5.6]], left: [[2.9, 7.05, 9.4, 11.2], [2.9, 11.2]] },
    },
    // surround sound 5.1.2: [name, x, y, height, kind]. Kinds: col = slim column at the TV, in = inside the TV unit, ceil = in the ceiling
    sound: { room: [-.4, 6.6, -.5, 7.9], ear: [4.25, 3.6, 1.05], rack: [.55, 3.35], z: 2.95, list: [['Front left', .37, 2.52, 1.2, 'col'], ['Centre', .62, 3.81, .4, 'in'], ['Front right', .37, 5.1, 1.2, 'col'], ['Subwoofer', .55, 4.42, .2, 'sub'], ['Side left', 5.05, 1.75, 2.95, 'ceil'], ['Side right', 5.05, 5.45, 2.95, 'ceil'], ['Height left', 2.4, 2.5, 2.95, 'ceil'], ['Height right', 2.4, 5.1, 2.95, 'ceil']] },
    // light strips: what they do, where they run, height above that floor. The 3D view, the lighting plan and the cost all read this list
    leds: {
      ground: [
        ...loop('cove', .85, 1.25, 4.75, 6.65, 2.95, 'Living room ceiling'), li('low', .79, 1.0, .79, 5.28, .13, 'Under the TV unit and hearth'), li('wall', .345, 2.55, .345, 5.07, 1.2, 'Behind the TV'),
        ...loop('cove', 6.35, 3.85, 9.55, 7.15, 2.95, 'Dining ceiling'), ...loop('cove', 10.2, 3.85, 12.0, 7.15, 2.95, 'Kitchen ceiling'), li('low', 10.31, 4.0, 10.31, 6.65, .06, 'Under the island'), li('low', 11.24, 4.0, 11.24, 6.65, .06, 'Under the island'), li('low', 12.06, 4.0, 12.06, 6.5, .06, 'Under the kitchen counter'),
        li('cove', 1.75, 8.02, 5.6, 8.02, 2.95, 'Entrance hall ceiling'), li('cove', 5.3, 4.3, 5.3, 7.3, 2.95, 'Hall to dining'), li('low', 2.55, 8.57, 3.75, 8.57, .78, 'Under the hall table'), li('low', .5, 9.53, 1.15, 9.53, .36, 'Under the guest WC basin'),
        ...loop('cove', 6.5, 10.55, 8.45, 12.85, 2.95, 'Study ceiling'), ...[.93, 1.33, 1.73, 2.13, 2.53, 2.86].map(z => li('shelf', 8.69, 11.0, 8.69, 13.1, z, 'Shelves of the glass display wall')), li('cove', 10.1, 10.3, 10.1, 12.9, 2.95, 'Gym ceiling'), li('cove', 11.7, 10.3, 11.7, 12.9, 2.95, 'Gym ceiling'), li('cove', 4.45, 9.65, 4.45, 11.1, 2.95, 'Side hall ceiling'), li('cove', 9.5, 9.0, 11.0, 9.0, 1.72, 'Store under stairs'),
      ],
      first: [
        ...loop('cove', .75, 3.65, 4.75, 6.55, 2.6, 'Master bedroom ceiling'), li('wall', 1.7, 6.955, 3.5, 6.955, .95, 'Behind the master headboard'), li('low', 1.68, 5.0, 1.68, 6.9, .07, 'Under the master bed'), li('low', 3.52, 5.0, 3.52, 6.9, .07, 'Under the master bed'), li('low', 1.72, 4.93, 3.48, 4.93, .07, 'Under the master bed'), li('low', 5.09, 3.42, 5.09, 4.45, .594, 'Under the dressing table'),
        li('cove', .5, 7.75, 2.0, 7.75, 2.6, 'En suite ceiling'), li('cove', 3.12, 7.2, 3.12, 9.0, 2.6, 'Over the shower wall'), li('low', .4, 8.56, 2.0, 8.56, .37, 'Under the en suite basins'), li('cove', 4.5, 7.3, 4.5, 8.4, 2.6, 'Walk-in ceiling'), li('cove', 6.05, 5.8, 7.85, 5.8, 2.8, 'Master entry ceiling'), li('cove', 8.65, 4.9, 8.65, 9.6, 2.8, 'Landing ceiling'),
        ...loop('cove', 6.3, .7, 8.85, 4.1, 2.8, 'Bedroom 2 ceiling'), ...loop('cove', 9.75, .7, 12.3, 5.1, 2.8, 'Bedroom 3 ceiling'), ...loop('cove', 8.6, 10.35, 12.3, 12.8, 2.8, 'Bedroom 4 ceiling'), li('wall', 12.655, 10.75, 12.655, 12.35, .95, 'Behind the bedroom 4 headboard'),
        li('cove', 7.0, 10.3, 7.0, 12.9, 2.8, 'Walk-in 2 ceiling'), li('cove', 9.8, 6.3, 12.3, 6.3, 2.8, 'Shared bathroom ceiling'), li('cove', 6.85, 8.0, 6.85, 9.6, 2.8, 'Laundry ceiling'),
      ],
      terrace: [li('low', .14, .66, 5.5, .66, .06, 'Master terrace rail'), li('low', .14, .7, .14, 2.85, .06, 'Master terrace rail')],
      out: [li('low', .85, .43, 5.05, .43, 2.48, 'Over the living room glass'), li('cove', 6.0, 2.92, 12.6, 2.92, 2.94, 'Covered veranda'), li('cove', .82, 7.35, .82, 8.85, 2.94, 'Front door porch'), li('low', -7.4, 12.66, -2.1, 12.66, .03, 'Path to the garage'), li('low', -15.3, 12.0, -15.3, 17.5, 2.52, 'Over the garage door'),
        li('pool', 5.42, -3.55, 13.18, -3.55, -.06, 'Pool edge'), li('pool', 5.42, -7.25, 13.18, -7.25, -.06, 'Pool edge'), li('pool', 5.45, -7.25, 5.45, -3.55, -.06, 'Pool edge'), li('pool', 13.15, -7.25, 13.15, -3.55, -.06, 'Pool edge')],
      treads: 16, // one strip of 1.0 m under every step of the main stair
    },
  };
})();
const ledLen = l => Math.hypot(l.p[2] - l.p[0], l.p[3] - l.p[1]);
// ceiling spots: an even grid in every room, about 1.7 m apart
const spotGrid = a => { const w = a[2] - a[0], d = a[3] - a[1], nx = Math.max(1, Math.round(w / 1.7)), ny = Math.max(1, Math.round(d / 1.7)); return { nx, ny, dx: w / nx, dy: d / ny, at: Array.from({ length: nx * ny }, (_, i) => [a[0] + (i % nx + .5) * w / nx, a[1] + (Math.floor(i / nx) + .5) * d / ny]) }; };
const litRooms = F => F.rooms.filter(r => !r.open && !/porch|veranda|Lift/i.test(r.n || ''));
// speaker cable: from the receiver in the TV unit, up the wall, across the ceiling, plus 1 m to connect
const soundRun = (H, s) => { const [rx, ry] = H.sound.rack, d = Math.abs(s[1] - rx) + Math.abs(s[2] - ry); return s[4] === 'ceil' ? H.sound.z - .3 + d + 1 : d + s[3] + 1; };
function soundSVG(H) { // living room with speakers, listening seat and cable routes
  const F = H.ground, Q = H.sound, [ex, ey] = Q.ear, [rx, ry] = Q.rack, [X0, X1, Y0, Y1] = Q.room;
  const after = ({ X, Y, o, text }) => {
    Q.list.forEach(s => { if (s[4] === 'ceil' || s[4] === 'wall') o.push(`<path class="cable" d="M${X(rx)} ${Y(ry)}H${X(s[1])}V${Y(s[2])}"/>`); }); o.push(`<circle class="ear" cx="${X(ex)}" cy="${Y(ey)}" r="9"/>`);
    Q.list.forEach(s => { o.push(`<line class="aim" x1="${X(s[1])}" y1="${Y(s[2])}" x2="${X(ex)}" y2="${Y(ey)}"/>`); });
    Q.list.forEach(([n, x, y, z, k]) => { const cx = X(x), cy = Y(y); o.push(k === 'ceil' ? `<circle class="spk c" cx="${cx}" cy="${cy}" r="9"/>` : k === 'sub' ? `<rect class="spk" x="${cx - 12}" y="${cy - 12}" width="24" height="24"/>` : `<rect class="spk" x="${cx - 5}" y="${cy - 9}" width="10" height="18"/>`); const right = x > ex + 2.5 || k === 'ceil', e = right && x < ex + 2.5 ? 'start' : x > ex ? 'end' : 'start'; text(cx + (e === 'end' ? -14 : 14), cy - 4, n, 'spn', `style="text-anchor:${e}"`); text(cx + (e === 'end' ? -14 : 14), cy + 9, 'height ' + m2(z), 'sps', `style="text-anchor:${e}"`); });
    text(X(ex) , Y(ey) + 22, 'Main seat', 'spn');
  };
  const keep = F.items.filter(i => ['sofa', 'chaise', 'tv', 'firefront', 'coffee', 'rug', 'arm', 'stack', 'hallbench', 'table', 'chair', 'island'].includes(i.t));
  return planSVG('ground', { ...H, ground: { ...F, title: 'Surround sound', detail: 1, box: Q.room, base: { bottom: Y0 + .4, top: Y1, left: X0 + .3, right: X1 }, items: keep, rooms: F.rooms.map(r => ({ ...r, n: '' })), dims: [], notes: [], over: [], gone: [], chains: { bottom: [], left: [] }, draw: 0, after } }).replace('class="plan"', 'class="plan sound"').replace('Surround sound plan with dimensions', 'Plan of the living room with speaker places');
}
function lightSVG(k, H) { // lighting plan: the floor plan without distances, with spots and strips on top
  const F = H[k], L = [...H.leds[k], ...(k === 'first' ? H.leds.terrace : H.leds.out.filter(l => l.k !== 'pool' && l.p[0] > -1))], T = H.stair;
  const after = ({ X, Y, o, text, S }) => {
    litRooms(F).forEach(r => (r.fr || [r.r]).forEach(a => spotGrid(a).at.forEach(([x, y]) => o.push(`<circle class="spot" cx="${X(x)}" cy="${Y(y)}" r="5"/>`))));
    if (k === 'ground') for (let j = 0; j < (T.led || 8); j++) [[T.x0 + j * T.going, T.y0, T.y1], [T.xl - j * T.going, T.y2, T.y3]].forEach(([x, a, b]) => o.push(`<line class="led low" x1="${X(x)}" y1="${Y(a)}" x2="${X(x)}" y2="${Y(b)}"/>`));
    L.forEach(l => { o.push(`<line class="led ${l.k}" x1="${X(l.p[0])}" y1="${Y(l.p[1])}" x2="${X(l.p[2])}" y2="${Y(l.p[3])}"/>`); });
    const seen = new Set(); L.forEach(l => { const n = ledLen(l), hz = l.p[1] === l.p[3], id = l.n + hz; if (n < 1 || seen.has(id)) return; seen.add(id); const q = /porch/i.test(l.n) ? .16 : l.k === 'cove' ? .5 : hz ? .5 : .74, x = X(l.p[0] + (l.p[2] - l.p[0]) * q), y = Y(l.p[1] + (l.p[3] - l.p[1]) * q); hz ? text(x, y - 5, m2(n), 'ln') : text(x - 5, y, m2(n), 'ln', `transform="rotate(-90 ${x - 5} ${y})"`); });
  };
  const rooms = F.rooms.map(r => { if (!r.n) return r; if (r.open || /porch|veranda/i.test(r.n)) return { ...r, txt: [] }; const g = (r.fr || [r.r]).map(spotGrid), n = g.reduce((s, q) => s + q.at.length, 0), b = g[0]; return { ...r, noArea: 0, small: 1, txt: [n + (n > 1 ? ' spots' : ' spot'), ...(b.nx > 1 && b.ny > 1 ? [`${m2(b.dx)} x ${m2(b.dy)} apart`] : b.at.length > 1 ? [`${m2(b.nx > 1 ? b.dx : b.dy)} apart`] : [])] }; });
  return planSVG(k, { ...H, [k]: { ...F, title: 'Lighting, ' + F.title.toLowerCase(), rooms, dims: [], notes: [], over: [], gone: [], after } }).replace('class="plan"', 'class="plan light"');
}
const ledSum = H => { const m = new Map(); [['Ground floor', [...H.leds.ground, { n: 'Main stair, under each step', p: [0, 0, H.leds.treads, 0] }]], ['First floor', [...H.leds.first, ...H.leds.terrace]], ['Outside', [...H.leds.out, { n: 'Garage ceiling', p: [0, 0, 15, 0] }]]].forEach(([f, L]) => { const q = new Map(); L.forEach(l => q.set(l.n, (q.get(l.n) || 0) + ledLen(l))); m.set(f, q); }); return m; };
