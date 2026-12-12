// forge/hand/gloss/gift-stack.mjs — a big gift box with a smaller box stacked on it, a clear seam between them, one
// vertical ribbon groove running down both and a single two-loop bow on top (wm-a, it pops). The generated drawing
// fused both boxes and their ribbons into one lumpy mass.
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

const BIG = 'M3.5 14.25 A1.75 1.75 0 0 1 5.25 12.5 H18.75 A1.75 1.75 0 0 1 20.5 14.25 V19.25 A1.75 1.75 0 0 1 18.75 21 H5.25 A1.75 1.75 0 0 1 3.5 19.25 Z'
const SMALL = 'M6.5 8 A1.5 1.5 0 0 1 8 6.5 H16 A1.5 1.5 0 0 1 17.5 8 V9.5 A1.5 1.5 0 0 1 16 11 H8 A1.5 1.5 0 0 1 6.5 9.5 Z'
// the bow: two leaf-shaped loops thrown out from a knot
const BOW = ['M12 4.6 C10.6 2 8 1.4 7.7 2.9 C7.45 4.2 9.6 4.9 12 4.6 Z', 'M12 4.6 C13.4 2 16 1.4 16.3 2.9 C16.55 4.2 14.4 4.9 12 4.6 Z']

export default function render(icon) {
  const name = (icon && icon.name) || 'gift-stack'
  const rib = 'M12 7 V20.5'
  return [
    ...lit(name, 'wm-k', [S(BIG), S(SMALL)], { cuts: [rib, 'M5 16.25 H19'] }),
    ...lit(name, 'wm-a', [U(...BOW.map(S), disc(12, 4.4, 1.05))]),
  ]
}
