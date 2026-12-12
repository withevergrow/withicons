// forge/hand/gloss/gulal.mjs — a shallow plate with a clear lipped rim, a conical heap of colour powder piled on it
// (wm-a, it pulses) parted from the rim by a seam, and a few round grains of powder flying up (wm-s, they rise).
// The earlier bowl with a rounded mound read as a hat or a bowl of soup.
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

const PLATE = 'M1.75 16.5 H22.25 C21.9 18.5 19.6 19.75 16.5 19.75 H7.5 C4.4 19.75 2.1 18.5 1.75 16.5 Z'
const FOOT = 'M8 19 H16 V20.25 A1 1 0 0 1 15 21.25 H9 A1 1 0 0 1 8 20.25 Z'
const HEAP = 'M4.5 14.6 C6.9 13.6 9.4 8.6 10.75 6 C11.3 5 12.7 5 13.25 6 C14.6 8.6 17.1 13.6 19.5 14.6 C20.2 14.9 19.9 15.4 19.25 15.4 Q12 15.9 4.75 15.4 C4.1 15.4 3.8 14.9 4.5 14.6 Z'
const GRAINS = [[5.25, 9.25, 1.1], [18.75, 9, 1.2], [7.25, 4.75, 0.85], [17, 3.75, 0.95], [3, 12.75, 0.7], [21, 13, 0.65]]

export default function render(icon) {
  const name = (icon && icon.name) || 'gulal'
  return [
    ...lit(name, 'wm-k', [U(S(PLATE), S(FOOT))]),
    ...lit(name, 'wm-a', [S(HEAP)]),
    ...lit(name, 'wm-s', [U(...GRAINS.map(([x, y, r]) => disc(x, y, r)))]),
  ]
}
