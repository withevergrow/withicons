// forge/hand/gloss/person-cycling.mjs — a glossy cyclist: two open tyre rings (each with a free hub dot) standing well apart,
// a slim frame between them, and a rider leaning forward with the head clear above, the back down to the saddle, one arm
// reaching the handlebar and one leg down to the pedal. The generated drawing fused wheels and rider into one blob.
import { parsePath } from '../../kernel/geom.mjs'
import { setOf, unionSets, roundStrokeSet } from '../../kernel/bool.mjs'
import gloss from '../../styles/gloss.mjs'

// ---- a skeleton for the gloss renderer (same vinyl modelling and light as the generated icons) ----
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
const f2 = v => String(Math.round(v * 100) / 100)
const poly = pts => 'M' + pts.map(p => f2(p[0]) + ' ' + f2(p[1])).join('L') + 'Z'
const circ = (cx, cy, r) => `M${f2(cx + r)} ${f2(cy)}A${r} ${r} 0 1 1 ${f2(cx - r)} ${f2(cy)}A${r} ${r} 0 1 1 ${f2(cx + r)} ${f2(cy)}Z`
const rr = (x, y, w, h, r) => `M${x + r} ${y}H${x + w - r}A${r} ${r} 0 0 1 ${x + w} ${y + r}V${y + h - r}A${r} ${r} 0 0 1 ${x + w - r} ${y + h}H${x + r}A${r} ${r} 0 0 1 ${x} ${y + h - r}V${y + r}A${r} ${r} 0 0 1 ${x + r} ${y}Z`
// a round-ended bar a -> b of width w, as a closed outline
const bar = (a, b, w) => {
  const h = w / 2, l = Math.hypot(b[0] - a[0], b[1] - a[1]), nx = -(b[1] - a[1]) / l * h, ny = (b[0] - a[0]) / l * h
  return `M${f2(a[0] + nx)} ${f2(a[1] + ny)}L${f2(b[0] + nx)} ${f2(b[1] + ny)}A${h} ${h} 0 0 0 ${f2(b[0] - nx)} ${f2(b[1] - ny)}L${f2(a[0] - nx)} ${f2(a[1] - ny)}A${h} ${h} 0 0 0 ${f2(a[0] + nx)} ${f2(a[1] + ny)}Z`
}
// round-capped polylines of width w, as one ready region set
const strokes = (list, w) => ({ set: unionSets(list.map(pts => roundStrokeSet(pts, w))) })
const draw = (name, cls, paths, fills, cuts) => gloss.render(prep(name, paths, fills, cuts)).map(([t, a]) => [t, { ...a, class: cls || a.class || 'wm-k' }])
// ------------------------------------------------------------------------------------------------------------

const WR = [5, 17.75], WF = [19, 17.75], RO = 3.75, RI = 2.25, HUB = 0.6, RM = (RO + RI) / 2
const BB = [12, 17.75], HEAD = [16, 12.75]
const tyre = c => circ(c[0], c[1], RO) + circ(c[0], c[1], RI)
// frame members stop mid-tyre so each wheel keeps its round opening
const toward = (a, b, d) => { const dx = b[0] - a[0], dy = b[1] - a[1], l = Math.hypot(dx, dy); return [a[0] + dx / l * d, a[1] + dy / l * d] }
const FRAME = [[toward(WR, BB, RM), BB, HEAD, toward(WF, HEAD, RM)], [HEAD, [16.75, 11]]]
// rider: back from the saddle up to the shoulder, arm down to the bar, leg hip -> knee -> pedal
const RIDER = [[[9.5, 11.5], [12.75, 7.75]], [[12.75, 7.75], [16.75, 10.75]], [[9.5, 11.5], [13.5, 12.75], [12, 17.5]]]

export default function render(icon) {
  const name = (icon && icon.name) || 'person-cycling'
  return [
    ...draw(name, 'wm-k', [], [tyre(WR), tyre(WF), circ(WR[0], WR[1], HUB), circ(WF[0], WF[1], HUB)], []),
    ...draw(name, 'wm-k', [], [strokes(FRAME, 1.75)], []),
    ...draw(name, 'wm-k', [], [strokes(RIDER, 2.25), circ(15.5, 4.5, 2.25)], []),
  ]
}
