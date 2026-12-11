// skeuo / bamboo: three glossy green bamboo canes of different heights with raised node rings and two slim leaves.
import { parsePath, setD } from '../../kernel/geom.mjs'
import { setOf, differenceSets, translateSet, erode } from '../../kernel/bool.mjs'
const SH = 'var(--with-skeuo-shadow, #15110D)'
const SHINE = 'var(--with-skeuo-shine, #FFFFFF)'
const R = (role, hex) => `var(--with-skeuo-${role}, ${hex})`
const f = n => +(+n).toFixed(2)
const toSet = d => setOf(parsePath(d).map(s => s.pts))
// one lacquered piece in the style's top-left light: body, a bottom-right shade, a top-left glaze, a crisp edge
function piece(d, fill, edge, cls = 'wm-k', o = {}) {
  const S = toSet(d), k = o.k ?? 1
  const sh = setD(differenceSets(S, translateSet(S, -0.55 * k, -0.75 * k)), 0.05)
  const hi = setD(differenceSets(erode(S, 0.32 * k), translateSet(S, 0.6 * k, 0.8 * k)), 0.05)
  const out = [['path', { d, fill, class: cls }]]
  if (sh) out.push(['path', { d: sh, fill: SH, 'fill-opacity': o.sh ?? '0.26', 'fill-rule': 'evenodd', class: cls }])
  if (hi) out.push(['path', { d: hi, fill: SHINE, 'fill-opacity': o.hi ?? '0.45', 'fill-rule': 'evenodd', class: cls }])
  out.push(['path', { d, fill: 'none', stroke: edge, 'stroke-width': o.w ?? '0.55', 'stroke-linejoin': 'round', class: cls }])
  return out
}
const drop = (d, dx = 0.45, dy = 0.75, op = '0.2') => ['path', { d: setD(translateSet(toSet(d), dx, dy), 0.05), fill: SH, 'fill-opacity': op, 'fill-rule': 'evenodd', class: 'wm-shadow' }]
const glint = (d, w = '0.7', op = '0.85', cls = 'wm-shine') => ['path', { d, fill: 'none', stroke: SHINE, 'stroke-width': w, 'stroke-opacity': op, 'stroke-linecap': 'round', class: cls }]
const CANE = R('c1', '#6DB33F'), CANE_E = R('edge', '#245A12'), NODE = R('c2', '#3F7F25'), LEAF = R('c3', '#4E9F3D')
const rr = (x0, y0, x1, y1, r) => `M${f(x0 + r)} ${y0}H${f(x1 - r)}A${r} ${r} 0 0 1 ${x1} ${f(y0 + r)}V${f(y1 - r)}A${r} ${r} 0 0 1 ${f(x1 - r)} ${y1}H${f(x0 + r)}A${r} ${r} 0 0 1 ${x0} ${f(y1 - r)}V${f(y0 + r)}A${r} ${r} 0 0 1 ${f(x0 + r)} ${y0}Z`
const CANES = [[4.6, 2.6, 7.8, [8.2, 14.2]], [10.4, 6.4, 13.6, [11.6, 16.8]], [16.2, 10.6, 19.4, [15.8]]]
// slim leaf from base to tip, half-width w
function leaf(x0, y0, x1, y1, w) {
  const mx = (x0 + x1) / 2, my = (y0 + y1) / 2, L = Math.hypot(x1 - x0, y1 - y0), nx = -(y1 - y0) / L * 2 * w, ny = (x1 - x0) / L * 2 * w
  return { d: `M${x0} ${y0}Q${f(mx + nx)} ${f(my + ny)} ${x1} ${y1}Q${f(mx - nx)} ${f(my - ny)} ${x0} ${y0}Z`, vein: `M${x0} ${y0}L${f(x0 + (x1 - x0) * 0.8)} ${f(y0 + (y1 - y0) * 0.8)}` }
}
const LEAVES = [leaf(13.4, 11.2, 21.4, 6.4, 1.05), leaf(7.4, 13.6, 13.2, 9.2, 0.8)]
export default function render() {
  const out = [drop(CANES.map(([x0, y0, x1]) => rr(x0, y0, x1, 21.6, 0.9)).join(''))]
  for (const [x0, y0, x1, nodes] of CANES) {
    out.push(...piece(rr(x0, y0, x1, 21.6, 0.9), CANE, CANE_E))
    for (const y of nodes) {
      out.push(['path', { d: rr(f(x0 - 0.3), f(y - 0.45), f(x1 + 0.3), f(y + 0.45), 0.45), fill: NODE, stroke: CANE_E, 'stroke-width': '0.45', class: 'wm-k' }])
      out.push(['path', { d: `M${f(x0 + 0.3)} ${f(y - 0.2)}H${f(x1 - 0.5)}`, fill: 'none', stroke: SHINE, 'stroke-width': '0.35', 'stroke-opacity': '0.6', 'stroke-linecap': 'round', class: 'wm-k' }])
    }
    out.push(glint(`M${f(x0 + 0.85)} ${f(y0 + 1.2)}V${f(Math.min(y0 + 4.4, nodes[0] - 1))}`, '0.6', '0.75'))
  }
  for (const L of LEAVES) {
    out.push(...piece(L.d, LEAF, CANE_E, 'wm-k', { k: 0.6, w: '0.45' }))
    out.push(['path', { d: L.vein, fill: 'none', stroke: CANE_E, 'stroke-width': '0.35', 'stroke-opacity': '0.5', 'stroke-linecap': 'round', class: 'wm-k' }])
  }
  return out
}
