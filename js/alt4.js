/* Version E: version C with a guest bedroom on the ground floor, the study upstairs, a kitchen hidden behind a wood and mirror sliding door, and the island outside it.
   Built from version C (alt3.js), so everything not listed here is the same. */
const HOUSE_ALT4 = (() => {
  const C = HOUSE_ALT3, g = C.ground, f = C.first, l = C.loft, at = (w, k) => k.every((v, i) => Math.abs(v - [w.x0, w.y0, w.x1, w.y1][i]) < .001);
  const drop = (list, ...ks) => { ks.forEach(k => { if (!list.some(w => at(w, k))) throw new Error('no wall ' + k); }); return list.filter(w => !ks.some(k => at(w, k))); };
  const li = (k, x0, y0, x1, y1, z, n) => ({ k, p: [x0, y0, x1, y1], z, n }), loop = (k, x0, y0, x1, y1, z, n) => [li(k, x0, y0, x1, y0, z, n), li(k, x1, y0, x1, y1, z, n), li(k, x0, y1, x1, y1, z, n), li(k, x0, y0, x0, y1, z, n)];
  const N1 = (w, o = {}) => ({ ...w, nw: 1, ...o }), box = (i, x0, y0, x1, y1) => i.x0 >= x0 && i.x1 <= x1 && i.y0 >= y0 && i.y1 <= y1, chair = (x, y, f) => ({ t: 'chair', x0: x, y0: y, x1: x + .5, y1: y + .5, f, c: 'brown' }), stool = y => ({ t: 'stool', x0: 6.4, y0: y, x1: 6.76, y1: y + .36, f: 'e' });
  const gone = (...n) => q => !n.includes(q.n);
  return {
    ...C, v5: 1,
    ground: {
      ...g,
      walls: [
        ...drop(g.walls, [5.9, 3.1, 12.7, 3.4], [11.25, 7.55, 12.7, 7.7], [5.9, 9.85, 12.7, 9.95], [9, 9.95, 9.1, 13.18]),
        // the veranda glass is split: one door for the dining room, one for the kitchen
        W(5.9, 3.1, 12.7, 3.4, [slide(6.2, 9.1, 2.6), slide(10.3, 11.9, 2.6)]),
        // hidden kitchen: walls to the ceiling, and one leaf of wood and mirror that slides over the wood wall
        N1(W(9.6, 3.4, 9.72, 7.58, [{ a: 4.5, b: 5.8, z0: 0, z1: 2.6, k: 'mslide', side: -1 }])), N1(W(9.1, 7.58, 12.7, 7.7)),
        // guest bedroom: its own door from the hall. The gym is reached through the high end of the store
        W(5.9, 9.85, 12.7, 9.95, [door(7.95, 8.75, 'a', 1), door(9.3, 10.05, 'b', 1)]), W(9, 9.95, 9.1, 13.18),
      ],
      rooms: g.rooms.map(r => r.n === 'Study' ? { n: 'Guest bedroom', r: r.r, f: 'wood', at: [6.74, 11.24], small: 1, src: 'Where the study was in version C. Guests use the WC in the entrance and the shower upstairs' } : r.n === 'Dining' ? { ...r, r: [5.6, 3.4, 9.6, 7.65], at: [8.62, 5.5], small: 1, src: 'Island and table in one line. The island is for breakfast, drinks and serving, the cooking stays behind the mirror door' } : r.n === 'Kitchen' ? { ...r, r: [9.72, 3.4, 12.7, 7.58], at: [11.25, 6.35], small: 1, src: 'Two worktops with 1.74 m between them, tall cupboards, and its own door to the veranda' } : r.n === 'Gym' ? { ...r, src: 'Reached through the high end of the store under the stairs, and from the garden' } : r),
      items: [
        ...g.items.filter(i => !['table', 'chair', 'stool', 'island', 'sideboard'].includes(i.t) && !box(i, 5.9, 9.95, 9.01, 13.2) && !['shelves', 'mirrorwall'].includes(i.t)),
        { t: 'table', x0: 6.8, y0: 5.75, x1: 7.8, y1: 7.95, f: 'e', c: 'marble' }, ...[5.95, 6.65, 7.35].flatMap(y => [chair(6.3, y, 'e'), chair(7.8, y, 'w')]), chair(7.05, 7.95, 's'),
        { t: 'island', x0: 6.82, y0: 4.15, x1: 7.78, y1: 5.75, f: 'e' }, stool(4.4), stool(5.1),
        { t: 'slats', x0: 9.56, y0: 3.42, x1: 9.6, y1: 4.48, f: 'w', h: 2.95 }, { t: 'slats', x0: 9.56, y0: 5.82, x1: 9.6, y1: 7.56, f: 'w', h: 2.95 },
        ...[9.77, 10.42, 11.07].map(x => ({ t: 'tall', x0: x, y0: 6.98, x1: x + .65, y1: 7.58, f: 's', c: 'white' })), { t: 'tall', x0: 9.72, y0: 3.45, x1: 10.27, y1: 4.35, f: 'e', c: 'white' }, { t: 'counter', x0: 9.72, y0: 5.95, x1: 10.32, y1: 6.93, f: 'e', upper: 1 },
        { t: 'ward', x0: 5.9, y0: 9.95, x1: 7.75, y1: 10.55, f: 'n' }, { t: 'slats', x0: 8.96, y0: 10.85, x1: 9.0, y1: 13.16, f: 'w', h: 2.95 }, { t: 'bed', x0: 6.98, y0: 11.22, x1: 8.96, y1: 12.82, f: 'w', c: 'cream' }, { t: 'side', x0: 8.52, y0: 10.86, x1: 8.95, y1: 11.2, f: 'w' }, { t: 'side', x0: 8.52, y0: 12.84, x1: 8.95, y1: 13.16, f: 'w' }, { t: 'rug', x0: 6.5, y0: 11.0, x1: 8.4, y1: 13.0, f: 'w', c: 'rugcream' },
        { t: 'desk', x0: 5.9, y0: 11.55, x1: 6.32, y1: 12.75, f: 'e', c: 'white' }, { t: 'art', x0: 5.9, y0: 11.7, x1: 5.94, y1: 12.6, f: 'e', z: 1.2, h: .85, n: 4 },
        { t: 'mirrorwall', x0: 9.1, y0: 10.9, x1: 9.14, y1: 13.15, f: 'e' }, { t: 'shelves', x0: 10.15, y0: 9.5, x1: 10.85, y1: 9.85, f: 's', h: 1.85 },
      ],
      notes: [...g.notes.filter(n => !/Library|display/.test(n[2])), [9.36, 6.55, 'Mirror door 1.42 m', -90], [7.3, 4.95, 'Island 1.60 m', -90], [6.85, 10.2, 'Closet 1.85 m', 0]],
      dims: [...g.dims.filter(d => !(d[1] > 11.9 && d[0] < 9 || d[0] === 8.45 || d[0] === 6.95 && d[1] === 5.95 || d[1] === 3.6 && d[0] === 6.9 || d[0] === 4.7 && d[1] === 5.25 || d[0] === 10.3)), [4.7, 5.25, 6.4, 5.25], [4.7, 7.0, 6.3, 7.0], [7.78, 4.35, 9.6, 4.35], [8.3, 6.15, 9.56, 6.15], [7.3, 3.4, 7.3, 4.15, 'R'], [7.3, 8.45, 7.3, 9.85, 'R'], [10.32, 5.6, 12.06, 5.6], [11.2, 3.4, 11.2, 6.98, 'R'], [7.68, 10.55, 7.68, 11.22, 'R'], [10.3, 10.0, 10.3, 11.0, 'R'], [9.3, 10.3, 10.05, 10.3]],
      chains: { ...g.chains, bottom: [[0, .9, 5.0, 5.6, 6.65, 11.95, 13], [0, 5.6, 9.66, 13]] },
    },
    first: {
      ...f,
      walls: [
        ...drop(f.walls, [5.6, 13.18, 13, LEN], [8.1, 9.95, 8.2, 13.18]),
        W(5.6, 13.18, 13, LEN, [win(6.5, 7.9, .9, 2.4), win(9.2, 11.8, .85, 2.4)], 2.85),
      ],
      over: [...f.over.filter(o => o[1] < 9.9), [5.9, 9.95, 10.2, 13.18]],
      rooms: [...f.rooms.filter(gone('Bedroom 4', 'Walk-in 2')), { n: 'Study', r: [5.9, 9.95, 12.7, 13.18], f: 'wood', at: [9.95, 11.0], src: 'Bedroom 4 and its walk-in from version C, joined. Two work places at the garden window' }],
      items: [
        ...f.items.filter(i => !box(i, 5.89, 9.94, 12.71, 13.2)),
        { t: 'library', x0: 5.9, y0: 10.3, x1: 6.25, y1: 13.1, f: 'e' }, { t: 'library', x0: 5.9, y0: 9.95, x1: 7.95, y1: 10.3, f: 'n' },
        { t: 'display', x0: 12.35, y0: 10.2, x1: 12.7, y1: 13.1, f: 'w' },
        { t: 'desk', x0: 9.2, y0: 12.5, x1: 10.5, y1: 13.18, f: 's', c: 'black' }, { t: 'desk', x0: 10.5, y0: 12.5, x1: 11.8, y1: 13.18, f: 's', c: 'black' }, { t: 'arm', x0: 9.55, y0: 11.85, x1: 10.15, y1: 12.45, f: 'n', c: 'white' }, { t: 'arm', x0: 10.85, y0: 11.85, x1: 11.45, y1: 12.45, f: 'n', c: 'white' },
        { t: 'sofa', x0: 6.5, y0: 12.2, x1: 8.4, y1: 13.12, f: 's' }, { t: 'coffee', x0: 7.0, y0: 11.2, x1: 7.9, y1: 11.75, f: 'n', c: 'marsala' }, { t: 'rug', x0: 6.45, y0: 10.75, x1: 8.6, y1: 12.75, f: 'n', c: 'rugcream' }, { t: 'art', x0: 9.4, y0: 9.95, x1: 10.4, y1: 9.99, f: 'n', z: 1.2, h: .95, n: 3 }, { t: 'art', x0: 10.7, y0: 9.95, x1: 11.7, y1: 9.99, f: 'n', z: 1.2, h: .95, n: 5 },
      ],
      notes: [...(f.notes || []), [12.58, 11.65, 'Glass display 2.90 m', -90], [6.12, 11.7, 'Library, 2.80 m', -90], [6.95, 10.06, 'Library, 2.05 m', 0], [7.45, 12.85, 'Sofa 1.90 m', 0]],
      dims: [...f.dims.filter(d => !(d[1] > 9.9)), [11.45, 12.1, 12.35, 12.1], [8.4, 12.75, 9.2, 12.75], [7.45, 10.3, 7.45, 11.2, 'R'], [10.15, 11.95, 10.85, 11.95], [11.15, 9.99, 11.15, 11.85, 'R'], [7.75, 11.75, 7.75, 12.2, 'R']],
      chains: { ...f.chains, top: [[5.6, 6.5, 7.9, 9.2, 11.8, 13], [5.6, 13]] },
    },
    loft: { ...l, rooms: l.rooms.map(r => r.n === 'Bedroom 4' ? { ...r, n: 'Study' } : r.n === 'Loft store 3' ? { ...r, src: 'New, over part of the study' } : r) },
    leds: {
      ...C.leds,
      ground: [
        ...C.leds.ground.filter(gone('Study ceiling', 'Shelves of the glass display wall', 'Dining ceiling', 'Kitchen ceiling', 'Under the island')),
        ...loop('cove', 6.15, 3.9, 9.1, 7.15, 2.95, 'Dining ceiling'), ...loop('cove', 10.45, 3.9, 12.0, 6.7, 2.95, 'Kitchen ceiling'), li('low', 6.79, 4.2, 6.79, 5.7, .06, 'Under the island'), li('low', 7.81, 4.2, 7.81, 5.7, .06, 'Under the island'),
        ...loop('cove', 6.45, 10.7, 8.5, 12.75, 2.95, 'Guest bedroom ceiling'), li('wall', 8.955, 11.25, 8.955, 12.8, .95, 'Behind the guest headboard'),
      ],
      first: [
        ...C.leds.first.filter(gone('Bedroom 4 ceiling', 'Behind the bedroom 4 headboard', 'Walk-in 2 ceiling')),
        ...loop('cove', 6.5, 10.5, 12.0, 12.75, 2.8, 'Study ceiling'), ...[.93, 1.33, 1.73, 2.13, 2.53].map(z => li('shelf', 12.39, 10.25, 12.39, 13.05, z, 'Shelves of the glass display wall')),
      ],
    },
  };
})();
