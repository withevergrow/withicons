// forge/hand/gloss/helicopter.mjs — a helicopter in side view: a teardrop cabin with a carved windscreen, a long tapering
// tail boom ending in a small tail rotor, a thin main rotor bar on a mast, and skids on two struts. The generated
// drawing had an oversized bubble, a stub of a tail and a flat bar for a rotor.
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

const CABIN = 'M2.75 13 C2.75 10.2 5.2 8.5 8.75 8.5 C11.4 8.5 13.2 9.4 14.6 10.6 L21 10.15 V12.15 L14.4 15.3 C13.2 16.7 11.3 17.5 8.75 17.5 C5.2 17.5 2.75 15.8 2.75 13 Z'
const WINDOW = 'M4.6 12.4 C4.8 10.9 6.2 10.25 8.25 10.25 V12.6 H4.9 Z'

export default function render(icon) {
  const name = (icon && icon.name) || 'helicopter'
  const body = U(
    S(CABIN),
    bar([[2.75, 4.75], [16.75, 4.75]], 1.5),           // main rotor
    bar([[9, 4.75], [9, 9]], 1.6),                     // mast
    bar([[20.75, 7.75], [20.75, 14.25]], 1.4),          // tail rotor
    bar([[6.5, 17], [6, 20.25]], 1.3), bar([[11.5, 17], [12, 20.25]], 1.3),   // struts
    bar([[3, 20.25], [15.25, 20.25], [16.5, 19.25]], 1.4),                      // skid, toe turned up
  )
  return lit(name, 'wm-k', [body], { cuts: [WINDOW] })
}
