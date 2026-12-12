// forge/hand/gloss/git-cherry-pick.mjs — a glossy git graph: a branch line with a commit node and an open landing ring,
// and a detached commit dot above with a crisp arrow dropping into the ring. The generated drawing fused node, arrow
// and bar into one blob; here every part keeps a clear parting gap.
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
  const name = (icon && icon.name) || 'git-cherry-pick'
  const ring = minus(disc(16.5, 18, 3.25), disc(16.5, 18, 1.4))
  const line = minus(bar([[2.75, 18], [21.25, 18]], 2.2), disc(16.5, 18, 1.4))
  const main = U(line, disc(6.5, 18, 3), ring)
  const dot = disc(16.5, 4.75, 2.75)
  const arrow = U(bar([[16.5, 9.25], [16.5, 11]], 1.8), S('M13.75 10.75 H19.25 L16.5 13.6 Z'))
  return [...lit(name, 'wm-k', [main]), ...lit(name, 'wm-a', [dot]), ...lit(name, 'wm-s', [arrow])]
}
