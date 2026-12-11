// forge/hand/gloss/holly.mjs — two big spiky holly leaves fanning down and out, each with a carved midrib, and a trio of
// round berries (wm-a, they pulse) tucked in the joint above them on a clear moat. The earlier drawing had thin, small
// leaves that looked weightless next to the solid siblings.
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

// a holly leaf from base b to tip t: a pointed oval whose edge runs in concave bays between sharp spines
function leaf(b, t, W, spines = [0.24, 0.5, 0.76]) {
  const L = Math.hypot(t[0] - b[0], t[1] - b[1]), ux = (t[0] - b[0]) / L, uy = (t[1] - b[1]) / L
  const P = (u, w) => [f2(b[0] + ux * u * L - uy * w), f2(b[1] + uy * u * L + ux * w)]
  const knots = [0, ...spines, 1], side = []
  for (let q = 0; q <= 120; q++) {
    const u = q / 120, env = W * Math.pow(Math.sin(Math.PI * (0.02 + 0.98 * u)), 0.75) + (u < 0.06 ? 0.5 : 0)
    let k = 0; while (k < knots.length - 2 && u > knots[k + 1]) k++
    const s = (u - knots[k]) / (knots[k + 1] - knots[k]), bay = Math.pow(Math.sin(Math.PI * s), 0.8) * (k === 0 ? 0.5 : 0.95)
    side.push(Math.max(0.05, env - bay))
  }
  const up = side.map((w, q) => P(q / 120, w)), dn = side.map((w, q) => P(q / 120, -w)).reverse()
  return setOf([[...up, ...dn]])
}
const LEAVES = [[[11, 13.25], [1.5, 18.75]], [[13, 13.25], [22.5, 18.75]]]
const BERRIES = [[12, 6.1, 2.15], [9.3, 10.25, 2.15], [14.7, 10.25, 2.15]]

export default function render(icon) {
  const name = (icon && icon.name) || 'holly'
  const berries = U(...BERRIES.map(([x, y, r]) => disc(x, y, r)))
  const leaves = minus(U(...LEAVES.map(([b, t]) => leaf(b, t, 4.3))), U(...BERRIES.map(([x, y, r]) => disc(x, y, r + 1.1))))
  const ribs = LEAVES.map(([b, t]) => {
    const L = Math.hypot(t[0] - b[0], t[1] - b[1]), ux = (t[0] - b[0]) / L, uy = (t[1] - b[1]) / L
    const P = (u, w) => `${f2(b[0] + ux * u * L - uy * w)} ${f2(b[1] + uy * u * L + ux * w)}`
    return `M${P(0.28, 0)} Q${P(0.5, 0.85)} ${P(0.82, 0)} Q${P(0.5, -0.85)} ${P(0.28, 0)} Z`
  })
  return [
    ...lit(name, 'wm-k', [leaves], { cuts: ribs }),
    ...lit(name, 'wm-a', [berries]),
  ]
}
