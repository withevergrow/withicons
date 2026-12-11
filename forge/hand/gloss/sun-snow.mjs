// forge/hand/gloss/sun-snow.mjs — a glossy sun lens with short round rays (upper left) and a separate six-arm snowflake
// with forked tips (lower right). The generated drawing inflated the snowflake into a cog and webbed the rays.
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

const ray = (cx, cy, a, r0, r1, w) => { const c = Math.cos(a * Math.PI / 180), s = Math.sin(a * Math.PI / 180); return bar([[cx + c * r0, cy + s * r0], [cx + c * r1, cy + s * r1]], w) }
export default function render(icon) {
  const name = (icon && icon.name) || 'sun-snow'
  const SX = 7, SY = 7
  const sun = U(disc(SX, SY, 2.75), ...[180, 225, 270, 315, 0, 90, 135].map(a => ray(SX, SY, a, 4.75, 5.9, 1.5)))
  const FX = 15.75, FY = 15.75, arms = [], tips = []
  for (let i = 0; i < 6; i++) {
    const a = 90 + i * 60
    arms.push(ray(FX, FY, a, 0, 6, 1.5))
    const c = Math.cos(a * Math.PI / 180), s = Math.sin(a * Math.PI / 180), bx = FX + c * 4.4, by = FY + s * 4.4
    for (const d of [-45, 45]) { const b = (a + d) * Math.PI / 180; tips.push(bar([[bx, by], [bx + Math.cos(b) * 1.5, by + Math.sin(b) * 1.5]], 1.2)) }
  }
  const flake = U(disc(FX, FY, 1.5), ...arms, ...tips)
  return [...lit(name, 'wm-k', [sun]), ...lit(name, 'wm-a', [flake])]
}
