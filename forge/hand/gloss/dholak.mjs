// forge/hand/gloss/dholak.mjs — a dholak: a barrel drum on its side between two oval drum heads (wm-a) set off by a clear gap, laced across its body by two slim V cords (four strokes) with a clear gap between them.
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

const BODY = 'M7.25 6 H16.75 C17.75 7.75 18.25 9.75 18.25 12 C18.25 14.25 17.75 16.25 16.75 18 H7.25 C6.25 16.25 5.75 14.25 5.75 12 C5.75 9.75 6.25 7.75 7.25 6 Z'
// the lacing: two V cords with a clear gap between them, so the lacing reads as rope, not a letter
const LACES = [bar([8, 7.75], [9.75, 16.25], 0.9), bar([9.75, 16.25], [11.25, 7.75], 0.9), bar([12.75, 7.75], [14.25, 16.25], 0.9), bar([14.25, 16.25], [16, 7.75], 0.9)]
const HEADS = [ell(3.5, 12, 1.75, 6.25) + ell(3.5, 12, 0.7, 4.5), ell(20.5, 12, 1.75, 6.25) + ell(20.5, 12, 0.7, 4.5)]
export default function render(icon) {
  const name = (icon && icon.name) || 'dholak'
  return [...draw(name, 'wm-k', [], [BODY], LACES), ...draw(name, 'wm-a', [], HEADS, [])]
}
