// forge/hand/gloss/whale.mjs — a round glossy whale facing left with a raised two-lobed tail fluke, an eye, a smile
// groove along the belly and a separate forked spout. The generated drawing melted body, tail and spout into one lump.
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
  const name = (icon && icon.name) || 'whale'
  const body = U(oval(10, 15, 7.5, 4.75), curve('M14 15.5 C16.5 15 18.5 13 19.25 9.5', 2.6),
    S('M19.25 9.75 C17.75 9.5 16.25 8 16 5.75 C17.5 5.5 18.75 6.5 19.25 7.75 C19.75 6.5 21 5.5 22.5 5.75 C22.25 8 20.75 9.5 19.25 9.75 Z'))
  const cut = U(disc(6, 13.75, 0.85), curve('M3.75 16.25 C6.5 18.25 11 18.5 14.75 16.75', 0.8))
  const spout = U(bar([[7.75, 8.75], [7.75, 6.25]], 1.4), curve('M7.75 6.25 C7.25 4.75 5.75 4 4.5 4.5', 1.3), curve('M7.75 6.25 C8.25 4.75 9.75 4 11 4.5', 1.3))
  return [...lit(name, 'wm-k', [minus(body, cut)]), ...lit(name, 'wm-s', [spout])]
}
