// forge/hand/gloss/mistletoe.mjs — a mistletoe sprig leaning to the right: a stem forking into two twigs, each ending in a
// pair of glossy spoon-shaped leaves (the near leaf of each pair overlaps the far one on a carved seam), a cluster of
// three berries in the fork (wm-s, they pulse), and a small ribbon bow tied round the stem below. The generated upright
// sprig merged with its berries into a body shape and read as a seated person.
import { parsePath, circle } from '../../kernel/geom.mjs'
import { setOf, unionSets, differenceSets, dilate, roundStrokeSet } from '../../kernel/bool.mjs'
import gloss from '../../styles/gloss.mjs'

// ---- kit: region sets lit by the gloss renderer itself (same vinyl mass, same carved light) ----------------
const f2 = v => Math.round(v * 100) / 100
const dedupe = r => r.filter((p, i) => { const q = r[(i + r.length - 1) % r.length]; return Math.hypot(p[0] - q[0], p[1] - q[1]) > 1e-3 })
const S = d => setOf(parsePath(d, 0.1).map(s => dedupe(s.pts)).filter(r => r.length > 2))
const disc = (x, y, r) => setOf([circle(x, y, r, 0.1)])
const bar = (pts, w) => roundStrokeSet(pts, w)
const U = (...s) => unionSets(s.filter(x => x && x.length))
const minus = (a, b, gap = 0) => differenceSets(a, gap ? dilate(b, gap) : b)
const rot = (p, c, deg) => { const a = deg * Math.PI / 180, x = p[0] - c[0], y = p[1] - c[1]; return [f2(c[0] + x * Math.cos(a) - y * Math.sin(a)), f2(c[1] + x * Math.sin(a) + y * Math.cos(a))] }
// one plate: region sets as fills, optional stroke paths (2.7u tubes), closed/open cutouts as path data or sets
// (ring vertices are nudged off the field's grid rows: a vertex exactly on a scanline flips its even-odd fill)
const nudge = set => set.map(r => r.map(p => [p[0] + 0.0031, p[1] + 0.0037]))
function lit(name, cls, fills, { lines = [], cuts = [] } = {}) {
  const F = fills.filter(s => s && s.length).map(nudge).map(set => ({ d: '', subs: set.map(r => ({ pts: r, closed: true })), set }))
  const P = lines.map((d, i) => ({ id: 'p' + i, d, plate: 'K', subs: parsePath(d) }))
  const C = cuts.map(c => typeof c === 'string' ? { d: c, subs: parsePath(c, 0.1) } : { d: '', subs: nudge(c).map(r => ({ pts: r, closed: true })) })
  const sk = { name, paths: P, fills: F, cutouts: C, lines: P.flatMap(p => p.subs.map(s => ({ pts: s.pts, closed: s.closed, plate: 'K', pathId: p.id }))), fillSet: U(...F.map(f => f.set)) }
  return gloss.render(sk).map(([t, a]) => [t, { ...a, class: cls }])
}

// a mistletoe leaf from base b to tip t: obovate, slim at the stalk and broad and round at the tip, half-width w;
// grow > 0 gives the same leaf offset outward by about that much (its seam)
function leafS(b, t, w, grow = 0) {
  const L0 = Math.hypot(t[0] - b[0], t[1] - b[1]), ux = (t[0] - b[0]) / L0, uy = (t[1] - b[1]) / L0
  const B = [b[0] - ux * grow, b[1] - uy * grow], L = L0 + 2 * grow, W = w + grow, s = 0.3 + grow
  const P = (u, v) => `${f2(B[0] + ux * u * L - uy * v)} ${f2(B[1] + uy * u * L + ux * v)}`
  return S(`M${P(0, s)} C${P(0.3, s + 0.15)} ${P(0.45, W)} ${P(0.72, W)} C${P(0.95, W)} ${P(1.02, W * 0.55)} ${P(1, 0)} C${P(1.02, -W * 0.55)} ${P(0.95, -W)} ${P(0.72, -W)} C${P(0.45, -W)} ${P(0.3, -s - 0.15)} ${P(0, -s)} Z`)
}
// drawn upright, then turned about the centre (geometry baked, no transform attribute)
const TILT = 20, turn = p => rot(p, [12, 12], TILT), tr = set => set.map(r => r.map(turn))
const FORK = [12, 13.5], TW = [[8.5, 10], [15.5, 10]]
// [leaf base, leaf tip]: far leaves (outer) first, near leaves (upper) in front of them; the berries sit on the fork
const FAR = [[TW[0], [1.75, 8.75]], [TW[1], [22.25, 8.75]]]
const NEAR = [[TW[0], [6.25, 1.5]], [TW[1], [17.75, 1.5]]]
const BERRIES = [[12, 11.2, 1.55], [10.25, 14.1, 1.55], [13.75, 14.1, 1.55]]
const BOW = ['M12 19.75 C10.7 17.9 7.6 17.45 7.6 19.35 C7.6 21.15 10.6 20.7 12 19.75 Z', 'M12 19.75 C13.3 17.9 16.4 17.45 16.4 19.35 C16.4 21.15 13.4 20.7 12 19.75 Z']
const W = 2.6

export default function render(icon) {
  const name = (icon && icon.name) || 'mistletoe'
  const berries = U(...BERRIES.map(([x, y, r]) => disc(x, y, r)))
  const bMoat = U(...BERRIES.map(([x, y, r]) => disc(x, y, r + 0.9)))
  const near = U(...NEAR.map(([b, t]) => leafS(b, t, W)))
  const nMoat = U(...NEAR.map(([b, t]) => leafS(b, t, W, 1)))
  const far = minus(U(...FAR.map(([b, t]) => leafS(b, t, W))), nMoat)
  const bow = U(...BOW.map(S), disc(12, 19.75, 1.05))
  const stem = minus(U(bar([TW[0], FORK, TW[1]], 1.3), bar([FORK, [12, 22.5]], 1.3)), disc(12, 19.75, 1.95))
  // each layer is lit on its own, so the seams between them stay open
  return [
    ...lit(name, 'wm-k', [tr(minus(U(far, stem), bMoat))]),
    ...lit(name, 'wm-k', [tr(minus(near, bMoat))]),
    ...lit(name, 'wm-k', [tr(bow)]),
    ...BERRIES.flatMap(([x, y, r]) => lit(name, 'wm-s', [tr(disc(x, y, r))])),
  ]
}
