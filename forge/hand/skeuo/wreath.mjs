// skeuo / wreath: a glossy green leafy ring with clusters of red berries and a red ribbon bow tied at the bottom.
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
const LEAF = R('c1', '#2E8B3A'), LEAF_E = R('edge', '#0F3D17'), LEAF2 = R('c3', '#5DAE3E')
const RED = R('c2', '#D7263D'), RED_E = R('edge', '#6E0F18')
const CX = 12, CY = 11.2
const pt = (r, a) => `${f(CX + r * Math.cos(a))} ${f(CY + r * Math.sin(a))}`
function scallop(r, n, br, inward) {
  const A = i => -Math.PI / 2 + (i + 0.5) / n * 2 * Math.PI
  let d = `M${pt(r, A(0))}`
  if (!inward) for (let i = 1; i <= n; i++) d += `A${br} ${br} 0 0 1 ${pt(r, A(i % n))}`
  else for (let i = n - 1; i >= 0; i--) d += `A${br} ${br} 0 0 1 ${pt(r, A(i))}`
  return d + 'Z'
}
const RING = scallop(8.2, 12, 2.4, false) + scallop(4.3, 9, 1.7, true)
// small leaves laid along the ring
let LEAVES = ''
for (let i = 0; i < 12; i++) {
  const a = -Math.PI / 2 + i / 12 * 2 * Math.PI, t = a + Math.PI / 2 + (i % 2 ? 0.5 : -0.5), r = 6.3 + (i % 2 ? 0.6 : -0.5)
  const x = CX + r * Math.cos(a), y = CY + r * Math.sin(a), dx = Math.cos(t) * 1.5, dy = Math.sin(t) * 1.5, nx = -dy * 0.42, ny = dx * 0.42
  LEAVES += `M${f(x - dx)} ${f(y - dy)}Q${f(x + nx)} ${f(y + ny)} ${f(x + dx)} ${f(y + dy)}Q${f(x - nx)} ${f(y - ny)} ${f(x - dx)} ${f(y - dy)}Z`
}
const BERRIES = [[-2.3, 0], [-0.75, 0], [0.75, 0]].flatMap(([a]) => {
  const x = CX + 6.6 * Math.cos(a), y = CY + 6.6 * Math.sin(a)
  return [[x - 0.8, y - 0.2], [x + 0.75, y - 0.45], [x, y + 0.75]]
})
const BOW = 'M12 18.6C10.6 17.2 7.6 16.4 7.4 18.4C7.2 20.4 10.4 20.4 12 19.4C13.6 20.4 16.8 20.4 16.6 18.4C16.4 16.4 13.4 17.2 12 18.6Z'
const TAILS = 'M11.3 19.4L9.4 22.4L10.8 22.1L11.7 22.9L12.2 19.6ZM12.7 19.4L14.6 22.4L13.2 22.1L12.3 22.9L11.8 19.6Z'
export default function render() {
  return [
    drop(RING, 0.45, 0.75, '0.2'),
    ['path', { d: RING, fill: LEAF, 'fill-rule': 'evenodd', class: 'wm-k' }],
    ['path', { d: LEAVES, fill: LEAF2, stroke: LEAF_E, 'stroke-width': '0.3', 'stroke-opacity': '0.5', class: 'wm-k' }],
    ['path', { d: setD(differenceSets(toSet(RING), translateSet(toSet(RING), -0.6, -0.8)), 0.05), fill: SH, 'fill-opacity': '0.26', 'fill-rule': 'evenodd', class: 'wm-k' }],
    ['path', { d: setD(differenceSets(erode(toSet(RING), 0.3), translateSet(toSet(RING), 0.6, 0.8)), 0.05), fill: SHINE, 'fill-opacity': '0.4', 'fill-rule': 'evenodd', class: 'wm-k' }],
    ['path', { d: RING, fill: 'none', stroke: LEAF_E, 'stroke-width': '0.55', 'stroke-linejoin': 'round', class: 'wm-k' }],
    ...BERRIES.flatMap(([x, y]) => [
      ['circle', { cx: f(x), cy: f(y), r: '0.95', fill: RED, stroke: RED_E, 'stroke-width': '0.35', class: 'wm-deco' }],
      ['circle', { cx: f(x - 0.3), cy: f(y - 0.3), r: '0.3', fill: SHINE, 'fill-opacity': '0.9', class: 'wm-deco' }],
    ]),
    ...piece(TAILS, RED, RED_E, 'wm-a', { k: 0.5, w: '0.45' }),
    ...piece(BOW, RED, RED_E, 'wm-a', { k: 0.6, w: '0.5' }),
    ...piece('M10.9 18.6A1.1 1.1 0 1 1 13.1 18.6A1.1 1.1 0 1 1 10.9 18.6Z', RED, RED_E, 'wm-a', { k: 0.4, w: '0.45' }),
  ]
}
