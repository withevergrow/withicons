// forge/hand/gloss/tractor.mjs — a glossy tractor facing right: a tall cab with a window knockout, a long hood with a
// chimney, a big rear wheel and a small front wheel, each with a hub and parted from the body by a clear gap.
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

export default function render(icon) {
  const name = (icon && icon.name) || 'tractor'
  const rear = minus(disc(7, 16, 4.75), disc(7, 16, 1.6))
  const front = minus(disc(18, 18, 2.75), disc(18, 18, 0.9))
  const cab = minus(box(3.5, 3, 11.5, 12.5, 1.5), box(5.5, 5, 9.5, 9.5, 0.75))
  const hood = box(10, 10, 20.5, 13.75, 1.5)
  const chimney = bar([[17.25, 5.75], [17.25, 10.5]], 1.7)
  const body = minus(U(cab, hood, chimney), U(disc(7, 16, 4.75), disc(18, 18, 2.75)), 0.9)
  return lit(name, 'wm-k', [U(body, rear, front)])
}
