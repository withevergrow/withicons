// skeuo / dhak: an upright wooden barrel drum with a cream skin head, red rims, a cream rope zigzag laced round it and a curved cane stick.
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
const WOOD = R('c1', '#C68A52'), WOOD_E = R('edge', '#5E3412'), RIM = R('c2', '#C0392B'), RIM_E = R('edge', '#5E120C')
const SKIN = R('c3', '#F3E4C6'), ROPE = R('c4', '#FFF3DC'), STICK = R('ink', '#6E3F18')
const CX = 11.4, RX = 6.6, RY = 1.9, TOP = 6.6, BOT = 19.6
const L = f(CX - RX), Rt = f(CX + RX)
const BODY = `M${L} ${TOP}C${f(L - 1.5)} 10.4 ${f(L - 1.5)} 15.8 ${L} ${BOT}A${RX} ${RY} 0 0 0 ${Rt} ${BOT}C${f(Rt + 1.5)} 15.8 ${f(Rt + 1.5)} 10.4 ${Rt} ${TOP}A${RX} ${RY} 0 0 0 ${L} ${TOP}Z`
const band = (y0, y1) => `M${L} ${y0}A${RX} ${RY} 0 0 0 ${Rt} ${y0}L${Rt} ${y1}A${RX} ${RY} 0 0 1 ${L} ${y1}Z`
const HEAD = `M${L} ${TOP}A${RX} ${RY} 0 0 1 ${Rt} ${TOP}A${RX} ${RY} 0 0 1 ${L} ${TOP}Z`
const front = (x, y) => f(y + RY * Math.sqrt(Math.max(0, 1 - ((x - CX) / RX) ** 2)))
const TX = [5.6, 8.5, 11.4, 14.3, 17.2], BX = [7.05, 9.95, 12.85, 15.75]
let LACE = `M${TX[0]} ${front(TX[0], 7.9)}`
for (let i = 0; i < 4; i++) LACE += `L${BX[i]} ${front(BX[i], 17.9)}L${TX[i + 1]} ${front(TX[i + 1], 7.9)}`
export default function render() {
  return [
    drop(BODY, 0.5, 0.8, '0.2'),
    ...piece(BODY, WOOD, WOOD_E, 'wm-k', { k: 1.4, hi: '0.35' }),
    ['path', { d: 'M8.2 11.2C8.4 13 8.4 14.8 8.2 16.4M14.6 11.2C14.8 13 14.8 14.8 14.6 16.4', fill: 'none', stroke: WOOD_E, 'stroke-width': '0.4', 'stroke-opacity': '0.35', 'stroke-linecap': 'round', class: 'wm-k' }],
    ...piece(band(TOP, 7.9), RIM, RIM_E, 'wm-k', { k: 0.5, w: '0.45' }),
    ...piece(band(18.3, BOT), RIM, RIM_E, 'wm-k', { k: 0.5, w: '0.45' }),
    ['path', { d: LACE, fill: 'none', stroke: WOOD_E, 'stroke-width': '1.05', 'stroke-opacity': '0.45', 'stroke-linejoin': 'round', 'stroke-linecap': 'round', class: 'wm-a' }],
    ['path', { d: LACE, fill: 'none', stroke: ROPE, 'stroke-width': '0.62', 'stroke-linejoin': 'round', 'stroke-linecap': 'round', class: 'wm-a' }],
    ...piece(HEAD, SKIN, WOOD_E, 'wm-k', { k: 0.5, sh: '0.16', hi: '0.5', w: '0.5' }),
    ['path', { d: 'M21.6 2.2Q18.6 2.2 15.2 5.6', fill: 'none', stroke: STICK, 'stroke-width': '1.15', 'stroke-linecap': 'round', class: 'wm-k' }],
    ['circle', { cx: '15', cy: '5.9', r: '0.95', fill: STICK, class: 'wm-k' }],
    glint('M20.6 2.5Q18.6 2.7 16.6 4.3', '0.35', '0.6'),
    glint('M6.4 10.2C6.1 11.6 6.1 13.4 6.3 14.8', '0.7', '0.6'),
  ]
}
