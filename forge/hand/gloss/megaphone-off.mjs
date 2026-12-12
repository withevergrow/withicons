// forge/hand/gloss/megaphone-off.mjs — the gloss megaphone (rounded box, wide flared horn, grip hanging below) kept whole
// as one mass, struck through by one slash (wm-s) with a narrow carved moat; the generated drawing gapped the
// skeleton's strokes around the slash, so the body broke into lumps.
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

const BODY = 'M3.5 10.75 A1.75 1.75 0 0 1 5.25 9 H8 L17.25 4.4 Q19.5 3.3 19.5 5.75 V18.25 Q19.5 20.7 17.25 19.6 L8 15 H5.25 A1.75 1.75 0 0 1 3.5 13.25 Z'
const GRIP = 'M5.75 17.25 H9.25 V20.25 A1.5 1.5 0 0 1 7.75 21.75 H7.25 A1.5 1.5 0 0 1 5.75 20.25 Z'
// the slash (the style's 2.7u tube) and its moat: 0.7u of white on each side
const SLASH = [{ d: 'M3 3 L21 21', plate: 'S' }]
const MOAT = bar([2, 2], [22, 22], 4.1)
export default function render(icon) {
  const name = (icon && icon.name) || 'megaphone-off'
  return [...draw(name, 'wm-k', [{ d: BODY }], [BODY, GRIP], ['M8 10 V12.5', MOAT]), ...draw(name, 'wm-s', SLASH, [], [])]
}
