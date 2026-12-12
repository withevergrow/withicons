// forge/hand/gloss/heater.mjs — a column heater: a rounded body carved into four vertical fins, two feet, and three wavy
// heat lines rising above it (wm-s, they rise). The generated flames on a ribbed box read as candles.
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

const BODY = 'M3.5 11.75 A2 2 0 0 1 5.5 9.75 H18.5 A2 2 0 0 1 20.5 11.75 V17.75 A2 2 0 0 1 18.5 19.75 H5.5 A2 2 0 0 1 3.5 17.75 Z'
const wave = x => `M${x} 7.75 C${x - 1.1} 6.5 ${x - 1.1} 5.6 ${x} 4.75 C${x + 1.1} 3.9 ${x + 1.1} 3 ${x} 2`

export default function render(icon) {
  const name = (icon && icon.name) || 'heater'
  const feet = U(bar([[6.5, 19], [6.5, 21.25]], 2), bar([[17.5, 19], [17.5, 21.25]], 2))
  const waves = U(...[7.5, 12, 16.5].map(x => bar(parsePath(wave(x), 0.1)[0].pts, 1.6)))
  return [
    ...lit(name, 'wm-k', [S(BODY), feet], { cuts: ['M7.75 12 V17.5', 'M12 12 V17.5', 'M16.25 12 V17.5'] }),
    ...lit(name, 'wm-s', [waves]),
  ]
}
