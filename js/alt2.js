/* Version B: no basement. All bedrooms upstairs; games room, cinema, gym and study at the rear of the ground floor.
   Built from version A (alt.js), so everything not listed here is the same. */
const HOUSE_ALT2 = (() => {
  const A = HOUSE_ALT, g = A.ground, f = A.first, l = A.loft, LX = 16.98, at = (w, ...k) => k.every((v, i) => Math.abs(v - [w.x0, w.y0, w.x1, w.y1][i]) < .001);
  const drop = (list, ...ks) => { ks.forEach(k => { if (!list.some(w => at(w, ...k))) throw new Error('no wall ' + k); }); return list.filter(w => !ks.some(k => at(w, ...k))); };
  const rear = i => i.y0 > 9.9 && i.x0 > 5.65 || i.y0 > 13.4;
  const { basement, bstair, ...rest } = A;
  return {
    ...rest, v2: 1,
    ground: {
      ...g, bst: 0,
      walls: [
        ...drop(g.walls, [5.6, 13.18, 12.7, LEN], [5.6, 9.1, 5.9, 13.18], [9.0, 9.95, 9.1, 13.18], [7.7, 9.95, 7.8, 13.18], [12.7, 0, 13, LEN], [12.7, LEN, 13, 16.68], [5.7, 14.75, 8.5, 14.85], [9.4, 13.48, 9.5, 16.68], [3.9, 11.35, 5.6, 11.6], [8.45, 15.75, 8.55, 16.68]),
        W(5.6, 9.1, 5.9, LEN, [win(11.75, 13.1, 0, 2.4)]), W(12.7, 0, 13, LEN, [win(8.3, 9.1, 1.8, 3), win(10.55, 12.1, .9, 2.5)]), N(12.7, LEN, 13, 16.68),
        N(7.6, 9.95, 7.7, 11.0), N(5.9, 11.0, 9.9, 11.1, [door(6.3, 7.05, 'a', 1), door(8.75, 9.6, 'b', 1)]), N(3.9, 11.35, 5.6, 11.6, [{ ...win(4.0, 4.85, 0, 2.3), k: 'glassdoor', hinge: 'a', side: 1 }]), N(9.9, 9.95, 10.0, 12.8, [door(10.05, 10.8, 'a', 1)]), N(10.0, 12.7, 12.7, 12.8), N(9.8, 13.2, 10.05, 13.45),
      ],
      notes: [...g.notes.slice(0, 3), [5.3, 10.72, 'Plant', -90], [11.35, 12.46, 'Library, 2.70 m', 0], [11.8, 10.06, 'Library, 1.80 m', 0], [7.1, 16.4, 'Mini bar, 2.30 m', 0], [11.35, 16.44, 'Screen 100"', 0]],
      over: [...g.over.filter(r => r[0] < 5), [5.9, 9.95, 7.6, 11.0], [7.7, 9.95, 9.9, 11.0]],
      gone: [[5.9, 13.18, 9.8, LEN], [10.05, 13.18, 12.7, LEN]],
      rooms: [
        ...g.rooms.filter(r => !['Side porch', 'Bathroom 1', 'Rear hall', 'Bedroom 4', 'Bedroom 5', 'Study', 'Courtyard'].includes(r.n) && !(r.r[1] > 13.4)),
        { n: 'Side hall + plant', r: [3.9, 9.4, 5.6, 11.35], f: 'tile', at: [4.52, 10.85], small: 1, src: 'Side porch in the original, now closed in' }, { n: 'Bar store', r: [5.9, 9.95, 7.6, 11.0], f: 'tile', at: [6.75, 10.83], small: 1, src: 'New, opens to the games room' },
        { n: 'Lobby', r: [7.7, 9.95, 9.9, 11.0], f: 'tile', at: [9.3, 10.4], small: 1, src: 'New, keeps noise away from the stair' },
        { n: 'Games room + cinema', r: [5.9, 11.1, 12.7, 16.68], a: 33.8, fr: [[5.9, 11.1, 9.9, 13.48], [5.7, 13.48, 9.9, 16.68], [9.9, 12.8, 12.7, 16.68]], f: 'wood', at: [6.95, 11.62], small: 1, src: 'L-shaped. Pool table, bar, 6 cinema seats' },
        { n: 'Study', r: [10.0, 9.95, 12.7, 12.7], f: 'wood', at: [10.62, 11.78], small: 1, src: 'New, library on two walls' },
        { n: 'Gym', r: [.3, 13.78, 5.6, 16.68], f: 'tile', at: [3.35, 14.38], small: 1, src: 'From the basement, opens to the courtyard' },
        { n: 'Courtyard', r: [0, 11.2, 5.6, 13.48], f: 'stone', at: [2.0, 12.45], small: 1, open: 1, src: 'Open air, between gym and games room' },
      ],
      items: [
        ...g.items.filter(i => !rear(i)),
        { t: 'mirror', x0: 7.75, y0: 10.96, x1: 8.65, y1: 11.0, f: 's', h: 2.4 },
        { t: 'pooltable', x0: 7.39, y0: 12.7, x1: 8.41, y1: 14.53, f: 'e' }, { t: 'bar', x0: 5.95, y0: 16.28, x1: 8.25, y1: 16.68, f: 's' },
        { t: 'slats', x0: 9.9, y0: 16.64, x1: 12.7, y1: 16.68, f: 's', h: 2.95 }, { t: 'screen', x0: 10.2, y0: 16.54, x1: 12.49, y1: 16.64, f: 's' },
        { t: 'cseats', x0: 10.55, y0: 13.95, x1: 12.65, y1: 14.7, f: 'n', n: 3, c: 'cinered' }, { t: 'podium', x0: 10.4, y0: 12.8, x1: 12.7, y1: 13.75, f: 'n' }, { t: 'cseats', x0: 10.55, y0: 12.9, x1: 12.65, y1: 13.65, f: 'n', n: 3, c: 'cinered', lift: .18 },
        ...[0, 1, 2].map(k => ({ t: 'art', x0: 12.66, y0: 13.2 + k * .95, x1: 12.7, y1: 13.85 + k * .95, f: 'w', z: 1.35, h: .95, n: [4, 5, 6][k] })), { t: 'art', x0: 7.4, y0: 11.1, x1: 8.45, y1: 11.14, f: 'n', z: 1.1, h: .9, n: 2 },
        { t: 'library', x0: 10.0, y0: 12.35, x1: 12.7, y1: 12.7, f: 's' }, { t: 'library', x0: 10.9, y0: 9.95, x1: 12.7, y1: 10.3, f: 'n' }, { t: 'desk', x0: 12.05, y0: 10.7, x1: 12.7, y1: 11.95, f: 'w', c: 'black' }, { t: 'arm', x0: 11.35, y0: 11.05, x1: 11.95, y1: 11.65, f: 'e', c: 'white' }, { t: 'art', x0: 10.0, y0: 11.3, x1: 10.04, y1: 12.2, f: 'e', z: 1.05, h: 1.0, n: 7 },
        { t: 'treadmill', x0: .5, y0: 14.75, x1: 1.35, y1: 16.6, f: 's' }, { t: 'treadmill', x0: 1.75, y0: 14.95, x1: 2.45, y1: 16.6, f: 's' }, { t: 'gymrack', x0: 3.0, y0: 15.05, x1: 4.4, y1: 16.6, f: 's' }, { t: 'dumbbells', x0: 5.15, y0: 14.9, x1: 5.6, y1: 16.6, f: 'w' }, { t: 'mirrorwall', x0: .3, y0: 14.7, x1: .34, y1: 16.65, f: 'e' }, { t: 'mat', x0: .5, y0: 13.85, x1: 2.4, y1: 14.65, f: 'n' },
        { t: 'shelves', x0: 5.9, y0: 9.95, x1: 7.6, y1: 10.3, f: 'n' }, { t: 'tank', x0: 4.98, y0: 9.45, x1: 5.58, y1: 10.05, f: 's' }, { t: 'ward', x0: 5.0, y0: 10.12, x1: 5.6, y1: 11.32, f: 'w' },
      ],
      dims: [...g.dims.filter(d => !(d[1] > 9.95 && d[0] > 5.6 || d[1] > 13.4)), [3.9, 11.05, 5.0, 11.05], [5.9, 12.95, 7.39, 12.95], [8.41, 12.74, 9.9, 12.74], [8.2, 11.1, 8.2, 12.7, 'R'], [7.9, 14.53, 7.9, 16.28, 'R'], [5.7, 15.5, 12.7, 15.5], [11.6, 14.7, 11.6, 16.54, 'R'], [11.22, 10.3, 11.22, 12.35, 'R'], [2.45, 15.9, 3.0, 15.9], [4.4, 15.9, 5.15, 15.9]],
      chains: { ...g.chains, top: [[0, 5.65, 13], [0, 13]], right: [[0, 3.1, 7.7, 9.9, 12.75, LX], [0, LX]] },
    },
    first: {
      ...f,
      walls: [
        ...drop(f.walls, [5.9, 9.85, 12.7, 9.95], [5.6, 13.18, 13, LEN]), W(5.6, 13.18, 13, LEN, [slide(9.4, 11.6, 2.4)], 2.85),
        W(5.9, 9.85, 12.7, 9.95, [door(8.25, 9.0, 'a', 1)], 2.85), W(8.1, 9.95, 8.2, 13.18, [door(11.0, 11.75, 'a', -1)], 2.85),
      ],
      over: [...f.over, [5.9, 9.95, 8.1, 13.18], [8.2, 9.95, 10.2, 13.18]], gone: [[9.35, 3.6, 12.7, 3.7]],
      rooms: [
        ...f.rooms.filter(r => !['Cinema + games', 'Roof terrace'].includes(r.n)),
        { n: 'Bedroom 4', r: [8.2, 9.95, 12.7, 13.18], f: 'wood', at: [9.65, 11.75], src: 'Moved up from the ground floor' }, { n: 'Walk-in 2', r: [5.9, 9.95, 8.1, 13.18], f: 'wood', at: [7.1, 10.75], small: 1, src: 'For bedroom 4. Could become a bathroom' },
        { ...f.rooms.find(r => r.n === 'Roof terrace'), src: 'Open air, over the games room' },
      ],
      items: [
        ...f.items.filter(i => !(i.y0 > 9.9 && i.y0 < 13.3)),
        { t: 'bed', x0: 10.7, y0: 10.75, x1: 12.66, y1: 12.35, f: 'w', c: 'cream' }, { t: 'side', x0: 12.2, y0: 10.27, x1: 12.65, y1: 10.7, f: 'w' }, { t: 'side', x0: 12.2, y0: 12.4, x1: 12.65, y1: 12.83, f: 'w' }, { t: 'slats', x0: 12.66, y0: 9.97, x1: 12.7, y1: 13.16, f: 'w', h: 2.8 },
        { t: 'desk', x0: 9.4, y0: 9.95, x1: 10.6, y1: 10.45, f: 'n', c: 'white' }, { t: 'art', x0: 9.45, y0: 9.95, x1: 10.55, y1: 9.99, f: 'n', z: 1.2, h: .85, n: 3 }, { t: 'mirror', x0: 8.2, y0: 11.95, x1: 8.24, y1: 13.05, f: 'e', h: 2.3 }, { t: 'rug', x0: 9.9, y0: 10.6, x1: 12.0, y1: 12.6, f: 'n', c: 'rugcream' },
        { t: 'ward', x0: 5.9, y0: 9.95, x1: 6.5, y1: 13.18, f: 'e' }, { t: 'ward', x0: 7.5, y0: 11.8, x1: 8.1, y1: 13.18, f: 'w' }, { t: 'mirror', x0: 6.7, y0: 9.95, x1: 7.9, y1: 9.99, f: 'n', h: 2.3 },
      ],
      dims: [...f.dims.filter(d => !(d[1] > 9.95)), [8.24, 12.5, 10.7, 12.5], [6.5, 12.6, 7.5, 12.6], [11.2, 12.35, 11.2, 13.18, 'R'], [10.6, 10.2, 12.2, 10.2]],
    },
    loft: {
      ...l, box: [3.4, 15.2, 2.1, 15.4], base: { bottom: 4, top: 13.48, left: 5.6, right: 13 },
      walls: [
        W(5.6, 4, 5.9, LEN, [], .3), W(12.7, 4, 13, LEN, [], .3), ...l.walls.slice(2).filter(w => !at(w, 5.9, 9.85, 9.2, 9.95)),
        W(5.9, 9.85, 10.3, 9.95, [gap(8.2, 9.0, .4)], .4), N(10.2, 9.95, 10.3, 13.18, [], .4), W(5.9, 13.18, 10.3, 13.3, [], .4),
      ],
      rooms: [...l.rooms, { n: 'Loft store 3', r: [5.9, 9.95, 10.2, 13.18], f: 'wood', at: [7.75, 12.0], small: 1, src: 'New, over walk-in 2 and part of bedroom 4' }, { n: 'Bedroom 4', r: [10.3, 9.95, 12.7, 13.18], f: 'void', at: [11.5, 11.4], small: 1, txt: ['higher ceiling'], out: 1 }],
      items: [...l.items, { t: 'boxes', x0: 9.2, y0: 10.2, x1: 10.1, y1: 13.0, f: 'w', hh: 1.0 }, { t: 'boxes', x0: 6.0, y0: 10.1, x1: 7.1, y1: 11.5, f: 'e', hh: .32 }, { t: 'boxes', x0: 6.0, y0: 12.3, x1: 7.6, y1: 13.1, f: 'e', hh: .34 }],
      dims: [...l.dims, [7.6, 12.75, 9.2, 12.75]],
      marks: [...l.marks, [7.72, 9.95, 11.6], [9.1, 9.95, 13.18]],
      chains: { bottom: l.chains.bottom, left: [[4.55, 7.05, 9.9, 13.24]], right: [[5.55, 7.62]], top: [[5.6, 10.25, 13]] },
    },
  };
})();
