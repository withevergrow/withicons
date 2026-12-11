// skeuo / holi-splash: a glossy magenta gulal splat with pointed splash arms, yellow and blue splats over it and flung droplets.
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
const MAG = R('c1', '#E93B8A'), MAG_E = R('edge', '#7A0F44')
const YEL = R('c2', '#F7C531'), YEL_E = R('edge', '#8A6206')
const BLU = R('c3', '#2F8FE4'), BLU_E = R('edge', '#0F3A7A')
// smooth closed blob through [angleDeg, radius] points (Catmull-Rom)
function blob(cx, cy, pts) {
  const P = pts.map(([a, r]) => [cx + r * Math.cos(a * Math.PI / 180), cy + r * Math.sin(a * Math.PI / 180)]), n = P.length
  let d = `M${f(P[0][0])} ${f(P[0][1])}`
  for (let i = 0; i < n; i++) {
    const p0 = P[(i - 1 + n) % n], p1 = P[i], p2 = P[(i + 1) % n], p3 = P[(i + 2) % n]
    d += `C${f(p1[0] + (p2[0] - p0[0]) / 6)} ${f(p1[1] + (p2[1] - p0[1]) / 6)} ${f(p2[0] - (p3[0] - p1[0]) / 6)} ${f(p2[1] - (p3[1] - p1[1]) / 6)} ${f(p2[0])} ${f(p2[1])}`
  }
  return d + 'Z'
}
const circ = (x, y, r) => `M${f(x + r)} ${y}A${r} ${r} 0 1 1 ${f(x - r)} ${y}A${r} ${r} 0 1 1 ${f(x + r)} ${y}Z`
const MAIN = blob(11.8, 12.4, [[-90, 6.1], [-62, 5.7], [-38, 5.9], [-29, 9.0], [-20, 5.8], [4, 6.2], [30, 5.6], [52, 5.9], [61, 8.4], [70, 5.8], [98, 6.3], [126, 5.7], [143, 5.9], [151, 9.1], [159, 5.9], [182, 5.6], [208, 6.0], [217, 8.6], [226, 5.9], [252, 6.2]])
const YS = blob(14.6, 9.8, [[-90, 2.8], [-52, 2.5], [-40, 4.1], [-28, 2.5], [0, 2.8], [14, 2.4], [22, 3.6], [30, 2.4], [70, 2.7], [120, 2.4], [170, 2.8], [220, 2.5]])
const BS = blob(9.2, 15.2, [[-60, 2.5], [0, 2.8], [60, 2.4], [105, 2.5], [115, 3.6], [125, 2.4], [150, 2.6], [160, 3.9], [170, 2.5], [210, 2.7], [260, 2.5]])
const DROPS = [[21.2, 6.5, 1.0, 'm'], [17.1, 21.3, 0.85, 'm'], [2.6, 17.9, 0.9, 'm'], [3.3, 5.6, 0.8, 'b'], [13.4, 2.4, 0.7, 'y'], [21.2, 15.6, 0.7, 'y']]
const PAINT = { m: [MAG, MAG_E], y: [YEL, YEL_E], b: [BLU, BLU_E] }
export default function render() {
  const out = [drop(MAIN)]
  out.push(...piece(MAIN, MAG, MAG_E))
  out.push(...piece(YS, YEL, YEL_E, 'wm-k', { k: 0.8 }))
  out.push(...piece(BS, BLU, BLU_E, 'wm-k', { k: 0.8 }))
  DROPS.forEach(([x, y, r, c], i) => {
    const cls = i === 5 ? 'wm-s' : 'wm-a'
    out.push(['path', { d: circ(x, y, r), fill: PAINT[c][0], stroke: PAINT[c][1], 'stroke-width': '0.45', class: cls }])
    out.push(['circle', { cx: f(x - r * 0.35), cy: f(y - r * 0.35), r: f(r * 0.32), fill: SHINE, 'fill-opacity': '0.8', class: cls }])
  })
  out.push(glint('M7.8 9C8.6 7.8 9.8 7 11 6.8'))
  out.push(glint('M13 8.4C13.4 7.9 14 7.6 14.6 7.6', '0.55'))
  return out
}
