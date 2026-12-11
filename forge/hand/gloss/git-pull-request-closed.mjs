// forge/hand/gloss/git-pull-request-closed.mjs — the pull-request nodes at the same size as git-pull-request, a stem
// between the left nodes, a short stub up from the target node, and a slim X (wm-s, it pops) standing alone in the
// clear space top right. The generated X was a pair of 2.7u tubes that crowded the stub and the node.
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

export default function render(icon) {
  const name = (icon && icon.name) || 'git-pull-request-closed'
  const ring = (x, y) => `M${x + 3} ${y} A3 3 0 1 1 ${x - 3} ${y} A3 3 0 1 1 ${x + 3} ${y} Z`
  const N = [[5, 6], [5, 18], [19, 18]]
  const x = U(bar([[16.75, 3.25], [21.25, 7.75]], 2.1), bar([[21.25, 3.25], [16.75, 7.75]], 2.1))
  return [
    ...lit(name, 'wm-k', N.map(([a, b]) => S(ring(a, b))), { lines: [...N.map(([a, b]) => ring(a, b)), 'M5 9 V15', 'M19 12 V15'] }),
    ...lit(name, 'wm-s', [x]),
  ]
}
