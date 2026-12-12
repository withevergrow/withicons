// forge/hand/gloss/lion-head.mjs — a lion head: a scalloped mane ring standing clear of a round face with two round ears,
// carved eye sockets with glossy pupils (wm-a, they blink), and a muzzle groove under a black nose. The generated mane
// swallowed the face and the features were muddy, so it read as a clown or a flower.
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

const C = [12, 12.5], FR = 5.6
function mane() {
  const pts = [], n = 14
  for (let q = 0; q < n * 12; q++) {
    const a = (q / (n * 12)) * 2 * Math.PI - Math.PI / 2, ph = (q % 12) / 12
    pts.push([f2(C[0] + Math.cos(a) * (9.3 + 1.45 * Math.pow(Math.sin(ph * Math.PI), 0.7))), f2(C[1] - 0.25 + Math.sin(a) * (9.3 + 1.45 * Math.pow(Math.sin(ph * Math.PI), 0.7)))])
  }
  return pts
}

export default function render(icon) {
  const name = (icon && icon.name) || 'lion-head'
  const face = U(disc(C[0], C[1], FR), disc(7.9, 8.2, 1.6), disc(16.1, 8.2, 1.6))
  const ring = minus(setOf([mane()]), U(disc(C[0], C[1], FR + 1.4), disc(7.9, 8.2, 3), disc(16.1, 8.2, 3)))
  const eyes = [[9.75, 11.5], [14.25, 11.5]]
  return [
    ...lit(name, 'wm-k', [ring]),
    ...lit(name, 'wm-k', [face], { cuts: [U(...eyes.map(([x, y]) => disc(x, y, 1.15))), 'M12 15.2 V16.2 M9.9 15.9 C10.7 17.2 12 17.1 12 16.2 C12 17.1 13.3 17.2 14.1 15.9', 'M10.5 13.9 H13.5 L12 15.3 Z'] }),
    ...lit(name, 'wm-a', eyes.map(([x, y]) => disc(x + 0.1, y + 0.15, 0.6))),
  ]
}
