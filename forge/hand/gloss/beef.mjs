// forge/hand/gloss/beef.mjs — a glossy T-bone steak: the classic steak silhouette (broad loin, tapering tail), a tilted T-bone carved through it and a long fat rim groove following its outer edge, so it reads as a cut of beef instead of a holed bean.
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

const STEAK = 'M2.75 10 C2.75 5.75 6.25 3.25 11 3.25 C16.75 3.25 21.25 6 21.25 10.5 C21.25 14.25 18.75 16.25 16 17.5 C13.5 18.75 12.5 20.75 9.25 20.75 C5.25 20.75 2.75 17.5 2.75 13.5 Z'
// the T-bone: a slightly tilted crossbar under the loin's top edge, its stem running down between the two muscles
const BONE = [bar([6, 7.5], [14, 6.25], 2), bar([10.25, 7], [11.25, 15.5], 2)]
// the fat rim: a groove 1.75u inside the outline round the loin's right side and down into the tail
const FAT = 'M17.5 5.75 C19 7 19.5 8.75 19.5 10.5 C19.5 13.25 17.5 14.75 15.25 15.75 C13.75 16.5 12.75 17.5 11.75 18.25'
export default function render(icon) {
  return draw((icon && icon.name) || 'beef', 'wm-k', [], [STEAK], [...BONE, FAT])
}
