/* Finishes for the 3D view: materials, softer furniture shapes and richer details.
   The dimensioned plans still use parts() in house.js, so sizes stay the same. */
const LUX = (() => {
  const make = (i, fn) => { const flip = i.f === 'e' || i.f === 'w', w = flip ? i.y1 - i.y0 : i.x1 - i.x0, d = flip ? i.x1 - i.x0 : i.y1 - i.y0, P = []; fn(w, d, (...a) => P.push(a[0] && a[0].c ? a[0] : a), (u, v, r, z0, z1, m) => P.push({ c: [u, v, r], z: [z0, z1], m }), i); return P; };
  const books = ['b1', 'b2', 'b3', 'b4', 'b5', 'b6', 'b7', 'b8'];
  const L = {
    bed(w, d, b, c, i) {
      const n = i.single ? 1 : 2, k = Math.round(w / .22), q = w / k;
      b(.02, .02, w - .02, d - .02, .06, .3, 'oak'); for (let a = 0; a < k; a++) b(a * q + .004, 0, (a + 1) * q - .004, .11, .1, 1.12, 'boucle');
      b(.04, .11, w - .04, d - .03, .3, .54, 'cushion'); b(0, .62, w, d - .01, .34, .6, 'duvet');
      const pw = (w - .16) / n; for (let a = 0; a < n; a++) { b(.08 + a * pw + .03, .13, .08 + (a + 1) * pw - .03, .5, .54, .72, 'cushion'); b(.08 + a * pw + .1, .3, .08 + (a + 1) * pw - .1, .56, .57, .79, i.single ? 'velvet' : 'taupe'); }
      b(-.015, d * .62, w + .015, d * .86, .33, .625, i.c === 'red' ? 'terracotta' : 'taupe');
    },
    sofa(w, d, B0, c, i) {
      const b = i.flip ? (u0, v0, u1, v1, ...r) => B0(w - u1, v0, w - u0, v1, ...r) : B0;
      b(.03, .03, w - .03, d - .03, .08, .3, 'boucle'); [[.1, .1], [w - .16, .1], [.1, d - .16], [w - .16, d - .16]].forEach(([u, v]) => b(u, v, u + .06, v + .06, 0, .08, 'black'));
      const m = i.corner > 1 ? i.corner : 2, s = i.corner ? (w - .17 - d) / m : (w - .18) / 3, e = i.corner ? [...Array.from({ length: m + 1 }, (_, k) => .17 + k * s), w] : [0, 1, 2, 3].map(k => .17 + k * s); for (let k = 0; k < e.length - 1; k++) { b(e[k], .2, e[k + 1] - .005, d, .29, .47, 'boucle'); b(e[k], .05, e[k + 1] - .005, .28, .4, .84, 'boucle'); }
      b(0, 0, .17, d, .1, .62, 'boucle'); b(.24, .24, .66, .4, .48, .84, 'velvet'); b(.7, .27, 1.06, .41, .47, .78, 'cushion'); b(w - .5, .24, w - .08, .4, .48, .84, 'taupe');
    },
    chaise(w, d, B0, c, i) {
      const b = i.flip ? (u0, v0, u1, v1, ...r) => B0(w - u1, v0, w - u0, v1, ...r) : B0; // the corner can be at either end
      if (i.wing) { // second arm of the corner sofa: three seats, and the back carries on behind the corner seat
        b(.03, .03, w, d - .03, .08, .3, 'boucle'); [[.1, .1], [.1, d - .16]].forEach(([u, v]) => b(u, v, u + .06, v + .06, 0, .08, 'black')); const s = (w - .17) / 3; for (let k = 0; k < 3; k++) { b(.17 + k * s, .2, .165 + (k + 1) * s, d, .29, .47, 'boucle'); b(.17 + k * s, .05, .165 + (k + 1) * s, .28, .4, .8, 'boucle'); }
        b(w, .05, w + .7, .28, .4, .8, 'boucle'); b(0, 0, .17, d, .1, .62, 'boucle'); b(.24, .24, .66, .4, .48, .82, 'taupe'); b(w - .3, .26, w + .14, .42, .48, .82, 'velvet'); return;
      }
      b(.03, .03, w - .03, d - .03, .08, .3, 'boucle'); b(0, 0, w, d, .29, .47, 'boucle'); b(.1, .1, w * .5, d - .1, .465, .5, 'taupe');
    },
    arm(w, d, b, c, i) { const m = { tan: 'leather', plum: 'velvet', wicker: 'wicker', white: 'boucle', red: 'terracotta' }[i.c] || i.c; b(.05, .05, w - .05, d - .02, .16, .3, m); b(.09, .1, w - .09, d, .29, .44, m === 'wicker' ? 'cushion' : m); b(0, 0, w, .15, .18, .8, m); b(0, .06, .1, d - .05, .18, .6, m); b(w - .1, .06, w, d - .05, .18, .6, m); [[.07, .06], [w - .1, .06], [.07, d - .1], [w - .1, d - .1]].forEach(([u, v]) => b(u, v, u + .03, v + .03, 0, .17, 'black')); },
    chair(w, d, b, c, i) { const m = { brown: 'leather', wicker: 'wicker' }[i.c] || i.c; b(.02, .03, w - .02, d - .02, .42, .5, m); b(.03, 0, w - .03, .07, .5, .84, m); [[.05, .04], [w - .08, .04], [.05, d - .08], [w - .08, d - .08]].forEach(([u, v]) => b(u, v, u + .03, v + .03, 0, .42, 'black')); },
    table(w, d, b, c, i) {
      const m = i.c === 'marble' ? 'marble' : 'stonetop'; b(0, 0, w, d, .72, .76, m); b(.05, .05, w - .05, d - .05, .69, .72, 'black'); [w * .24, w * .76].forEach(u => { b(u - .06, d * .2, u + .06, d * .8, .03, .69, m === 'marble' ? 'marble' : 'black'); b(u - .16, d * .16, u + .16, d * .84, 0, .03, 'brass'); });
      c(w / 2, d / 2, .11, .76, .98, 'clay'); [[0, 0], [.09, .05], [-.08, .06], [.02, -.09]].forEach(([a, e], k) => c(w / 2 + a, d / 2 + e, .13, 1.02 + k * .05, 1.24 + k * .05, 'leaf'));
      if (m === 'marble') { b(w * .2, d / 2 - .025, w * .8, d / 2 + .025, 1.92, 1.97, 'brass'); b(w * .21, d / 2 - .018, w * .79, d / 2 + .018, 1.905, 1.92, 'led'); [w * .24, w * .76].forEach(u => c(u, d / 2, .006, 1.97, 2.97, 'black')); [.13, .32, .68, .87].forEach(k => [.14, d - .14].forEach(v => c(w * k, v, .13, .76, .772, 'cushion'))); }
    },
    coffee(w, d, b, c, i) { b(0, 0, w, d, .28, .34, i.c === 'marsala' ? 'walnut' : 'stonetop'); b(.12, .12, w - .12, d - .12, 0, .28, i.c === 'marsala' ? 'marble' : 'stonetop'); b(w * .2, d * .22, w * .55, d * .5, .34, .37, 'b1'); b(w * .23, d * .25, w * .52, d * .48, .37, .395, 'b6'); c(w * .72, d * .66, .07, .34, .46, 'brass'); },
    side(w, d, b, c) { b(0, 0, w, d, .1, .46, 'walnut'); b(-.01, -.01, w + .01, d + .01, .46, .485, 'marble'); b(.03, d, w - .03, d + .008, .275, .285, 'brass'); c(w / 2, d / 2, .05, .485, .6, 'brass'); c(w / 2, d / 2, .11, .6, .84, 'lamp'); },
    island(w, d, b, c, i) {
      b(.06, .3, w - .06, d - .06, 0, .08, 'black'); b(.04, .26, w - .04, d - .015, .08, .87, 'walnut'); for (let u = .06; u < w - .08; u += .055) b(u, .23, u + .032, .265, .08, .87, 'oak'); b(0, 0, .05, d, 0, .93, 'marble'); b(w - .05, 0, w, d, 0, .93, 'marble'); b(0, 0, w, d, .87, .93, 'marble');
      [.25, .5, .75].forEach(k => b(w * k - .003, d - .016, w * k + .003, d - .01, .1, .85, 'black')); [.22, .5, .78].forEach(k => { c(w * k, d / 2, .005, 2.02, i.top || 2.97, 'black'); c(w * k, d / 2, .11, 1.8, 2.02, 'brass'); c(w * k, d / 2, .095, 1.79, 1.8, 'led'); }); c(w * .62, d * .55, .16, .93, .99, 'clay'); [[.05, .02], [-.06, .03], [0, -.06]].forEach(([a, e]) => c(w * .62 + a, d * .55 + e, .045, .96, 1.04, 'terracotta'));
    },
    counter(w, d, b, c, i) {
      if (i.duo) { // washing machine and dryer side by side, one worktop over both; the round doors are added in the scene
        [0, 1].forEach(k => { const u = w / 2 - .63 + k * .64; b(u, .03, u + .62, d - .02, .02, .85, 'white'); b(u + .02, d - .021, u + .6, d - .012, .71, .83, 'cushion'); b(u + .05, d - .013, u + .2, d - .006, .735, .81, 'steel'); b(u + .34, d - .013, u + .56, d - .006, .745, .8, 'screen'); });
        b(0, 0, w, d, .87, .91, 'marble'); b(0, 0, w, .015, .91, 1.45, 'marble'); b(0, 0, w, .34, 1.45, 2.3, 'oak'); b(w / 2 - .003, .34, w / 2 + .003, .344, 1.46, 2.29, 'walnut'); b(.02, .28, w - .02, .31, 1.438, 1.45, 'led'); [0, 1, 2].forEach(k => b(.12, .08, .5, .36, .91 + k * .055, .96 + k * .055, ['taupe', 'cushion', 'velvet'][k])); c(w - .16, .16, .05, .91, 1.12, 'clay'); return;
      }
      const s0 = i.washer ? .62 : 0; b(s0 + .02, 0, w - .01, d - .07, 0, .09, 'black'); b(s0, 0, w, d - .02, .09, .87, 'fronts'); const n = Math.max(1, Math.round((w - s0) / .6)); for (let k = 1; k < n; k++) b(s0 + k * (w - s0) / n - .003, d - .021, s0 + k * (w - s0) / n + .003, d - .016, .1, .84, 'black'); b(s0, d - .021, w, d - .015, .835, .85, 'brass');
      if (i.washer) { b(.02, .02, .6, d - .03, 0, .85, 'cushion'); c(.31, d - .03, .001, 0, 0, 'grey'); }
      b(0, 0, w, d, .87, .91, 'marble'); b(0, 0, w, .015, .91, 1.45, 'marble'); if (i.sink) { const u = w * i.sink; b(u, .14, u + .45, d - .14, .905, .914, 'steel'); c(u + .22, .09, .013, .91, 1.2, 'brass'); b(u + .21, .09, u + .23, .26, 1.18, 1.2, 'brass'); }
      if (i.upper) { b(0, 0, w, .34, 1.45, 2.3, 'oak'); for (let k = 1; k < n; k++) b(k * w / n - .003, .34, k * w / n + .003, .344, 1.46, 2.29, 'walnut'); b(.02, .28, w - .02, .31, 1.438, 1.45, 'led'); if (!i.washer && w > 2) { b(w * .22, .1, w * .22 + .6, d - .08, .91, .916, 'screen'); c(w * .88, .16, .05, .91, 1.12, 'clay'); } }
    },
    tall(w, d, b, c, i) { b(0, 0, w, d, 0, 2.35, 'fronts'); b(w / 2 - .003, d, w / 2 + .003, d + .004, i.oven ? 1.75 : .1, 2.33, 'black'); if (i.oven) { [[.75, 1.2], [1.25, 1.7]].forEach(([p, q]) => { b(.03, d, w - .03, d + .015, p, q, 'screen'); b(.08, d + .015, w - .08, d + .035, q - .07, q - .05, 'brass'); }); } else [w / 2 - .05, w / 2 + .03].forEach(u => b(u, d, u + .02, d + .025, .8, 1.5, 'brass')); },
    ward(w, d, b, c, i) {
      if (i.mir) { b(0, 0, w, d, 0, 2.45, 'lacquer'); b(0, d, w, d + .02, .06, 2.42, 'black'); return; }
      b(0, 0, w, d, 0, 2.45, 'lacquer'); const n = Math.max(1, Math.round(w / .55)); for (let k = 0; k < n; k++) { const a = k * w / n, e = (k + 1) * w / n; b(a + .004, d, e - .004, d + .018, .08, 2.42, 'oak'); const u = k % 2 ? a + .05 : e - .065; b(u, d + .018, u + .015, d + .04, .85, 1.55, 'brass'); } b(.02, d + .02, w - .02, d + .035, 2.425, 2.44, 'led');
    },
    library(w, d, b, c) {
      const n = Math.round(w / .8), q = (w - .03) / n; b(0, 0, w, .02, 0, 2.95, 'walnut'); for (let k = 0; k <= n; k++) b(k * q, 0, k * q + .03, d, 0, 2.95, 'oak'); b(0, 0, w, d, 2.9, 2.95, 'oak'); b(0, 0, w, d, 0, .06, 'black');
      for (let k = 0; k < n; k++) { b(k * q + .034, .02, (k + 1) * q - .004, d + .004, .06, .5, 'oak'); b((k + .5) * q - .06, d + .004, (k + .5) * q + .09, d + .022, .42, .435, 'brass'); } b(0, 0, w, d + .01, .5, .53, 'oak');
      for (let s = 0; s < 6; s++) { const z = .53 + s * .395; if (s) { b(.03, .02, w, d, z - .025, z, 'oak'); } b(.04, d - .03, w - .02, d - .018, z + .358, z + .366, 'led');
        for (let k = 0; k < n; k++) { const L0 = k * q + .045, R0 = (k + 1) * q - .015, kind = (s * 3 + k * 5) % 7; let u = L0, a = (s * 5 + k * 3) % 8, e = R0 - (kind % 3) * .14; if (kind === 6) { c((L0 + R0) / 2 - .12, d * .55, .07, z, z + .22, 'clay'); c((L0 + R0) / 2 + .13, d * .55, .05, z, z + .14, 'brass'); continue; } if (kind === 5) e = L0 + .36;
          while (u < e) { const t = .024 + ((a * 7) % 5) * .006; if (u + t > e) break; b(u, .06, u + t - .002, d - .05 - (a % 3) * .022, z, z + .2 + (a % 5) * .024, books[(a + s) % 8]); u += t; a = (a * 5 + 3) % 16; }
          if (kind === 5) { let zz = z; for (let j = 0; j < 4; j++) { b(e + .06 + j * .008, .07, R0 - .03 - j * .012, d - .06, zz, zz + .035, books[(j * 3 + s) % 8]); zz += .036; } c((e + R0) / 2, d * .5, .045, zz, zz + .06, 'brass'); } } }
      if (w > 2.6) { const u = w * .3; b(u, d + .1, u + .035, d + .135, 0, 2.6, 'walnut'); b(u + .4, d + .1, u + .435, d + .135, 0, 2.6, 'walnut'); for (let z = .28; z < 2.6; z += .29) b(u + .03, d + .1, u + .41, d + .13, z, z + .028, 'walnut'); b(0, d + .02, w, d + .04, 2.5, 2.525, 'brass'); }
    },
    slats(w, d, b, c, i) { b(0, 0, w, .012, 0, i.h, 'felt'); const n = Math.floor((w - .01) / .062); for (let k = 0; k < n; k++) b(k * .062 + .012, .012, k * .062 + .048, d + .004, .03, i.h - .05, 'oak'); b(.01, .012, w - .01, d + .012, i.h - .035, i.h - .02, 'led'); },
    tv(w, d, b, c, i) { if (!i.big) return null; const a = (w - 2.17) / 2; b(.05, 0, w - .05, d, .16, .42, 'walnut'); b(.05, 0, w - .05, d + .005, .42, .445, 'marble'); b(.1, .04, w - .1, .08, .145, .16, 'led'); [1, 2, 3].forEach(k => b(.05 + k * (w - .1) / 4 - .003, d, .05 + k * (w - .1) / 4 + .003, d + .004, .17, .41, 'black')); b(a, .03, a + 2.17, .075, .6, 1.82, 'black'); b(a + .012, .075, a + 2.158, .079, .612, 1.808, 'screen'); b(w - .5, .1, w - .24, .26, .445, .48, 'b6'); c(.3, d / 2, .07, .445, .68, 'clay'); },
    podium(w, d, b) { b(0, 0, w, d, 0, .165, 'walnut'); b(0, 0, w, d, .165, .18, 'felt'); b(.02, d - .005, w - .02, d + .006, .13, .145, 'led'); },
    cseats(w, d, b, c, i) { // tip-up cinema armchairs with cup holders
      const n = i.n, q = (w - .1) / n, m = 'cinered'; for (let k = 0; k <= n; k++) { const u = k * q; b(u, .12, u + .1, d - .1, 0, .56, 'felt'); b(u - .005, .1, u + .105, d - .06, .55, .63, m); c(u + .05, d - .16, .035, .625, .634, 'black'); }
      for (let k = 0; k < n; k++) { const u = k * q + .1, e = (k + 1) * q; b(u + .02, .12, e - .02, d - .12, 0, .22, 'felt'); b(u + .005, .14, e - .005, d, .22, .48, m); b(u + .005, 0, e - .005, .2, .3, .8, m); b(u + .03, -.01, e - .03, .17, .78, 1.1, m); }
    },
    pooltable(w, d, b, c) {
      b(.04, .04, w - .04, d - .04, .58, .7, 'walnut'); b(0, 0, w, .1, .7, .83, 'walnut'); b(0, d - .1, w, d, .7, .83, 'walnut'); b(0, .1, .1, d - .1, .7, .83, 'walnut'); b(w - .1, .1, w, d - .1, .7, .83, 'walnut'); b(.09, .09, w - .09, d - .09, .7, .79, 'baize');
      [[.1, 0], [d - .125, 0]].forEach(([v]) => { b(.16, v, w / 2 - .06, v + .025, .78, .815, 'baize'); b(w / 2 + .06, v, w - .16, v + .025, .78, .815, 'baize'); }); [.1, w - .125].forEach(u => b(u, .16, u + .025, d - .16, .78, .815, 'baize'));
      [[.1, .1], [w / 2, .085], [w - .1, .1], [.1, d - .1], [w / 2, d - .085], [w - .1, d - .1]].forEach(([u, v]) => { c(u, v, .052, .79, .834, 'black'); c(u, v, .064, .826, .832, 'brass'); }); [[.1, .1], [w - .22, .1], [.1, d - .22], [w - .22, d - .22]].forEach(([u, v]) => { b(u, v, u + .12, v + .12, .03, .58, 'walnut'); b(u - .01, v - .01, u + .13, v + .13, 0, .03, 'brass'); });
      const col = ['yellow', 'slate', 'red', 'plum', 'tan', 'leafbook', 'marsala', 'black', 'yellow', 'slate', 'red', 'plum', 'tan', 'leafbook', 'marsala']; let n = 0; for (let r = 0; r < 5; r++) for (let k = 0; k <= r; k++) b({ c: [w * .68 + r * .046, d / 2 + (k - r / 2) * .053, .026], z: [.79, .842], m: col[n++], ball: 1 }); b({ c: [w * .27, d / 2 + .06, .026], z: [.79, .842], m: 'cushion', ball: 1 }); b(w * .12, d * .32, w * .12 + .9, d * .32 + .018, .835, .853, 'oak');
      b(w * .18, d / 2 - .09, w * .82, d / 2 + .09, 1.72, 1.8, 'hood'); b(w * .19, d / 2 - .075, w * .81, d / 2 + .075, 1.712, 1.722, 'led'); [w * .28, w * .72].forEach(u => c(u, d / 2, .006, 1.8, 2.8, 'black'));
    },
    bar(w, d, b, c) {
      b(.02, 0, w - .02, d - .05, 0, .08, 'black'); b(0, 0, w, d - .02, .08, 1.0, 'walnut'); for (let u = .62; u < w - .03; u += .055) b(u, d - .02, u + .034, d, .1, .97, 'oak'); b(.04, d - .02, .58, d - .008, .1, .95, 'screen'); b(.09, d - .008, .53, d - .005, .16, .9, 'film'); b(-.01, 0, w + .01, d + .02, 1.0, 1.045, 'marble'); b(0, d, w, d + .012, .975, .99, 'led');
      b(0, 0, w, .012, 1.045, 2.25, 'mirror'); b(-.02, 0, 0, .22, 1.045, 2.27, 'walnut'); b(w, 0, w + .02, .22, 1.045, 2.27, 'walnut'); [1.42, 1.78, 2.24].forEach((z, r) => { b(0, .012, w, .21, z, z + .028, 'walnut'); b(.02, .02, w - .02, .035, z - .012, z, 'led'); if (r < 2) for (let k = 0, u = .1; u < w - .08; k++, u += .105 + (k % 4 === 3 ? .09 : 0)) { const m = ['bot1', 'bot2', 'bot3', 'clay', 'bot2', 'brass'][(k * 5 + r) % 6], H0 = .17 + (k * 7 % 4) * .018; c(u, .12, .034, z + .028, z + .028 + H0, m); c(u, .12, .012, z + .028 + H0, z + .1 + H0, m); } });
      b(w - .52, .1, w - .12, d - .08, 1.04, 1.05, 'steel'); c(w - .32, .07, .012, 1.045, 1.32, 'brass'); b(w - .33, .07, w - .31, .22, 1.3, 1.32, 'brass'); [0, 1, 2, 3].forEach(k => { const u = .75 + k * .1; c(u, d - .13, .03, 1.045, 1.05, 'glass'); c(u, d - .13, .004, 1.05, 1.13, 'steel'); c(u, d - .13, .032, 1.13, 1.2, 'glass'); });
    },
    mirror(w, d, b, c, i) { b(0, 0, w, d, .06, i.h, 'brass'); },
    fire360(w, d, b, c) {
      b(0, 0, w, d, 0, .36, 'travertine'); b(-.06, -.06, w + .06, d + .06, .33, .37, 'travertine'); b(.05, .05, w - .05, d - .05, .37, .385, 'black'); [[.015, .015], [w - .045, .015], [.015, d - .045], [w - .045, d - .045]].forEach(([u, v]) => b(u, v, u + .03, v + .03, .37, 1.22, 'black'));
      b(.03, .024, w - .03, .03, .38, 1.22, 'glass'); b(.03, d - .03, w - .03, d - .024, .38, 1.22, 'glass'); b(.024, .03, .03, d - .03, .38, 1.22, 'glass'); b(w - .03, .03, w - .024, d - .03, .38, 1.22, 'glass');
      b(-.02, -.02, w + .02, d + .02, 1.22, 2.98, 'hood'); b(-.024, -.024, w + .024, d + .024, 1.22, 1.245, 'brass'); for (let u = .14; u < w - .1; u += .07) b(u, d * .3, u + .012, d * .7, .385, .4, 'steel');
    },
    vanity(w, d, b, c, i) {
      const n = i.n; b(0, 0, w, d - .02, .4, .82, 'walnut'); const m = Math.floor(w / .05); for (let k = 0; k < m; k++) b(k * w / m + .006, d - .02, (k + 1) * w / m - .006, d, .4, .82, 'oak'); b(-.01, 0, w + .01, d + .01, .82, .86, 'marble'); b(0, 0, w, .012, .86, 1.12, 'marble');
      for (let k = 0; k < n; k++) { const u = w * (k + .5) / n; c(u, d * .55, .18, .86, .98, 'cushion'); c(u, d * .55, .155, .975, .984, 'grey'); c(u, .07, .012, .86, 1.12, 'brass'); b(u - .01, .07, u + .01, .2, 1.1, 1.12, 'brass'); } b(.06, .001, w - .06, .015, 1.2, 2.08, 'led'); b(.075, .015, w - .075, .028, 1.215, 2.065, 'mirror');
    },
    shower(w, d, b, c) { b(0, 0, w, d, 0, .03, 'travertine'); b(0, 0, w, .012, .03, 2.5, 'marble'); b(.012, d - .012, w, d, .03, 2.1, 'glass'); b(0, d - .015, w, d + .003, 2.1, 2.115, 'brass'); c(w / 2, .1, .012, 1.0, 2.2, 'brass'); b(w / 2 - .012, .1, w / 2 + .012, d * .45, 2.18, 2.2, 'brass'); c(w / 2, d * .45, .13, 2.15, 2.17, 'brass'); b(w * .2, 0, w * .2 + .4, .02, 1.2, 1.5, 'walnut'); },
    tub(w, d, b) { b(0, 0, w, .09, .02, .58, 'cushion'); b(0, d - .09, w, d, .02, .58, 'cushion'); b(0, 0, .12, d, .02, .58, 'cushion'); b(w - .12, 0, w, d, .02, .58, 'cushion'); b(.06, .06, w - .06, d - .06, .02, .2, 'cushion'); b(.1, .08, w - .1, d - .08, .4, .41, 'water'); },
    screen(w, d, b, c) { b(0, 0, w, d, .5, 2.08, 'black'); b(.04, d, w - .04, d + .006, .54, 2.04, 'film'); b(-.05, 0, w + .05, .3, .12, .36, 'walnut'); b(0, .02, w, .05, .1, .12, 'led'); [.12, w - .34].forEach(u => b(u, .3, u + .22, .31, .15, .33, 'felt')); },
    hallbench(w, d, b, c) { b(0, 0, w, d, .8, .84, 'marble'); [.12, w - .12].forEach(u => b(u - .03, .04, u + .03, d - .04, 0, .8, 'brass')); c(w * .25, d / 2, .07, .84, 1.06, 'clay'); b(w * .55, .08, w * .55 + .24, d - .06, .84, .87, 'b4'); },
    divider(w, d, b, c) { b(0, 0, w, d, 0, .52, 'walnut'); b(-.01, -.01, w + .01, d + .01, .52, .55, 'marble'); [.03, w / 2 - .02, w - .07].forEach(u => [.05, d - .09].forEach(v => b(u, v, u + .04, v + .04, .55, 2.97, 'black'))); [1.0, 1.5, 2.0, 2.5].forEach((z, s) => { b(.02, .04, w - .02, d - .04, z, z + .03, 'oak'); b(.05, d - .07, w - .05, d - .06, z - .008, z, 'led'); if (s < 3) { let u = .12 + s * .3; for (let k = 0; k < 7; k++) { b(u, .08, u + .028, d - .1, z + .03, z + .22 + (k % 3) * .03, books[(k + s * 2) % 8]); u += .03; } c((.85 + s * .22) % (w - .2) + .1, d / 2, .06, z + .03, z + .2, s % 2 ? 'clay' : 'brass'); } }); },
    desk(w, d, b, c, i) { const m = i.c === 'black' ? 'walnut' : 'oak'; b(0, 0, w, d, .71, .75, m); [.05, w - .09].forEach(u => { b(u, .06, u + .04, .1, 0, .71, 'black'); b(u, d - .1, u + .04, d - .06, 0, .71, 'black'); }); b(w / 2 - .18, d / 2 - .1, w / 2 + .18, d / 2 + .14, .75, .765, 'grey'); c(w - .16, .14, .06, .75, .77, 'brass'); c(w - .16, .14, .01, .77, 1.12, 'brass'); c(w - .16, .16, .09, 1.1, 1.2, 'lamp'); },
    stool(w, d, b, c) { c(w / 2, d / 2, .17, .62, .7, 'leather'); c(w / 2, d / 2, .02, .02, .62, 'brass'); c(w / 2, d / 2, .16, 0, .02, 'brass'); },
    round(w, d, b, c) { c(w / 2, d / 2, w / 2, .72, .76, 'walnut'); c(w / 2, d / 2, .06, .03, .72, 'black'); c(w / 2, d / 2, .24, 0, .03, 'black'); c(w / 2, d / 2, .2, 1.85, 2.05, 'brass'); c(w / 2, d / 2, .18, 1.84, 1.85, 'led'); c(w / 2, d / 2, .006, 2.05, 2.8, 'black'); },
    sideboard(w, d, b, c) { b(0, 0, w, d, .14, .76, 'walnut'); b(-.01, 0, w + .01, d + .01, .76, .785, 'marble'); [.05, w - .1].forEach(u => b(u, .05, u + .05, d - .05, 0, .14, 'brass')); for (let k = 0; k < Math.floor(w / .05); k++) b(k * .05 + .006, d, k * .05 + .042, d + .015, .16, .74, 'oak'); c(w * .82, d / 2, .11, .785, 1.1, 'clay'); [[0, 0], [.08, .04], [-.07, .05]].forEach(([a, e], k) => c(w * .82 + a, d / 2 + e, .12, 1.12 + k * .06, 1.36 + k * .06, 'leaf')); c(w * .2, d / 2, .1, .785, 1.02, 'lamp'); },
    treadmill(w, d, b) { b(0, .15, w, d, .04, .18, 'black'); b(.08, .3, w - .08, d - .05, .18, .19, 'felt'); [.02, w - .07].forEach(u => { b(u, .1, u + .05, .18, .1, 1.25, 'steel'); b(u, .15, u + .05, .6, .92, .96, 'black'); }); b(0, .04, w, .12, 1.12, 1.45, 'black'); b(.06, .12, w - .06, .125, 1.16, 1.42, 'film'); },
    dumbbells(w, d, b, c) { [0, w - .05].forEach(u => b(u, 0, u + .05, d, 0, .95, 'black')); [.3, .62, .9].forEach(z => { b(0, .02, w, d - .04, z, z + .03, 'steel'); for (let u = .1; u < w - .2; u += .24) { b(u, .06, u + .07, .2, z + .03, z + .15, 'black'); b(u, .24, u + .07, .38, z + .03, z + .15, 'black'); b(u + .025, .1, u + .045, .34, z + .08, z + .1, 'steel'); } }); },
    fire(w, d, b) { b(0, 0, w, d, 0, 2.6, 'travertine'); b(-.5, 0, w + .4, d - .1, 0, .38, 'travertine'); b(w / 2 - .5, d, w / 2 + .5, d + .012, .45, 1.05, 'black'); b(w / 2 - .46, d + .012, w / 2 + .46, d + .016, .49, 1.01, 'screen'); },
  };
  return i => { const f = L[i.t]; if (!f) return null; let ok = true; const P = make(i, (...a) => { if (f(...a) === null) ok = false; }); return ok ? P : null; };
})();
const SOFT = new Set(['boucle', 'cushion', 'velvet', 'taupe', 'duvet', 'leather', 'terracotta', 'cinered']);
