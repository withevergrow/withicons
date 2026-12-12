// skeuo / circuit-board: a glossy green PCB tile with bright raised gold traces running to three gold solder pads.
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
const BOARD = R('c1', '#1E8A4A'), BOARD_E = R('edge', '#0B3D1F'), GOLD = R('c2', '#F2C14E'), GOLD_E = R('accent', '#8A6206')
const HOLE = R('ink', '#0B2A16')
const TILE = 'M5.4 3H18.6A2.4 2.4 0 0 1 21 5.4V18.6A2.4 2.4 0 0 1 18.6 21H5.4A2.4 2.4 0 0 1 3 18.6V5.4A2.4 2.4 0 0 1 5.4 3Z'
const TRACES = 'M3.6 10.4H6L8 12.4V14.6M20.4 13H18.4L16.6 14.8V14.9M8.6 3.6V5.4L10.6 7.4H13.6M9.7 16.6H14.4'
const PADS = [[8, 16.6], [16.6, 16.6], [15.6, 7.4]]
export default function render() {
  return [
    drop(TILE, 0.45, 0.8, '0.22'),
    ...piece(TILE, BOARD, BOARD_E, 'wm-k', { k: 1.2, hi: '0.3' }),
    ['path', { d: 'M5.4 4.2H18.6A1.2 1.2 0 0 1 19.8 5.4V18.6A1.2 1.2 0 0 1 18.6 19.8H5.4A1.2 1.2 0 0 1 4.2 18.6V5.4A1.2 1.2 0 0 1 5.4 4.2Z', fill: 'none', stroke: SHINE, 'stroke-width': '0.35', 'stroke-opacity': '0.18', class: 'wm-k' }],
    ['path', { d: TRACES, fill: 'none', stroke: HOLE, 'stroke-width': '1.6', 'stroke-opacity': '0.45', 'stroke-linejoin': 'round', 'stroke-linecap': 'round', class: 'wm-a' }],
    ['path', { d: TRACES, fill: 'none', stroke: GOLD, 'stroke-width': '1.15', 'stroke-linejoin': 'round', 'stroke-linecap': 'round', class: 'wm-a' }],
    ['path', { d: TRACES, fill: 'none', stroke: SHINE, 'stroke-width': '0.3', 'stroke-opacity': '0.55', 'stroke-linejoin': 'round', 'stroke-linecap': 'round', class: 'wm-a' }],
    ...PADS.flatMap(([x, y]) => [
      ['circle', { cx: x, cy: y, r: '1.85', fill: GOLD, stroke: GOLD_E, 'stroke-width': '0.45', class: 'wm-a' }],
      ['circle', { cx: f(x - 0.45), cy: f(y - 0.5), r: '0.55', fill: SHINE, 'fill-opacity': '0.7', class: 'wm-a' }],
      ['circle', { cx: x, cy: y, r: '0.7', fill: HOLE, class: 'wm-a' }],
    ]),
    ['circle', { cx: '17.6', cy: '5.6', r: '0.55', fill: R('c3', '#7CF2A0'), class: 'wm-deco' }],
    glint('M5 7.6V5.6C5 5 5.4 4.6 6 4.6H8', '0.6', '0.55'),
  ]
}
