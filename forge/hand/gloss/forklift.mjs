// forge/hand/gloss/forklift.mjs — a glossy forklift in profile: a chassis with an open roof-guard cab, a separate mast,
// the fork carriage and blade (wm-a) standing clear of the mast, and two ringed wheels parted from the chassis by a moat.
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

const WR = [5.25, 18.5, 2.75], WF = [11, 19, 2.25]
export default function render(icon) {
  const n = (icon && icon.name) || 'forklift'
  const moat = w => circ(w[0], w[1], w[2] + 1.1)
  const wheel = w => circ(w[0], w[1], w[2]) + circ(w[0], w[1], 0.95)
  return [
    ...draw(n, 'wm-k', { paths: ['M4.25 11 V4.5 H9.75 L11.75 11'], fills: [rr(2.25, 10.25, 13.25, 16.25, 1.25)], cuts: [moat(WR), moat(WF)] }),
    ...draw(n, 'wm-k', { fills: [wheel(WR), wheel(WF), rr(14, 2.75, 16, 17.5, 1)] }),
    ...draw(n, 'wm-a', { fills: ['M17.25 8.75 A0.75 0.75 0 0 1 18 8 H18.25 A0.75 0.75 0 0 1 19 8.75 V19 H22 A0.75 0.75 0 0 1 22.75 19.75 V20 A0.75 0.75 0 0 1 22 20.75 H18 A0.75 0.75 0 0 1 17.25 20 Z'] }),
  ]
}
