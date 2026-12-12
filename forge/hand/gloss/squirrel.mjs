// forge/hand/gloss/squirrel.mjs — a glossy squirrel sitting up, facing right: a big curled bushy tail parted from the
// body by a clear gap, a pointed ear, an eye, and a paw and haunch carved as grooves. The generated drawing was a flat lump.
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
  const name = (icon && icon.name) || 'squirrel'
  const head = U(oval(16.75, 9.5, 3, 2.75), oval(19, 10.5, 1.75, 1.4), S('M14.75 8 C14.5 6.25 15 4.75 15.75 4.5 C16.5 4.5 17.25 5.5 17.5 6.75 Z'))
  const torso = S('M11.75 20.75 C11 17.5 11.75 14 14.25 12.25 L17 12 C19 13.25 19.75 15.25 19.5 17.5 C19.25 19.5 18.25 20.75 16.75 20.75 Z')
  let body = U(head, torso, bar([[11.75, 20.5], [19.75, 20.5]], 1.5))
  body = minus(body, U(disc(17.25, 8.75, 0.7), curve('M15 14.25 C16 15.75 17.5 16 18.75 15', 1.3), curve('M13.25 20.75 C13 18 14.5 16.75 16.75 17.5', 1.3)))
  const tail = S('M10.5 20.75 C4 20.5 1.75 15 3.5 10.5 C4.5 8 5 6 4 3.75 C6.5 2.75 9.5 3.25 11 5.5 C9.25 5.25 8 6.5 8.25 8.5 C8.5 11 10.75 13.5 10.75 17 L10.5 20.75 Z')
  return lit(name, 'wm-k', [U(body, minus(tail, body, 1.2))])
}
