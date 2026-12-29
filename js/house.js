/* One data model for the plans and the 3D. Metres. x runs left to right seen from the pool,
   y runs from the pool front (0) to the rear. Everything is drawn from this file. */
const GX0 = 5.6, GX1 = 13.0, LEN = 13.48, CEIL = 3.0;
let FFL = 3.35; // first floor level. Plan D sets its own while it is on screen
const slide = (a, b, z1 = 2.5) => ({ a, b, z0: 0, z1, k: 'slide' });
const win = (a, b, z0 = 0, z1 = 2.5) => ({ a, b, z0, z1, k: 'win' });
const arch = (a, b, z1, spring) => ({ a, b, z0: 0, z1, spring, k: 'arch' });
// hinge: end of the opening that carries the leaf; side: which way it swings
const door = (a, b, hinge = 'a', side = 1) => ({ a, b, z0: 0, z1: 2.2, k: 'door', hinge, side });
const gap = (a, b, z1 = 3) => ({ a, b, z0: 0, z1, k: 'gap' });
const W = (x0, y0, x1, y1, ops = [], h = CEIL) => ({ x0, y0, x1, y1, ops, h });

// 22 solar panels of 1.13 x 1.72 m, one row on each side of the ridge (sizes in plan)
const PV = [7.45, 9.52].flatMap(x => Array.from({ length: 11 }, (_, k) => [x, .32 + k * 1.154, x + 1.633, .32 + k * 1.154 + 1.134]));
const HOUSE = {
  ground: {
    title: 'Ground floor',
    walls: [
      W(0, 2.9, .3, 11.2, [win(6.35, 6.95, 0, 2.6), arch(7.45, 8.8, 2.6, 1.9), win(9.7, 10.25, .9, 2.6)], 3.9),
      W(.3, 2.9, 4.7, 3.2, [slide(.95, 4.0)], 3.9),
      W(4.4, 3.2, 4.7, 3.9, [], 3.9),
      W(4.7, 3.6, 5.6, 3.9, [win(4.75, 5.55)], 3.4),
      W(5.6, 0, 5.9, 3.9, [arch(.45, 2.65, 2.7, 1.55)]),
      W(5.9, 0, 12.7, .3, [arch(6.65, 11.95, 2.8, 1.0)]),
      W(5.9, 3.1, 12.7, 3.4, [slide(6.9, 11.3, 2.6)]),
      W(12.7, 0, 13, LEN, [win(8.3, 9.1, 1.8, 3), slide(10.4, 12.6)]),
      W(5.6, 13.18, 12.7, LEN),
      W(5.6, 9.1, 5.9, 13.18, [{ ...win(10.15, 11.05, 0, 2.3), k: 'glassdoor', hinge: 'b', side: -1 }, win(12.0, 12.8, 1.6, 2.3)]),
      W(.3, 7.1, 1.5, 7.25), W(.3, 8.95, 1.5, 9.1),
      W(1.35, 7.25, 1.5, 8.95, [{ a: 7.4, b: 8.8, z0: 0, z1: 2.6, spring: 1.95, k: 'front', hinge: 'a', side: 1 }]),
      W(0, 10.9, 3.9, 11.2, [], 3.9),
      W(3.6, 9.1, 3.9, 10.9, [], 3.9),
      W(3.6, 9.1, 5.6, 9.4, [{ ...win(3.95, 4.8, 0, 2.6), k: 'glassdoor', hinge: 'a', side: 1 }], 3.9),
      W(2.4, 8.95, 3.9, 9.1),
      W(1.35, 9.1, 1.45, 10.9, [door(9.55, 10.25, 'b', -1)]),
      W(2.4, 9.1, 2.5, 10.9, [door(9.3, 10.0, 'a', 1)]),
      W(3.9, 11.35, 5.6, 11.6, [arch(4.15, 5.4, 2.35, 1.72)], 2.75),
      W(5.9, 9.85, 12.7, 9.95, [door(7.95, 8.75, 'b', 1)]),
      W(7.7, 9.95, 7.8, 11.45, [gap(10.5, 11.25, 2.2)]),
      W(9.0, 9.95, 9.1, 13.18, [door(10.35, 11.15, 'a', 1)]),
      W(5.9, 11.45, 9.0, 11.55, [door(8.15, 8.85, 'b', 1)]),
      W(11.25, 7.55, 12.7, 7.7),
    ],
    rooms: [
      { n: 'Living', r: [.3, 3.2, 4.7, 7.1], f: 'tile', at: [2.4, 5.05], src: 'Photos 4, 5, 7, 26' },
      { n: 'Entrance hall', r: [1.5, 7.1, 5.6, 8.95], f: 'tile', at: [4.65, 8.3], src: 'Photos 5, 11' },
      { n: 'Dining', r: [5.6, 3.4, 9.9, 7.65], f: 'tile', at: [8.15, 6.85], src: 'Photos 4, 5, 6' },
      { n: 'Kitchen', r: [9.9, 3.4, 12.7, 7.55], f: 'tile', at: [10.8, 5.85], src: 'Photos 6, 15' },
      { n: 'Stair', r: [5.9, 7.65, 12.7, 9.85], f: 'tile', at: [7.3, 8.75], noArea: 1, src: 'Photos 4, 6, 15' },
      { n: '', r: [4.7, 3.9, 5.9, 9.1], f: 'tile' }, { n: '', r: [3.9, 8.95, 5.9, 9.1], f: 'tile' },
      { n: 'Guest WC', r: [.3, 9.1, 1.35, 10.9], f: 'tile', at: [.83, 10.25], small: 1, src: 'Photo 8' },
      { n: 'Lobby', r: [1.45, 9.1, 2.4, 10.9], f: 'tile', at: [1.93, 9.5], small: 1, src: 'Photo 11 (door only)' },
      { n: 'Cloaks', r: [2.5, 9.1, 3.6, 10.9], f: 'tile', at: [3.05, 10.12], small: 1, guess: 1, src: 'Not photographed' },
      { n: 'Laundry', r: [5.9, 9.95, 7.7, 11.45], f: 'tile', at: [6.75, 10.55], small: 1, src: 'Photo 21' },
      { n: 'Lobby', r: [7.8, 9.95, 9.0, 11.45], f: 'tile', at: [8.4, 10.95], small: 1, guess: 1, src: 'Not photographed' },
      { n: 'Bathroom 1', r: [5.9, 11.55, 9.0, 13.18], f: 'bath', at: [7.1, 12.3], small: 1, src: 'Photo 30' },
      { n: 'Bedroom 4 / office', r: [9.1, 9.95, 12.7, 13.18], f: 'wood', at: [10.9, 10.55], src: 'Photo 28' },
      { n: 'Covered veranda', r: [5.9, .3, 12.7, 3.1], f: 'stone', at: [7.4, 1.6], src: 'Photos 2, 20, 24' },
      { n: 'Porch', r: [.3, 7.25, 1.35, 8.95], f: 'stone', at: [.83, 8.1], small: 1, src: 'Photo 3' },
      { n: 'Side porch', r: [3.9, 9.4, 5.6, 11.35], f: 'stone', at: [4.75, 10.75], small: 1, src: 'Photos 21, 33' },
    ],
    items: [
      { t: 'tv', x0: .3, y0: 3.45, x1: .75, y1: 6.2, f: 'e' },
      { t: 'rug', x0: 1.2, y0: 3.75, x1: 4.2, y1: 6.5, f: 'e', c: 'rugblue' },
      { t: 'sofa', x0: 3.55, y0: 4.2, x1: 4.5, y1: 6.75, f: 'w' },
      { t: 'chaise', x0: 2.3, y0: 5.85, x1: 3.55, y1: 6.75, f: 'w' },
      { t: 'arm', x0: 1.45, y0: 3.5, x1: 2.15, y1: 4.2, f: 'n', c: 'tan' },
      { t: 'arm', x0: 2.4, y0: 3.5, x1: 3.1, y1: 4.2, f: 'n', c: 'tan' },
      { t: 'coffee', x0: 1.75, y0: 4.65, x1: 2.85, y1: 5.6, f: 'n', c: 'marsala' },
      { t: 'divider', x0: 3.0, y0: 6.95, x1: 4.6, y1: 7.3, f: 'n' },
      { t: 'console', x0: 2.5, y0: 8.6, x1: 3.8, y1: 8.95, f: 's' },
      { t: 'table', x0: 6.5, y0: 4.35, x1: 9.0, y1: 5.45, f: 'n', c: 'marble' },
      ...[6.75, 7.5, 8.25].flatMap(x => [{ t: 'chair', x0: x, y0: 3.85, x1: x + .5, y1: 4.35, f: 'n', c: 'brown' }, { t: 'chair', x0: x, y0: 5.45, x1: x + .5, y1: 5.95, f: 's', c: 'brown' }]),
      { t: 'chair', x0: 6.0, y0: 4.65, x1: 6.5, y1: 5.15, f: 'e', c: 'brown' },
      { t: 'chair', x0: 9.0, y0: 4.65, x1: 9.5, y1: 5.15, f: 'w', c: 'brown' },
      { t: 'island', x0: 10.35, y0: 3.95, x1: 11.2, y1: 6.7, f: 'e' },
      ...[4.4, 5.2, 6.0].map(y => ({ t: 'stool', x0: 9.93, y0: y, x1: 10.29, y1: y + .36, f: 'e' })),
      { t: 'tall', x0: 12.1, y0: 3.4, x1: 12.7, y1: 4.0, f: 'w', c: 'white', oven: 1 },
      { t: 'counter', x0: 12.1, y0: 4.0, x1: 12.7, y1: 6.5, f: 'w', upper: 1, sink: .62 },
      { t: 'tall', x0: 12.1, y0: 6.5, x1: 12.7, y1: 7.55, f: 'w', c: 'white' },
      { t: 'sideboard', x0: 9.1, y0: 7.2, x1: 11.2, y1: 7.65, f: 's' },
      { t: 'vanity', x0: .45, y0: 9.1, x1: 1.2, y1: 9.5, f: 'n', n: 1 },
      { t: 'wc', x0: .3, y0: 10.45, x1: .85, y1: 10.83, f: 'e' },
      { t: 'ward', x0: 2.5, y0: 10.35, x1: 3.6, y1: 10.9, f: 's' },
      { t: 'counter', x0: 5.95, y0: 10.85, x1: 7.55, y1: 11.45, f: 's', upper: 1, sink: .55, washer: 1 },
      { t: 'vanity', x0: 6.75, y0: 12.7, x1: 7.75, y1: 13.18, f: 's', n: 1 },
      { t: 'shower', x0: 8.05, y0: 12.25, x1: 9.0, y1: 13.18, f: 's' },
      { t: 'wc', x0: 5.9, y0: 12.35, x1: 6.45, y1: 12.73, f: 'e' },
      { t: 'shelfwall', x0: 9.2, y0: 12.78, x1: 12.4, y1: 13.18, f: 's' },
      { t: 'desk', x0: 10.0, y0: 11.25, x1: 11.7, y1: 11.95, f: 'n', c: 'black' },
      { t: 'arm', x0: 10.55, y0: 12.05, x1: 11.15, y1: 12.65, f: 's', c: 'white' },
      { t: 'arm', x0: 11.75, y0: 10.35, x1: 12.4, y1: 11.0, f: 'w', c: 'plum' },
      { t: 'fire', x0: 12.2, y0: .9, x1: 12.7, y1: 2.5, f: 'w' },
      { t: 'coffee', x0: 9.9, y0: 1.25, x1: 10.7, y1: 2.05, f: 'n', c: 'stonetop' },
      { t: 'arm', x0: 10.95, y0: .5, x1: 11.6, y1: 1.15, f: 'n', c: 'wicker' },
      { t: 'arm', x0: 10.95, y0: 2.2, x1: 11.6, y1: 2.85, f: 's', c: 'wicker' },
      { t: 'arm', x0: 8.95, y0: .95, x1: 9.65, y1: 2.35, f: 'e', c: 'wicker' },
    ],
    dims: [ // clearances
      [.75, 5.1, 1.75, 5.1], [2.85, 5.1, 3.55, 5.1], [4.5, 5.25, 6.0, 5.25], [11.2, 4.45, 12.1, 4.45], [6.95, 5.95, 6.95, 7.65, 'R'], [3.15, 7.3, 3.15, 8.6, 'R'], 
      [6.9, 3.6, 11.3, 3.6], [6.65, .15, 11.95, .15, 'I'],
    ],
    chains: {
      bottom: [[0, .95, 4.0, 4.7, 5.6, 6.65, 11.95, 13], [0, 5.6, 13]],
      left: [[2.9, 6.35, 7.25, 8.95, 11.2], [2.9, 11.2]],
      right: [[0, 3.1, 7.7, 9.85, 13.48], [0, 13.48]],
      top: [[0, 3.9, 5.6, 9.05, 13], [0, 13]],
    },
  },
  first: {
    title: 'First floor',
    walls: [
      W(5.6, 0, 13, .3, [slide(6.65, 9.0, 2.45), slide(9.6, 11.95, 2.45)], 2.85),
      W(5.6, .3, 5.9, 13.18, [win(1.5, 2.2, 0, 2.3)], 2.85),
      W(12.7, .3, 13, 13.18, [win(3.95, 4.6, 0, 2.3), win(6.3, 6.95, 0, 2.3), win(8.3, 9.1, 0, 1.3)], 2.85),
      W(5.6, 13.18, 13, LEN, [win(6.9, 7.5, 0, 2.2), slide(9.4, 11.6, 2.4)], 2.85),
      W(9.25, .3, 9.35, 7.7, [door(4.7, 5.45, 'a', 1)], 2.85),
      W(5.9, 4.5, 9.25, 4.6, [door(8.35, 9.1, 'b', -1)], 2.85),
      W(9.35, 3.6, 12.7, 3.7, [gap(9.4, 10.4, 2.85)], 2.85),
      W(9.35, 5.5, 12.7, 5.6, [door(9.5, 10.2, 'a', 1)], 2.85),
      W(9.35, 7.55, 12.7, 7.7, [], 2.85),
      W(8.0, 4.6, 8.1, 7.1, [door(5.7, 6.4, 'b', -1)], 2.85),
      W(5.9, 7.0, 8.0, 7.1, [], 2.85),
      W(7.2, 7.1, 7.3, 9.85, [door(8.0, 8.7, 'a', -1)], 2.85),
      W(5.9, 9.85, 12.7, 9.95, [door(7.35, 8.05, 'a', 1), door(8.25, 9.0, 'a', 1)], 2.85),
      W(8.1, 9.95, 8.2, 13.18, [], 2.85),
    ],
    rooms: [
      { n: 'Bedroom 2', r: [5.9, .3, 9.25, 4.5], f: 'wood', at: [7.35, 2.95], src: 'Photos 14, 31' },
      { n: 'Main bedroom', r: [9.35, .3, 12.7, 3.6], f: 'wood', at: [10.4, 3.15], src: 'Photos 18, 19' },
      { n: 'Dressing', r: [9.35, 3.7, 12.7, 5.5], f: 'wood', at: [11.35, 4.25], small: 1, src: 'Photo 17' },
      { n: 'Bathroom 2 (main)', r: [9.35, 5.6, 12.7, 7.55], f: 'bath', at: [11.75, 6.75], small: 1, src: 'Photos 25, 29' },
      { n: 'Bathroom 3', r: [5.9, 4.6, 8.0, 7.0], f: 'bath', at: [7.25, 6.25], small: 1, src: 'Photo 10' },
      { n: 'Landing', r: [7.3, 7.1, 9.1, 9.85], f: 'wood', at: [8.2, 8.0], small: 1, src: 'Photo 4 (from stair)' },
      { n: '', r: [8.1, 4.6, 9.25, 7.1], f: 'wood' }, { n: '', r: [9.1, 7.1, 9.25, 7.7], f: 'wood' },
      { n: 'Linen / store', r: [5.9, 7.1, 7.2, 9.85], f: 'wood', at: [6.52, 9.2], small: 1, guess: 1, src: 'Not photographed' },
      { n: 'Bathroom 4', r: [5.9, 9.95, 8.1, 13.18], f: 'bath', at: [7.0, 10.95], small: 1, src: 'Photos 12, 22' },
      { n: 'Bedroom 3', r: [8.2, 9.95, 12.7, 13.18], f: 'wood', at: [9.75, 11.5], src: 'Photos 16, 27' },
    ],
    items: [
      { t: 'rug', x0: 6.75, y0: .7, x1: 8.6, y1: 3.4, f: 'n', c: 'rugred' },
      { t: 'bed', x0: 8.25, y0: .75, x1: 9.25, y1: 2.85, f: 's', single: 1, c: 'cream' },
      { t: 'desk', x0: 5.9, y0: .5, x1: 6.45, y1: 3.4, f: 'e', c: 'white' },
      { t: 'arm', x0: 6.55, y0: 1.55, x1: 7.1, y1: 2.1, f: 'w', c: 'red' },
      { t: 'ward', x0: 6.1, y0: 3.9, x1: 8.1, y1: 4.5, f: 's' },
      { t: 'bed', x0: 10.6, y0: .8, x1: 12.7, y1: 2.6, f: 'w', c: 'grey' },
      { t: 'side', x0: 12.2, y0: .35, x1: 12.65, y1: .75, f: 'w' }, { t: 'side', x0: 12.2, y0: 2.65, x1: 12.65, y1: 3.05, f: 'w' },
      { t: 'chest', x0: 9.35, y0: 1.2, x1: 9.8, y1: 2.6, f: 'e' },
      { t: 'ward', x0: 10.3, y0: 4.9, x1: 12.7, y1: 5.5, f: 's' },
      { t: 'vanity', x0: 10.45, y0: 5.6, x1: 12.25, y1: 6.1, f: 'n', n: 2 },
      { t: 'shower', x0: 9.35, y0: 6.65, x1: 10.45, y1: 7.55, f: 's' },
      { t: 'wc', x0: 11.6, y0: 7.0, x1: 11.98, y1: 7.55, f: 's' },
      { t: 'tub', x0: 5.9, y0: 4.6, x1: 7.6, y1: 5.35, f: 'n' },
      { t: 'vanity', x0: 5.9, y0: 5.45, x1: 6.4, y1: 6.95, f: 'e', n: 1 },
      { t: 'wc', x0: 7.0, y0: 6.45, x1: 7.38, y1: 7.0, f: 's' },
      { t: 'ward', x0: 5.9, y0: 7.15, x1: 6.45, y1: 8.85, f: 'e' },
      { t: 'shower', x0: 5.9, y0: 11.9, x1: 6.8, y1: 12.95, f: 'e' },
      { t: 'vanity', x0: 7.62, y0: 11.6, x1: 8.1, y1: 12.7, f: 'w', n: 1 },
      { t: 'wc', x0: 5.9, y0: 10.2, x1: 6.45, y1: 10.58, f: 'e' },
      { t: 'rug', x0: 9.9, y0: 10.3, x1: 12.2, y1: 12.8, f: 'n', c: 'rugcream' },
      { t: 'bed', x0: 10.6, y0: 10.65, x1: 12.7, y1: 12.45, f: 'w', c: 'cream' },
      { t: 'side', x0: 12.2, y0: 10.15, x1: 12.6, y1: 10.55, f: 'w' }, { t: 'side', x0: 12.2, y0: 12.55, x1: 12.6, y1: 12.95, f: 'w' },
      { t: 'ward', x0: 8.2, y0: 11.0, x1: 8.8, y1: 13.18, f: 'e' },
    ],
    dims: [
      [9.8, 1.9, 10.6, 1.9], [7.1, 1.9, 8.25, 1.9], [12.3, 3.7, 12.3, 4.9, 'R'], [8.1, 5.1, 9.25, 5.1], [10.3, 5.6, 10.3, 6.65, 'R'],
      [8.8, 12.05, 10.6, 12.05], [7.3, 9.4, 9.1, 9.4], [6.8, 12.3, 7.62, 12.3], [6.4, 5.5, 8.0, 5.5], [6.2, 3.4, 6.2, 3.9, 'R'],
    ],
    chains: {
      bottom: [[5.6, 6.65, 9.0, 9.6, 11.95, 13], [5.6, 9.3, 13]],
      left: [[0, 1.5, 2.2, 4.55, 7.05, 9.9, 13.48], [0, 13.48]],
      right: [[0, 3.65, 5.55, 7.65, 9.9, 13.48]],
      top: [[5.6, 8.15, 13], [5.6, 13]],
    },
  },
  stair: { x0: 9.1, going: .29, n: 8, xl: 11.42, x1: 12.7, y0: 7.7, y1: 8.7, y2: 8.85, y3: 9.85, rise: FFL / 18 },
  site: {
    pool: [5.3, -7.4, 13.3, -3.4], deck: [3.6, -8.9, 19.6, 0], pav: [15.6, -7.2, 19.4, -2.6], carport: [-14, 11.5, -7.6, 18],
    E: plotAt(20.8, 24, { garden: -20 }),
  },
};
const area = r => (r[2] - r[0]) * (r[3] - r[1]);

