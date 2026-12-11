// forge/hand/gloss/avatar-dino.mjs — a side-on dino head and neck: a rounded snout facing right, three dorsal plates down the back of the neck, a carved eye, nostril and smile.
import { parsePath } from '../../kernel/geom.mjs'
import { setOf, unionSets } from '../../kernel/bool.mjs'
import gloss from '../../styles/gloss.mjs'

// ---- a skeleton for the gloss renderer (same vinyl modelling and light as the generated icons) ----
function prep(name, paths, fills = [], cutouts = []) {
  const P = paths.map((p, i) => ({ id: `p${i}`, d: p.d, plate: p.plate || 'K', subs: parsePath(p.d) }))
  const F = fills.map(d => { const subs = parsePath(d); return { d, subs, set: setOf(subs.map(s => s.pts)) } })
  const C = cutouts.map(d => ({ d, subs: parsePath(d) }))
  return {
    name, paths: P, fills: F, cutouts: C,
    lines: P.flatMap(p => p.subs.map(s => ({ pts: s.pts, closed: s.closed, plate: p.plate, pathId: p.id }))),
    fillSet: F.length ? unionSets(F.map(f => f.set)) : [],
  }
}
const f2 = v => String(Math.round(v * 100) / 100)
const poly = pts => 'M' + pts.map(p => f2(p[0]) + ' ' + f2(p[1])).join('L') + 'Z'
const rr = (x, y, w, h, r) => `M${x + r} ${y}H${x + w - r}A${r} ${r} 0 0 1 ${x + w} ${y + r}V${y + h - r}A${r} ${r} 0 0 1 ${x + w - r} ${y + h}H${x + r}A${r} ${r} 0 0 1 ${x} ${y + h - r}V${y + r}A${r} ${r} 0 0 1 ${x + r} ${y}Z`
const circ = (cx, cy, r) => `M${cx + r} ${cy}A${r} ${r} 0 1 1 ${cx - r} ${cy}A${r} ${r} 0 1 1 ${cx + r} ${cy}Z`
const ell = (cx, cy, rx, ry) => `M${cx + rx} ${cy}A${rx} ${ry} 0 1 1 ${cx - rx} ${cy}A${rx} ${ry} 0 1 1 ${cx + rx} ${cy}Z`
// a round-ended bar a -> b of width w, as a closed outline
const bar = (a, b, w) => {
  const h = w / 2, l = Math.hypot(b[0] - a[0], b[1] - a[1]), nx = -(b[1] - a[1]) / l * h, ny = (b[0] - a[0]) / l * h
  return `M${f2(a[0] + nx)} ${f2(a[1] + ny)}L${f2(b[0] + nx)} ${f2(b[1] + ny)}A${h} ${h} 0 0 0 ${f2(b[0] - nx)} ${f2(b[1] - ny)}L${f2(a[0] - nx)} ${f2(a[1] - ny)}A${h} ${h} 0 0 0 ${f2(a[0] + nx)} ${f2(a[1] + ny)}Z`
}
const draw = (name, cls, paths, fills, cuts) => gloss.render(prep(name, paths, fills, cuts)).map(([t, a]) => [t, { ...a, class: cls || a.class || 'wm-k' }])

const HEAD = 'M5 21.5 C5 17 5.5 13 6.75 9.75 C7.75 6.5 10.25 4.5 13.75 4.5 C18 4.5 21.25 6.75 21.25 10.25 C21.25 12.75 19.75 14.25 17.25 14.25 H15 C13.5 14.25 12.75 15.25 12.75 16.75 V21.5 Z'
// dorsal plates: three stegosaur plates, broad at the root in the back of the neck, sides bowed out to a soft point
const plate = (b1, b2, t, k = 0.9) => {
  const side = (a, c, o) => { const mx = (a[0] + c[0]) / 2, my = (a[1] + c[1]) / 2, l = Math.hypot(c[0] - a[0], c[1] - a[1]); return [f2(mx + (c[1] - a[1]) / l * k * o), f2(my - (c[0] - a[0]) / l * k * o)] }
  const q1 = side(b1, t, -1), q2 = side(t, b2, -1)
  return `M${b1[0]} ${b1[1]}Q${q1[0]} ${q1[1]} ${t[0]} ${t[1]}Q${q2[0]} ${q2[1]} ${b2[0]} ${b2[1]}Z`
}
const PLATES = [plate([10.25, 5.5], [7.25, 9], [5.25, 4.25]), plate([7, 9.5], [6, 13.25], [2.5, 10.25]), plate([6, 13.75], [5.5, 17.75], [2, 15.75])]
const CUTS = [circ(15.25, 8.5, 1.1), circ(19.75, 9, 0.55), 'M15.5 11.75 Q17.75 12.5 19.75 11.75']
export default function render(icon) {
  return draw((icon && icon.name) || 'avatar-dino', 'wm-k', [], [HEAD, ...PLATES], CUTS)
}
