// forge/hand/gloss/dices.mjs — two glossy dice: a big upright die showing five round pips in front, and a smaller die
// tipped 20 degrees behind it showing two, parted from the front die by a clear 1.5u gap. The generated drawing
// stacked two square tiles edge to edge with no perspective, so it read as two phones.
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

const C1 = [8.5, 14.75], H1 = 6, R1 = 2.6          // front die: centre, half size, corner radius
const C2 = [16.25, 7.75], H2 = 4.6, R2 = 2, A2 = 20  // back die, tipped
function rrect(c, h, r, deg = 0) {
  const pts = []
  for (const [sx, sy, a0] of [[1, 1, 0], [-1, 1, 90], [-1, -1, 180], [1, -1, 270]])
    for (let q = 0; q <= 8; q++) { const a = (a0 + q * 90 / 8) * Math.PI / 180; pts.push(rot([c[0] + sx * (h - r) + r * Math.cos(a), c[1] + sy * (h - r) + r * Math.sin(a)], c, deg)) }
  return setOf([pts])
}
const PIP1 = [[0, 0], [-3.2, -3.2], [3.2, -3.2], [-3.2, 3.2], [3.2, 3.2]], P1 = 1.2
const PIP2 = [[-2.1, -2.1], [2.1, 2.1]], P2 = 1.05

export default function render(icon) {
  const name = (icon && icon.name) || 'dices'
  const front = rrect(C1, H1, R1), back = minus(rrect(C2, H2, R2, A2), front, 1.5)
  return [
    ...lit(name, 'wm-k', [back], { cuts: [U(...PIP2.map(([x, y]) => disc(...rot([C2[0] + x, C2[1] + y], C2, A2), P2)))] }),
    ...lit(name, 'wm-k', [front], { cuts: [U(...PIP1.map(([x, y]) => disc(C1[0] + x, C1[1] + y, P1)))] }),
  ]
}
