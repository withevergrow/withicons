// forge/hand/gloss/marigold.mjs — a marigold seen from above: an outer ring of ruffled petals (each nicked at its tip) in
// a ragged silhouette, a groove, then an inner ring of petals set between them (wm-a, it spins) around a carved round
// centre. The generated drawing was one scalloped coin with a tiny flower in it and read as a badge or a cookie.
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

const C = [12, 12]
// a ring of n petals between radii r0 (deep notch) and r1 (petal tip), each tip nicked into two ruffles
function bloom(n, r0, r1, phase, nick, wob) {
  const pts = [], M = n * 32
  for (let q = 0; q < M; q++) {
    const a = q / M * 2 * Math.PI + phase, t = (q % 32) / 32, k = Math.floor(q / 32)
    const lobe = Math.pow(Math.sin(t * Math.PI), 0.55) - nick * Math.exp(-Math.pow((t - 0.5) / 0.07, 2))
    const r = r0 + (r1 - r0 + wob * Math.sin(k * 2.3)) * lobe
    pts.push([f2(C[0] + Math.cos(a) * r), f2(C[1] + Math.sin(a) * r)])
  }
  return setOf([pts])
}

export default function render(icon) {
  const name = (icon && icon.name) || 'marigold'
  const inner = bloom(7, 4, 6.4, 0.45, 0.12, 0.15)
  const outer = minus(bloom(10, 7.2, 10.7, 0, 0.14, 0.3), bloom(7, 5.2, 7.6, 0.45, 0, 0.15))
  return [
    ...lit(name, 'wm-k', [outer]),
    ...lit(name, 'wm-a', [inner], { cuts: [disc(12, 12, 1.8)] }),
  ]
}
