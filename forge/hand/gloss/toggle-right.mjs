// forge/hand/gloss/toggle-right.mjs — a glossy switch in the ON state: a solid pill track with a lit dot at its left end and
// a big knob (wm-a) at the right that stands proud of the track, parted from it by a white moat. The generated knob sat
// inside an oval track like a pupil in an eye.
import { parsePath } from '../../kernel/geom.mjs'
import { setOf, unionSets } from '../../kernel/bool.mjs'
import gloss from '../../styles/gloss.mjs'

// ---- the gloss kit: a skeleton (tubes, fills, cutouts) inflated and lit by the style's own renderer ----
// fills may be path data or ready region sets ({ set })
function prep(name, paths, fills = [], cutouts = []) {
  const P = paths.map((p, i) => ({ id: `p${i}`, d: p.d, plate: p.plate || 'K', subs: parsePath(p.d) }))
  const F = fills.map(f => {
    if (typeof f !== 'string') return { d: '', subs: f.set.map(r => ({ pts: r, closed: true })), set: f.set }
    const subs = parsePath(f); return { d: f, subs, set: setOf(subs.map(s => s.pts)) }
  })
  const C = cutouts.map(d => ({ d, subs: parsePath(d) }))
  return {
    name, paths: P, fills: F, cutouts: C,
    lines: P.flatMap(p => p.subs.map(s => ({ pts: s.pts, closed: s.closed, plate: p.plate, pathId: p.id }))),
    fillSet: F.length ? unionSets(F.map(f => f.set)) : [],
  }
}
// one part: tubes (2.7u, the style's weight), fills and cutouts -> lit nodes tagged with the part's motion class
const draw = (name, cls, { paths = [], fills = [], cuts = [] }) =>
  gloss.render(prep(name, paths.map(d => ({ d, plate: 'K' })), fills, cuts)).map(([t, a]) => [t, { ...a, class: cls }])
const f2 = v => Math.round(v * 100) / 100
const rr = (x0, y0, x1, y1, r) => `M${f2(x0 + r)} ${y0}H${f2(x1 - r)}A${r} ${r} 0 0 1 ${x1} ${f2(y0 + r)}V${f2(y1 - r)}A${r} ${r} 0 0 1 ${f2(x1 - r)} ${y1}H${f2(x0 + r)}A${r} ${r} 0 0 1 ${x0} ${f2(y1 - r)}V${f2(y0 + r)}A${r} ${r} 0 0 1 ${f2(x0 + r)} ${y0}Z`
const circ = (cx, cy, r) => `M${f2(cx + r)} ${cy}A${r} ${r} 0 1 1 ${f2(cx - r)} ${cy}A${r} ${r} 0 1 1 ${f2(cx + r)} ${cy}Z`

// a tapered shine bean along an arc (centre c, radius r, angles a0..a1 in degrees, half-width up to w), as on bike
function arcBean(c, r, a0, a1, w, w0 = 0.1) {
  const k = 20, out = [], back = []
  for (let i = 0; i <= k; i++) {
    const u = i / k, a = (a0 + (a1 - a0) * u) * Math.PI / 180, ww = w0 + (w - w0) * Math.pow(Math.sin(Math.PI * u), 0.5)
    out.push([c[0] + Math.cos(a) * (r + ww), c[1] + Math.sin(a) * (r + ww)])
    back.push([c[0] + Math.cos(a) * (r - ww), c[1] + Math.sin(a) * (r - ww)])
  }
  return 'M' + [...out, ...back.reverse()].map(p => `${f2(p[0])} ${f2(p[1])}`).join('L') + 'Z'
}
export default function render(icon) {
  const n = (icon && icon.name) || 'toggle-right'
  const K = [16.25, 12], R = 5.25
  // the knob keeps one small bean and glint (the generated bean ran round the whole knob and turned it into a lens)
  const knob = circ(K[0], K[1], R) + arcBean(K, R - 1.4, 200, 245, 0.45) + circ(17.25, 8.3, 0.4)
  return [
    ...draw(n, 'wm-k', { fills: [rr(1.25, 7, 20.5, 17, 5)], cuts: [circ(16.25, 12, 6.4), circ(6.25, 12, 1.6)] }),
    ['path', { d: knob, 'fill-rule': 'evenodd', class: 'wm-a' }],
  ]
}
