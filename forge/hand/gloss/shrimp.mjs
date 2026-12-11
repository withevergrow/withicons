// forge/hand/gloss/shrimp.mjs — a glossy shrimp curled in a clean C: a round head with an eye and two sweeping
// antennae, a tapering body cut into segments, and a fanned tail tucked under. The generated drawing read as a hook.
import { parsePath, circle } from '../../kernel/geom.mjs'
import { setOf, unionSets, differenceSets, dilate, roundStrokeSet } from '../../kernel/bool.mjs'
import gloss from '../../styles/gloss.mjs'

// ---- kit: region sets lit by the gloss renderer itself (same vinyl mass, same carved light) ----------------
const f2 = v => Math.round(v * 100) / 100
const dedupe = r => r.filter((p, i) => { const q = r[(i + r.length - 1) % r.length]; return Math.hypot(p[0] - q[0], p[1] - q[1]) > 1e-3 })
const S = d => setOf(parsePath(d, 0.1).map(s => dedupe(s.pts)).filter(r => r.length > 2))
const disc = (x, y, r) => setOf([circle(x, y, r, 0.1)])
const oval = (x, y, rx, ry) => setOf([Array.from({ length: 96 }, (_, i) => { const a = i / 96 * Math.PI * 2; return [x + rx * Math.cos(a), y + ry * Math.sin(a)] })])
const box = (x0, y0, x1, y1, r) => S(`M${x0 + r} ${y0}H${x1 - r}A${r} ${r} 0 0 1 ${x1} ${y0 + r}V${y1 - r}A${r} ${r} 0 0 1 ${x1 - r} ${y1}H${x0 + r}A${r} ${r} 0 0 1 ${x0} ${y1 - r}V${y0 + r}A${r} ${r} 0 0 1 ${x0 + r} ${y0}Z`)
const bar = (pts, w) => roundStrokeSet(pts, w)
const curve = (d, w) => roundStrokeSet(dedupe(parsePath(d, 0.15)[0].pts), w)
const U = (...s) => unionSets(s.filter(x => x && x.length))
const minus = (a, b, gap = 0) => differenceSets(a, gap ? dilate(b, gap) : b)
// one plate: region sets as fills, lit by gloss (ring vertices nudged off the field's grid rows)
const nudge = set => set.map(r => r.map(p => [p[0] + 0.0031, p[1] + 0.0037]))
function lit(name, cls, fills, { cuts = [] } = {}) {
  const F = fills.filter(s => s && s.length).map(nudge).map(set => ({ d: '', subs: set.map(r => ({ pts: r, closed: true })), set }))
  const C = cuts.map(c => typeof c === 'string' ? { d: c, subs: parsePath(c, 0.1) } : { d: '', subs: nudge(c).map(r => ({ pts: r, closed: true })) })
  const sk = { name, paths: [], fills: F, cutouts: C, lines: [], fillSet: U(...F.map(f => f.set)) }
  return gloss.render(sk).map(([t, a]) => [t, { ...a, class: cls }])
}

const P = (cx, cy, r, a) => [cx + r * Math.cos(a * Math.PI / 180), cy + r * Math.sin(a * Math.PI / 180)]
export default function render(icon) {
  const name = (icon && icon.name) || 'shrimp'
  const CX = 11.5, CY = 12.25, RM = 5.5, A0 = -70, A1 = -290, n = 60
  const out = [], inn = []
  for (let i = 0; i <= n; i++) {
    const t = i / n, a = A0 + (A1 - A0) * t, w = 4.6 - 2.4 * t
    out.push(P(CX, CY, RM + w / 2, a)); inn.push(P(CX, CY, RM - w / 2, a))
  }
  let body = U(setOf([[...out, ...inn.reverse()]]), disc(...P(CX, CY, RM, A0 + 4), 2.75))
  // segment grooves across the back
  for (const a of [-140, -175, -210, -245]) body = minus(body, bar([P(CX, CY, RM - 0.25, a), P(CX, CY, RM + 4, a)], 1.15))
  body = minus(body, disc(...P(CX, CY, RM + 0.3, A0 + 5), 0.9))   // eye
  // fanned tail past the curled end: two broad lobes with a notch between them
  const tail = minus(S('M13 17.25 C14.25 15.25 16 14 18 13.75 C17.75 15.25 17 16.25 16 16.9 C17.25 17 18.5 17.75 19.25 19.25 C16.75 19.75 14.5 19.25 13 17.25 Z'), body, 0)
  const ant = U(curve('M14.75 5.5 C16.5 3.5 19 2.75 21.25 3.25', 1.2), curve('M15.75 7.25 C17.75 6.75 19.75 7.5 21.25 9', 1.2))
  return lit(name, 'wm-k', [U(body, tail, ant)])
}