/* Furniture as simple parts, in a local frame: u across the back, v from back to front.
   Part: [u0,v0,u1,v1,z0,z1,material,plan?]  or  {c:[u,v,r],z:[z0,z1],m,plan} */
function parts(i) {
  const flip = i.f === 'e' || i.f === 'w', w = flip ? i.y1 - i.y0 : i.x1 - i.x0, d = flip ? i.x1 - i.x0 : i.y1 - i.y0, c = i.c, P = [];
  const b = (...a) => P.push(a), cy = (u, v, r, z0, z1, m, plan = 1) => P.push({ c: [u, v, r], z: [z0, z1], m, plan });
  if (typeof PARTS_D === 'object' && PARTS_D[i.t]) { PARTS_D[i.t](w, d, b, cy, ['cdesk', 'ochair'].includes(i.t) ? { ...i, put: p => P.push(p) } : i, (u, v, r, z, m) => P.push({ c: [u, v, r], z: [z - r, z + r], m, ball: 1 })); return P; }
  const legs = (z, m, s = .05) => [[.02, .02], [w - .02 - s, .02], [.02, d - .02 - s], [w - .02 - s, d - .02 - s]].forEach(([u, v]) => b(u, v, u + s, v + s, 0, z, m));
  ({
    bed() {
      // bed 'back' is the headboard; a single bed set lengthways keeps it at the rear end
      const head = i.single ? .1 : .12;
      b(0, 0, w, d, .08, .32, 'linen', 1); b(.03, head, w - .03, d - .03, .32, .55, 'white'); b(0, 0, w, head, 0, 1.05, 'linen', 1);
      const n = i.single ? 1 : 2, pw = (w - .2) / n; for (let k = 0; k < n; k++) b(.1 + k * pw + .03, head + .08, .1 + (k + 1) * pw - .03, head + .48, .55, .69, 'white', 1);
      b(-.02, d * .45, w + .02, d + .01, .2, .59, c, 1);
    },
    sofa() { const e = i.flip ? w - .16 : 0; b(0, 0, w, d, .14, .42, 'cream', 1); b(0, 0, w, .24, .14, .8, 'cream', 1); b(e, .24, e + .16, d, .14, .58, 'cream', 1); if (i.corner) { const m = Math.max(2, i.corner), s = (w - .16 - d) / m; [...Array.from({ length: m }, (_, k) => [k * s, (k + 1) * s]), [m * s, w - .16 - .24]].forEach(([p, q]) => i.flip ? b(w - .16 - q + .01, .24, w - .16 - p - .01, d, .42, .5, 'white', 1) : b(.16 + p + .01, .24, .16 + q - .01, d, .42, .5, 'white', 1)); } else for (let k = 0; k < 3; k++) { const s = (w - .2) / 3; b(.18 + k * s, .24, .16 + (k + 1) * s, d, .42, .5, 'white', 1); } b(.3, .26, .8, .42, .5, .82, 'lilac'); b(w - .8, .26, w - .3, .42, .5, .82, 'lilac'); },
    chaise() { b(0, 0, w, d, .14, .42, 'cream', 1); if (!i.wing) return b(0, 0, w, d, .42, .48, 'cream', 1); if (i.flip) { b(-.74, 0, w, .24, .14, .8, 'cream', 1); b(w - .16, .24, w, d, .14, .58, 'cream', 1); for (let k = 0; k < 3; k++) { const s = (w - .16) / 3; b(.01 + k * s, .24, (k + 1) * s - .01, d, .42, .5, 'white', 1); } return; } b(0, 0, w + .74, .24, .14, .8, 'cream', 1); b(0, .24, .16, d, .14, .58, 'cream', 1); for (let k = 0; k < 3; k++) { const s = (w - .16) / 3; b(.17 + k * s, .24, .15 + (k + 1) * s, d, .42, .5, 'white', 1); } },
    arm() { b(0, 0, w, d, .12, .4, c, 1); b(0, 0, w, .14, .12, .78, c, 1); b(0, .14, .1, d, .12, .58, c, 1); b(w - .1, .14, w, d, .12, .58, c, 1); },
    chair() { b(0, .02, w, d, .43, .48, c, 1); b(0, 0, w, .05, .48, .82, c, 1); legs(.43, 'black', .035); },
    table() { b(0, 0, w, d, .71, .76, c, 1); b(w * .22, d * .25, w * .3, d * .75, 0, .71, c); b(w * .7, d * .25, w * .78, d * .75, 0, .71, c); cy(w / 2, d / 2, .12, .76, 1.05, 'concrete'); cy(w / 2, d / 2, .2, 1.05, 1.4, 'leaf', 0); },
    coffee() { b(0, 0, w, d, .3, .37, c, 1); b(.15, .15, w - .15, d - .15, 0, .3, 'black'); },
    treadmill() { b(0, 0, w, d, .05, .2, 'black', 1); b(0, 0, w, .12, .2, 1.3, 'grey', 1); },
    hallbench() { b(0, 0, w, d, .8, .84, 'marble', 1); [.08, w / 2, w - .08].forEach(u => cy(u, d / 2, .06, 0, .8, 'black')); },
    slats() { b(0, 0, w, .012, 0, i.h, 'walnut', 1); for (let u = 0; u < w - .03; u += .085) b(u, .012, u + .045, d, .02, i.h, 'oak'); }, // vertical wood battens
    art() { b(0, 0, w, d, i.z, i.z + i.h, i.c || 'black', 1); if (w > 1) b(w * .3, .02, w * .7, .13, i.z + i.h + .05, i.z + i.h + .065, 'brass'); }, // the canvas is added in scene.js
    podium() { b(0, 0, w, d, 0, .18, 'walnut', 1); },
    cseats() { const n = i.n, q = (w - .1) / n; for (let k = 0; k <= n; k++) b(k * q, .1, k * q + .1, d - .1, 0, .62, c, 1); for (let k = 0; k < n; k++) { b(k * q + .1, .1, (k + 1) * q, d, .2, .46, c, 1); b(k * q + .1, 0, (k + 1) * q, .18, .2, 1.08, c, 1); } },
    pooltable() { b(0, 0, w, d, .62, .82, 'walnut', 1); b(.11, .11, w - .11, d - .11, .82, .823, 'leafbook', 1); [[.11, .11], [w / 2, .09], [w - .11, .11], [.11, d - .11], [w / 2, d - .09], [w - .11, d - .11]].forEach(([u, v]) => cy(u, v, .055, .82, .826, 'black')); legs(.62, 'walnut', .1); },
    bar() { b(0, 0, w, d, 0, 1.0, 'walnut', 1); b(0, 0, w, d, 1.0, 1.04, 'marble'); b(w - .5, .05, w - .1, d - .06, 1.04, 1.045, 'grey', 1); [1.45, 1.8].forEach(z => b(0, 0, w, .2, z, z + .03, 'oak')); },
    sculpt() { b(0, 0, w, d, 0, .9, 'travertine', 1); cy(w / 2, d / 2, .1, .9, .94, 'black'); },
    mirror() { b(0, 0, w, d, .06, i.h, 'black', 1); }, // glass is added in scene.js
    library() { // floor to ceiling shelves, filled with books
      const n = Math.round(w / .8), q = (w - .03) / n, c = ['marsala', 'slate', 'cream', 'walnut', 'leafbook', 'tan', 'white', 'plum'];
      b(0, 0, w, .02, 0, 2.95, 'walnut', 1); for (let k = 0; k <= n; k++) b(k * q, 0, k * q + .03, d, 0, 2.95, 'oak', 1); b(0, 0, w, d, 0, .08, 'oak'); b(0, 0, w, d, 2.9, 2.95, 'oak');
      for (let s = 0; s < 7; s++) { const z = .08 + s * .4; if (s) b(0, .02, w, d, z, z + .025, 'oak'); for (let k = 0; k < n; k++) { let u = k * q + .05, a = (s * 5 + k * 3) % 8; const e = (k + 1) * q - ((s + k) % 3 ? .06 : .3); while (u < e) { const t = .035 + ((a * 7) % 5) * .012; if (u + t > e) break; b(u, .06, u + t - .004, d - .05 - (a % 3) * .02, z + .025, z + .24 + (a % 4) * .03, c[a % 8]); u += t; a = a * 3 + 1 & 15; } } }
    },
    tankw() { cy(w / 2, d / 2, w / 2, .15, 1.4, 'white'); cy(w / 2, d / 2, .22, 1.4, 1.5, 'grey'); b(.08, .08, w - .08, d - .08, 0, .15, 'concrete'); },
    cylinder() { cy(w / 2, d / 2, w / 2, .15, 1.65, 'mirror'); b(.05, .05, w - .05, d - .05, 0, .15, 'concrete'); },
    solar() { b(0, 0, w, d, .1, .18, 'black', 1); b(.05, .05, w - .05, d - .05, .18, .185, 'slate', 1); },
    screenw() { b(0, 0, w, d, 0, .06, 'black', 1); for (let z = .1; z < 1.42; z += .11) b(0, 0, w, d, z, z + .07, 'oak'); b(0, 0, .05, d, 0, 1.5, 'black'); b(w - .05, 0, w, d, 0, 1.5, 'black'); },
    ladder() { b(0, 0, w, d, 0, .01, 'grey', 1); b(0, d - .05, .04, d, 0, i.h, 'grey'); b(w - .04, d - .05, w, d, 0, i.h, 'grey'); for (let z = .3; z < i.h - .1; z += .3) b(0, d - .04, w, d - .01, z, z + .03, 'grey', z < .4 ? 1 : 0); },
    mat() { b(0, 0, w, d, 0, .025, 'slate', 1); }, mirrorwall() { b(0, 0, w, d, .1, 2.1, 'mirror', 1); },
    gymrack() { b(0, 0, w, d, 0, .02, 'black', 1); [[.1, .1], [w - .18, .1], [.1, .95], [w - .18, .95]].forEach(([u, v]) => b(u, v, u + .08, v + .08, 0, 2.2, 'black', 1)); b(-.2, .99, w + .2, 1.03, 1.1, 1.14, 'grey', 1); b(w / 2 - .15, .35, w / 2 + .15, d - .05, .35, .45, 'marsala', 1); },
    dumbbells() { b(0, 0, w, d, 0, .1, 'black', 1); [.35, .7].forEach(z => { b(0, 0, w, d - .05, z, z + .04, 'black', 1); for (let u = .08; u < w - .15; u += .24) b(u, .05, u + .13, d - .1, z + .04, z + .16, 'grey'); }); },
    shelves() { const H0 = i.h || 2.2; for (let z = .1; z < H0 - .2; z += .6) { b(.005, .005, w - .005, d - .005, z, z + .03, 'grey', 1); for (let u = .05; u < w - .5; u += .55) b(u, .05, u + .42, d - .05, z + .03, z + .36, u * 7 % 2 > 1 ? 'oak' : 'cream'); } for (let k = 0; k <= 3; k++) b(k * (w - .04) / 3, 0, k * (w - .04) / 3 + .04, d, 0, H0, 'black', 1); },
    tank() { cy(w / 2, d / 2, w / 2, .05, 1.8, 'white'); }, screen() { b(0, 0, w, d, .55, 2.05, 'black', 1); b(.05, d, w - .05, d + .01, .6, 2.0, 'mirror'); },
    round() { cy(w / 2, d / 2, w / 2, .71, .76, c); cy(w / 2, d / 2, .06, 0, .71, 'black', 0); },
    desk() { b(0, 0, w, d, .7, .75, c, 1); b(.04, .06, .1, d - .06, 0, .7, c); b(w - .1, .06, w - .04, d - .06, 0, .7, c); b(w / 2 - .17, d / 2 - .1, w / 2 + .17, d / 2 + .12, .75, .77, 'grey', 1); },
    stool() { cy(w / 2, d / 2, .18, .64, .7, 'black'); legs(.64, 'black', .03); },
    island() { b(0, 0, w, d, 0, .88, 'oak', 1); b(-.03, -.03, w + .03, d + .03, .88, .93, 'concrete'); },
    counter() { if (i.duo) { [0, 1].forEach(k => { const u = w / 2 - .63 + k * .64; b(u, .03, u + .62, d - .02, 0, .85, 'white', 1); cy(u + .31, d / 2, .2, .85, .86, 'grey'); }); b(0, 0, w, d, .87, .91, 'worktop'); b(0, 0, w, .34, 1.45, 2.3, 'oak'); return; } const s0 = i.washer ? .62 : 0; b(s0, 0, w, d - .02, 0, .87, 'greige', 1); b(0, 0, w, d, .87, .91, 'worktop', 1); if (i.washer) { b(.02, .02, .6, d - .03, 0, .85, 'white', 1); cy(.31, d / 2, .2, .91, .915, 'grey'); } if (i.sink) b(w * i.sink, .14, w * i.sink + .45, d - .14, .91, .915, 'grey', 1); if (i.upper) b(0, 0, w, .34, 1.45, 2.3, 'oak'); },
    tall() { b(0, 0, w, d, 0, 2.35, c, 1); if (i.oven) b(.05, d, w - .05, d + .01, .8, 1.7, 'black'); },
    ward() { b(0, 0, w, d, 0, 2.45, 'white', 1); if (i.mir) { b(0, d, w, d + .02, .06, 2.42, 'black', 1); return; } const n = Math.max(1, Math.round(w / .6)); for (let k = 1; k < n; k++) b(k * w / n - .008, d, k * w / n + .008, d + .006, .1, 2.4, 'grey'); b(0, d / 2 - .01, w, d / 2 + .01, 0, .01, 'white', 1); },
    shelfwall() { b(0, 0, w, d, 0, .95, 'greige', 1); b(0, 0, w, d, 1.75, 2.75, 'greige'); b(0, 0, w, .04, .95, 1.75, 'oak'); b(0, 0, w, d, 1.33, 1.37, 'black'); for (let k = 0; k <= 5; k++) b(k * (w - .03) / 5, 0, k * (w - .03) / 5 + .03, d, .95, 1.75, 'greige', 1); },
    vanity() { b(0, 0, w, d, .42, .84, 'white', 1); b(0, 0, w, d, .84, .87, 'marble'); const n = i.n; for (let k = 0; k < n; k++) cy(w * (k + .5) / n, d * .52, .19, .87, 1.0, 'white'); b(.05, 0, w - .05, .03, 1.15, 2.0, 'mirror'); },
    wc() { b(.0, 0, w, .1, 0, 1.0, 'tilewall', 1); b(.03, .1, w - .03, d - .12, .2, .42, 'white', 1); cy(w / 2, d - .17, w / 2 - .03, .2, .42, 'white'); },
    shower() { b(0, 0, w, d, 0, .06, 'white', 1); b(0, d - .02, w, d, .06, 2.0, 'glass', 1); b(0, 0, .02, d, .06, 2.0, 'glass'); b(w - .02, 0, w, d, .06, 2.0, 'glass'); cy(w / 2, d / 2, .05, .06, .07, 'grey'); },
    tub() { b(0, 0, w, .08, 0, .56, 'white'); b(0, d - .08, w, d, 0, .56, 'white'); b(0, 0, .1, d, 0, .56, 'white'); b(w - .1, 0, w, d, 0, .56, 'white'); b(0, 0, w, d, 0, .2, 'white', 1); b(.1, .08, w - .1, d - .08, .2, .22, 'white', 1); },
    tv() { if (i.big) { b(0, 0, w, d, .12, .42, 'white', 1); const a = (w - 2.17) / 2; b(a, .03, a + 2.17, .08, .55, 1.77, 'black', 1); return; } // 98 inch: 2.17 x 1.22 m
      b(0, 0, w, d, 0, .5, 'white', 1); b(.7, .02, w - .4, .06, .72, 1.6, 'black', 1); b(.05, .05, .55, .09, .5, 1.2, 'yellow'); },
    fire360() { // glass on four sides, round flue
      b(0, 0, w, d, 0, .35, 'stonetop', 1); b(.04, .04, w - .04, d - .04, .35, 1.2, 'glass', 1); [[0, 0], [w - .04, 0], [0, d - .04], [w - .04, d - .04]].forEach(([u, v]) => b(u, v, u + .04, v + .04, .35, 1.2, 'black'));
      b(.2, .16, w - .2, .3, .37, .45, 'walnut'); [.3, .45, .55, .68, .8].forEach((k, n) => P.push({ c: [w * k, d / 2, .055], z: [.4, .62 + (n % 2) * .18], m: 'flame', plan: 0 })); b(0, 0, w, d, 1.2, 1.55, 'black'); cy(w / 2, d / 2, .1, 1.55, 3, 'black'); },
    flue() { b(0, 0, w, d, 0, 2.6, 'plaster', 1); cy(w / 2, d / 2, .1, 2.6, 2.61, 'black'); },
    hatch() { b(0, 0, w, d, 0, .02, 'black', 1); for (let k = 1; k < 5; k++) b(.1, k * d / 5, w - .1, k * d / 5 + .03, .02, .03, 'oak', 1); },
    boxes() { const n = Math.max(1, Math.round(w / .5)), m = Math.max(1, Math.round(d / .55)); for (let a = 0; a < n; a++) for (let e = 0; e < m; e++) b(a * w / n + .02, e * d / m + .02, (a + 1) * w / n - .02, (e + 1) * d / m - .02, 0, i.hh * (((a + e) % 3) ? 1 : .7), (a + 2 * e) % 3 ? 'oak' : 'cream', 1); },
    fire() { b(-.9, d - .04, w + .55, d, 0, 0, 'oak'); b(0, 0, w, d, 0, 1.45, 'stonetop', 1); b(w / 2 - .38, d, w / 2 + .38, d + .01, .4, .98, 'black'); b(w / 2 - .22, d + .01, w / 2 + .22, d + .02, .43, .72, 'flame'); b(w / 2 - .4, .1, w / 2 + .4, d, 0, .01, 'black', 1); },
    rug() { b(0, 0, w, d, 0, .02, c, 1); },
    side() { b(0, 0, w, d, .08, .48, 'walnut', 1); cy(w / 2, d / 2, .08, .48, .8, 'cream', 0); },
    chest() { b(0, 0, w, d, .06, .78, 'walnut', 1); b(.2, 0, w - .2, .03, 1.05, 2.0, 'mirror'); },
    console() { b(0, 0, w, d, .8, .84, 'marble', 1); [.08, w / 2, w - .08].forEach(u => cy(u, d / 2, .06, 0, .8, 'black')); b(w / 2 - .3, 0, w / 2 + .3, .04, 1.05, 2.1, 'mirror'); },
    sideboard() { b(0, 0, w, d, .12, .78, 'slate', 1); cy(w * .85, d / 2, .13, .78, 1.15, 'concrete'); cy(w * .85, d / 2, .22, 1.15, 1.55, 'leaf', 0); },
    divider() { b(0, 0, w, d, 0, .55, 'oak', 1); [.05, w / 2, w - .1].forEach(u => { b(u, .08, u + .05, .13, .55, 3, 'oak'); b(u, d - .13, u + .05, d - .08, .55, 3, 'oak'); }); [1.15, 1.7, 2.2].forEach(z => b(0, .06, w, d - .06, z, z + .025, 'black')); },
  })[i.t]();
  return P;
}
// single beds lie with the head at the rear wall, so their back is simply the +y end
function place(i, u, v) {
  return i.f === 's' ? [i.x0 + u, i.y1 - v] : i.f === 'n' ? [i.x0 + u, i.y0 + v] : i.f === 'e' ? [i.x0 + v, i.y0 + u] : [i.x1 - v, i.y0 + u];
}
const span = (i, p) => { const [a, b] = place(i, p[0], p[1]), [c, d] = place(i, p[2], p[3]); return [Math.min(a, c), Math.min(b, d), Math.max(a, c), Math.max(b, d)]; };

/* ---------- plan drawing ---------- */
const S = 60, r1 = n => +n.toFixed(1), m2 = n => n.toFixed(2);
function planSVG(key, H = HOUSE) {
  const S = H.v6 ? 54 : H.v4 ? 44 : 60, F = H[key], first = key === 'first' && !H.v4, [X0, X1, Y0, Y1] = F.box || (first ? [3.45, 15.15, -2, 15.4] : [-2, 15.2, -2, 15.4]), base = F.base || { bottom: 0, top: LEN, left: first ? 5.6 : 0, right: 13 }, uid = key + (H.v6 ? 'g' : H.v4 ? 'e' : H.v5 ? 'f' : H.v3 ? 'd' : H.v2 ? 'c' : H.alt ? 'b' : 'a');
  const X = x => r1((x - X0) * S), Y = y => r1((Y1 - y) * S), o = [];
  const rect = (a, cls, ex = '') => o.push(`<rect class="${cls}" x="${X(a[0])}" y="${Y(a[3])}" width="${r1((a[2] - a[0]) * S)}" height="${r1((a[3] - a[1]) * S)}" ${ex}/>`);
  const line = (a, b, c, d, cls) => o.push(`<line class="${cls}" x1="${X(a)}" y1="${Y(b)}" x2="${X(c)}" y2="${Y(d)}"/>`);
  const text = (x, y, s, cls, ex = '') => o.push(`<text class="${cls}" x="${x}" y="${y}" ${ex}>${s}</text>`);
  if (F.under) F.under.forEach(a => rect(a, 'fl stone'));
  F.rooms.forEach(r => (r.fr || [r.r]).forEach(a => rect(a, 'fl ' + r.f))); if (F.draw) F.draw({ rect, line, text, X, Y });
  if (first) rect([9.1, 7.7, 12.7, 9.85], 'fl void');
  const thin = ['slats', 'mirror', 'mirrorwall', 'art']; const nofu = ['halo', 'cord'];
  F.items.filter(i => !thin.includes(i.t) && !nofu.includes(i.t)).forEach(i => parts(i).forEach(p => {
    if (p.c) { if (!p.plan) return; const [x, y] = place(i, p.c[0], p.c[1]); o.push(`<circle class="fu" cx="${X(x)}" cy="${Y(y)}" r="${r1(p.c[2] * S)}"/>`); }
    else if (p.poly) { if (p.plan) o.push(`<path class="fu" d="M${p.poly.map(q => { const [x, y] = place(i, ...q); return X(x) + ' ' + Y(y); }).join('L')}Z"/>`); }
    else if (p[7]) rect(span(i, p), i.t === 'rug' ? 'rug' : i.t === 'slats' ? 'slat' : i.t === 'mirror' || i.t === 'mirrorwall' || (i.mir && p[6] === 'black') ? 'mir' : 'fu', `rx="${['table', 'coffee', 'arm', 'bed', 'tub'].includes(i.t) ? 5 : 1}"`);
  }));
  if (F.bst) { // stair to the basement
    const B = H.bstair, up = F.bst === 'up'; rect([B.x1, B.y0, B.x0, B.y3], 'fl void');
    for (let k = 0; k <= B.n; k++) { const x = B.x0 - k * B.going; line(x, B.y0, x, B.y1, 'st'); line(x, B.y2, x, B.y3, 'st'); }
    line(B.x1, B.y1 + .015, B.x0, B.y1 + .015, 'st'); up ? line(B.x0 - .1, 16.23, B.xl, 16.23, 'arr') : line(B.x0 - .1, 15.3, B.xl, 15.3, 'arr'); text(X(7.6), Y(up ? 16.3 : 15.37), (up ? 'UP' : 'DN') + ' 16 x 175 mm', 'sm');
  }
  // slats and mirrors are only 3-4 cm deep, so the plan draws them 8 cm thick to be seen
  F.items.filter(i => thin.includes(i.t) || i.mir).forEach(i => { const t = .08, a = i.mir ? { s: [i.x0, i.y0 - t, i.x1, i.y0], w: [i.x0 - t, i.y0, i.x0, i.y1] }[i.f] : { s: [i.x0, i.y1 - t, i.x1, i.y1], n: [i.x0, i.y0, i.x1, i.y0 + t], e: [i.x0, i.y0, i.x0 + t, i.y1], w: [i.x1 - t, i.y0, i.x1, i.y1] }[i.f]; rect(a, i.t === 'slats' ? 'slat' : i.t === 'art' ? 'artp' : 'mir'); });
  // stair
  const T = H.stair;
  if (F.main || !H.alt) { for (let k = 0; k <= T.n; k++) { const x = T.x0 + k * T.going; line(x, T.y0, x, T.y1, first ? 'st dash' : 'st'); if (first || k > 3) line(x, T.y2, x, T.y3, 'st' + (first ? '' : ' dash')); }
  rect([T.x0, T.y0, T.xl, T.y1], 'sto'); rect([T.x0, T.y2, T.xl, T.y3], 'sto');
  if (first) { line(11.2, 9.35, 9.3, 9.35, 'arr'); text(X(10.3), Y(9.42), 'DN', 'sm'); } else { line(9.2, 8.2, 11.2, 8.2, 'arr'); text(X(10.1), Y(8.28), 'UP 18 x 186 mm', 'sm'); } }
  (F.gone || []).forEach(a => rect(a, 'gone')); (F.over || []).forEach(a => rect([a[0] + .06, a[1] + .06, a[2] - .06, a[3] - .06], 'over'));
  (F.marks || []).forEach(([x, a, b]) => { line(x, a, x, b, 'over'); });
  // walls with openings
  F.walls.forEach(w => {
    const h = w.x1 - w.x0 > w.y1 - w.y0, lo = h ? w.x0 : w.y0, hi = h ? w.x1 : w.y1, wc = 'wall' + (w.nw ? ' new' : ''), R = (a, b) => h ? [a, w.y0, b, w.y1] : [w.x0, a, w.x1, b];
    let c = lo; const ops = [...w.ops].sort((a, b) => a.a - b.a);
    if (w.rail) { rect(R(lo, hi), 'glsr'); return; } ops.forEach(p => { rect(R(c, p.a), wc); c = p.b; }); rect(R(c, hi), wc);
    ops.forEach(p => {
      const m0 = h ? w.y0 : w.x0, m1 = h ? w.y1 : w.x1, mid = (m0 + m1) / 2, L = (a, b, q, cls) => h ? line(a, q, b, q, cls) : line(q, a, q, b, cls);
      if (p.k === 'win' || p.k === 'slide' || p.k === 'glassdoor') { L(p.a, p.b, m0, 'th'); L(p.a, p.b, m1, 'th'); if (p.k === 'slide') { const M = (p.a + p.b) / 2; L(p.a, M + .06, mid - .04, 'gl'); L(M - .06, p.b, mid + .04, 'gl'); } else L(p.a, p.b, mid, 'gl'); }
      if (p.k === 'gslide') { const q = (p.b - p.a) * .28, w = (p.b - p.a) / 2; L(p.a, p.b, m0, 'th dash'); L(p.a, p.b, m1, 'th dash'); L(p.a - w + q, p.a + q, mid, 'gl'); L(p.b - q, p.b + w - q, mid, 'gl'); }
      if (p.k === 'mslide') { const W0 = p.b - p.a + .12, q = p.side < 0 ? m0 - .07 : m1 + .07, a = p.b + .02; L(p.a, p.b, m0, 'th dash'); L(p.a, p.b, m1, 'th dash'); L(a, a + W0, q, 'mleaf'); L(p.a, a, q, 'th dash'); }
      if (p.k === 'pocket') { L(p.a, p.b, m0, 'th'); L(p.a, p.b, m1, 'th'); L(p.a + .3, p.b, mid, 'leaf'); }
      if (p.k === 'arch' || p.k === 'gap') { L(p.a, p.b, m0, 'th dash'); L(p.a, p.b, m1, 'th dash'); }
      if (p.k === 'pivot') { const q = p.a + .45; line(q, m0 - .1, q + 1.1, m1 + 1.15, 'leaf'); L(p.a, p.b, m0, 'th'); L(p.a, p.b, m1, 'th'); }
      if (p.k === 'door' || p.k === 'front' || p.k === 'glassdoor') {
        const W0 = p.b - p.a - (p.k === 'front' ? .3 : 0), hg = p.hinge === 'a' ? p.a : p.b, ot = p.hinge === 'a' ? p.a + W0 : p.b - W0, q = p.side > 0 ? m1 : m0, tip = q + p.side * W0;
        const A = h ? [hg, tip] : [tip, hg], B = h ? [ot, q] : [q, ot], H = h ? [hg, q] : [q, hg];
        line(H[0], H[1], A[0], A[1], 'leaf');
        const cr = (A[0] - H[0]) * (B[1] - H[1]) - (A[1] - H[1]) * (B[0] - H[0]);
        o.push(`<path class="swing" d="M${X(A[0])} ${Y(A[1])}A${r1(W0 * S)} ${r1(W0 * S)} 0 0 ${cr > 0 ? 0 : 1} ${X(B[0])} ${Y(B[1])}"/>`);
      }
    });
  });
  if (F.after) F.after({ X, Y, o, text, S });
  // clearances
  F.dims.forEach(([a, b, c, d, fl]) => {
    const L = Math.hypot(c - a, d - b); line(a, b, c, d, 'cl'); const mx = (X(a) + X(c)) / 2, my = (Y(b) + Y(d)) / 2;
    if (fl === 'L') text(mx - 5, my, m2(L), 'cn', `transform="rotate(-90 ${mx - 5} ${my})"`); else if (fl === 'R') text(mx + 4, my + 4, m2(L), 'cn', 'text-anchor="start"'); else text(mx, my - 5, m2(L), 'cn');
  });
  // room names
  (F.notes || []).forEach(([x, y, v, a]) => text(X(x), Y(y), v, 'nt', a ? `transform="rotate(${a} ${X(x)} ${Y(y)})"` : ''));
  F.rooms.filter(r => r.n).forEach(r => {
    const x = X(r.at[0]), y = Y(r.at[1]), k = r.small ? 13 : 16, w = r.r[2] - r.r[0], d = r.r[3] - r.r[1], narrow = w < 1.35;
    text(x, y, r.sn || r.n, r.small ? 'nm s' : 'nm'); if (r.txt) { r.txt.forEach((v, n) => text(x, y + k * (n + 1), v, 'sz s')); return; } if (r.noArea) return;
    text(x, y + k, `${m2(w)} x ${m2(d)}`, 'sz' + (r.small ? ' s' : '')); text(x, y + 2 * k, `${(r.a || area(r.r)).toFixed(1)} m²`, 'sz' + (r.small ? ' s' : ''));
  });
  (F.marks || []).forEach(([x, a, b]) => { const e = x < 6 ? 'start' : x > 12.5 || x === 9.1 ? 'end' : 'middle'; o.push(`<text class="cn ht" x="${X(x) + (e === 'start' ? 5 : e === 'end' ? -5 : 0)}" y="${Y(a) - 7}" style="text-anchor:${e}">h ${m2(loftH(x))}</text>`); });
  // outside dimension chains
  const C = F.chains, tick = (x, y) => o.push(`<path class="dm" d="M${x - 4} ${y + 4}l8 -8"/>`), xl = base.left;
  const hor = (a, base, dir) => a.forEach((ch, n) => { const y = Y(base) + dir * (34 + n * 30); o.push(`<path class="dm" d="M${X(ch[0])} ${y}H${X(ch.at(-1))}"/>`); ch.forEach((v, i) => { tick(X(v), y); if (n === 0) o.push(`<path class="ex" d="M${X(v)} ${Y(base) + dir * 8}V${y + dir * 5}"/>`); if (i) text((X(v) + X(ch[i - 1])) / 2, y - 5, m2(v - ch[i - 1]), 'dn'); }); });
  const ver = (a, base, dir) => a.forEach((ch, n) => { const x = X(base) + dir * (34 + n * 30); o.push(`<path class="dm" d="M${x} ${Y(ch[0])}V${Y(ch.at(-1))}"/>`); ch.forEach((v, i) => { tick(x, Y(v)); if (n === 0) o.push(`<path class="ex" d="M${X(base) + dir * 8} ${Y(v)}H${x + dir * 5}"/>`); if (i) { const my = (Y(v) + Y(ch[i - 1])) / 2; text(x - 5, my, m2(v - ch[i - 1]), 'dn', `transform="rotate(-90 ${x - 5} ${my})"`); } }); });
  hor(C.bottom, base.bottom, 1); if (C.top) hor(C.top, base.top, -1); ver(C.left, xl, -1); if (C.right) ver(C.right, base.right, 1);
  // scale bar and side names
  const by = (Y1 - Y0) * S - 8, bx = X(xl); for (let k = 0; k < 5; k++) o.push(`<rect class="${k % 2 ? 'b0' : 'b1'}" x="${bx + k * S}" y="${by - 6}" width="${S}" height="6"/>`);
  text(bx + 5 * S + 6, by, '5 m', 'dn', 'text-anchor="start"'); if (!F.detail) text(X(H.sideX || (H.v4 ? 29 : 12.2)), by, 'Pool side', 'side');
  if (!F.detail) text(X(H.sideX || (H.v4 ? 29 : 11.6)), 16, H.rear || (H.v4 ? 'Front court' : 'Rear'), 'side');
  return `<svg class="plan" viewBox="0 0 ${r1((X1 - X0) * S)} ${r1((Y1 - Y0) * S)}" role="img" aria-label="${F.title} plan with dimensions"><defs><marker id="ar${uid}" viewBox="0 0 8 8" refX="7" refY="4" markerWidth="7" markerHeight="7" orient="auto"><path d="M0 0L8 4L0 8z" class="ah"/></marker></defs>${o.join('').replaceAll('class="arr"', `class="arr" marker-end="url(#ar${uid})"`)}</svg>`;
}
// outdoor kitchen at a larger size, the same in versions A, B and C
const BBQ = {
  title: 'Outdoor kitchen', detail: 1, draw: o => { o.rect([11.7, -8.9, 13.3, 0], 'deck'); o.rect([11.7, -7.4, 13.3, -3.4], 'water'); o.text(o.X(12.5), o.Y(-5.4), 'Pool', 'nm'); }, box: [11.7, 21.4, -9.1, .7], base: { bottom: -7.35, top: 0, left: 15.6, right: 19.4 }, under: [[13.3, -8.9, 19.6, 0]],
  rooms: [{ n: 'Outdoor kitchen', r: [15.6, -7.2, 19.4, -2.6], f: 'wood', at: [13.8, -1.35], noArea: 1 }], walls: [{ x0: 19.15, y0: -7.2, x1: 19.4, y1: -2.6, ops: [] }, ...[-7.1, -4.9, -2.85].map(y => ({ x0: 15.7, y0: y, x1: 15.85, y1: y + .15, ops: [] }))],
  items: [{ t: 'bbqbar', x0: 16.65, y0: -6.75, x1: 17.45, y1: -3.05, f: 'w' }, { t: 'bbqtop', x0: 18.52, y0: -6.9, x1: 19.15, y1: -2.9, f: 'w' }, { t: 'bbqgas', x0: 18.51, y0: -5.85, x1: 19.13, y1: -4.45, f: 'w' }, { t: 'bbqegg', x0: 18.46, y0: -4.095, x1: 19.15, y1: -3.405, f: 'w' }, { t: 'bbqfou', x0: 17.5, y0: -1.35, x1: 18.8, y1: -.93, f: 's' }],
  notes: [[17.05, -4.9, 'Bar, 4 stools', -90], [18.83, -5.15, 'Gas grill', -90], [18.83, -3.72, 'Egg'], [18.83, -6.4, 'Sink', -90], [18.15, -.72, 'Charcoal foukou'], [13.8, -1.75, 'Roof 3.8 x 4.6 m'], [13.8, -2.0, 'Bar and worktop 0.90 m high'], [13.8, -2.25, 'Hood over gas grill and egg'], [13.8, -2.5, 'Gas bottle under the sink']],
  dims: [[17.45, -5.2, 18.52, -5.2], [18.4, -4.45, 18.4, -4.06, 'R'], [18.4, -3.44, 18.4, -2.9, 'R'], [18.6, -2.45, 18.6, -1.35, 'R'], [17.5, -.5, 18.8, -.5], [18.8, -1.14, 19.6, -1.14], [13.3, -5.2, 15.6, -5.2], [15.85, -3.6, 16.65, -3.6], [17.0, -.93, 17.0, -.0, 'R']],
  chains: { bottom: [[15.6, 16.65, 17.45, 18.52, 19.4], [15.6, 19.4]], left: [], right: [[-7.2, -5.85, -4.45, -2.6, -1.35, -.93], [-7.2, -2.6]] },
};
function siteSVG(H = HOUSE) {
  if (H.v6) return siteF(H); if (H.v4) return siteD(H);
  const alt = H.alt, Z = H.site, E = Z.E, s = 20, [X0, Y0, X1, Y1] = [E.box[0] - 8, E.box[1] - 3, E.box[2] + 1.6, E.box[3] + 1.6], X = x => r1((x - X0) * s), Y = y => r1((Y1 - y) * s), o = [];
  const rect = (a, cls) => o.push(`<rect class="${cls}" x="${X(a[0])}" y="${Y(a[3])}" width="${r1((a[2] - a[0]) * s)}" height="${r1((a[3] - a[1]) * s)}"/>`), t = (x, y, v, c = 'nm s', e = '') => o.push(`<text class="${c}" x="${X(x)}" y="${Y(y)}" ${e}>${v}</text>`);
  plotSVG(E, { X, Y, s, o, t, r1 }); rect(Z.deck, 'deck'); rect([-2, 2.9, 0, 12.5], 'deck'); rect([-2, 11.2, 5.6, 14.2], 'deck'); rect([5.6, 13.48, 13, 14.2], 'deck'); rect(Z.pool, 'water');
  if (alt && !H.v3) { rect([0, 13.48, 13, 16.98], 'flat'); t(9.3, 15.7, 'Roof terrace'); t(2.8, 15.4, 'Flat roof'); if (H.basement) rect([1.4, 12.55, 4.4, 13.25], 'water'), o.push(`<rect class="bsm" x="${X(0)}" y="${Y(16.98)}" width="${16 * s}" height="${r1(3.5 * s)}"/>`); }
  rect([0, 2.9, 5.6, 11.2], 'flat'); rect([3.9, 9.4, 5.6, 11.9], alt ? 'tiles dk' : 'tiles'); rect([GX0 - .55, -.6, GX1 + .55, LEN + .5], alt ? 'tiles dk' : 'tiles'); if (alt) { rect([0, 2.9, 5.6, 9.4], 'flat'); rect([.35, 7.1, 4.1, 9.1], 'tankz'); rect(H.v3 ? [-.55, .95, 0, 2.3] : [3.42, 7.15, 3.9, 7.65], 'chim'); [[1.15, 8.35, .55], [2.45, 8.35, .55], [3.5, 8.67, .32]].forEach(([x, y, r]) => o.push(`<circle class="fu" cx="${X(x)}" cy="${Y(y)}" r="${r1(r * s)}"/>`)); t(-1.0, 9.2, 'Water tanks', 'nm s', 'style="text-anchor:end"'); o.push(`<path class="dm" d="M${X(-.9)} ${Y(9.05) - 4}L${X(.6)} ${Y(8.6)}"/>`); } rect(Z.pav, alt ? 'tiles dk' : 'tiles'); rect(H.v3 ? Z.garage : Z.carport, 'flat'); if (H.v3) { o.push(`<path class="deck" d="M${E.clip([0, Z.drive[1], Z.garage[0], Z.drive[3]]).map(p => X(p[0]) + ' ' + Y(p[1])).join('L')}Z"/>`); rect([Z.garage[0], 12.25, Z.garage[0] + .3, 17.25], 'water'); rect([Z.garage[2] - .3, 12.75, Z.garage[2], 13.65], 'water'); }
  if (H.v3) { rect([0, H.front, 5.6, 2.9], 'flat'); t(2.75, 1.55, 'Master terrace'); }
  o.push(`<path class="ridge" d="M${X(9.3)} ${Y(-.6)}V${Y(LEN + .5)}"/>`); rect([6.5, 5.3, 7.3, 6.2], 'water'); if (alt) { PV.forEach(p => rect(p, 'pv')); t(8.27, 2.9, '11 solar panels', 'nm s pvt', `transform="rotate(-90 ${X(8.27)} ${Y(2.9)})"`); t(10.35, 2.9, '11 solar panels', 'nm s pvt', `transform="rotate(-90 ${X(10.35)} ${Y(2.9)})"`); }
  t(9.3, -5.5, 'Pool 8.0 x 4.0'); if (alt) { rect([18.51, -5.85, 19.13, -4.45], 'fu'); o.push(`<circle class="fu" cx="${X(18.8)}" cy="${Y(-3.75)}" r="${r1(.31 * s)}"/>`); rect([17.5, -1.35, 18.8, -.93], 'fu'); t(18.15, -1.95, 'Foukou'); } t(17.5, -6.4, 'Outdoor kitchen'); t(17.0, -5.3, '3.8 x 4.6', 'sz s'); if (H.v3) { t(-11.1, 15.6, 'Garage, 2 cars'); t(-11.1, 14.8, '7.0 x 6.5', 'sz s'); t(-12.6, 13.6, 'Car door 5.00', 'nm s'); t(-9.35, 12.0, 'Side door 0.90', 'nm s'); } else { t(-10.8, 15, 'Carport, 2 cars'); t(-10.8, 14.2, '6.4 x 6.5', 'sz s'); } t(2.7, 6.5, 'Flat roof'); t(alt ? 12.35 : 7.4, 9.5, 'Tiled pitch'); t(-6, -9, 'Lawn'); t(E.west(-22) + 16, -22, 'Dry land with olive trees');
  const dim = (a, b, c, d, side) => { o.push(`<line class="cl" x1="${X(a)}" y1="${Y(b)}" x2="${X(c)}" y2="${Y(d)}"/>`); const v = m2(Math.hypot(c - a, d - b)); a === c ? o.push(`<text class="cn" text-anchor="start" x="${X(a) + 4}" y="${(Y(b) + Y(d)) / 2 + 4}">${v}</text>`) : o.push(`<text class="cn" x="${(X(a) + X(c)) / 2}" y="${Y(b) - 5}">${v}</text>`); };
  dim(11.5, -3.4, 11.5, 0); dim(13.3, -5.5, 15.6, -5.5); dim(-7.6, 12.2, 0, 12.2 - 0); dim(7, -8.9, 7, -7.4); if (H.v3) { dim(8, LEN + .5, 8, +E.north(8).toFixed(2)); dim(GX1 + .55, 11, +E.east(11).toFixed(2), 11); } else if (alt) { dim(8, 16.98, 8, +E.north(8).toFixed(2)); dim(13, 15, +E.east(15).toFixed(2), 15); }
  t(9.3, -13.2, 'Pool side, south', 'side'); plotMarks(E, { X, Y, s, o, t });
  return `<svg class="plan" viewBox="0 0 ${(X1 - X0) * s} ${(Y1 - Y0) * s}" role="img" aria-label="Site and roof plan">${o.join('')}</svg>`;
}
