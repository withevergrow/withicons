// skeuo / blocks: three lacquered toy letter blocks, red A and blue B side by side with a yellow C stacked on top, in oblique 3D.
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
const D = 1.8, S = 7.6
const COL = {
  a: [R('c1', '#E0483A'), R('edge', '#6E140C'), R('c4', '#FFFFFF')],
  b: [R('c2', '#2F72E4'), R('edge', '#0F2F6E'), R('c4', '#FFFFFF')],
  c: [R('c3', '#F7C531'), R('edge', '#7A5A06'), R('accent', '#D2402F')],
}
const BLOCKS = [['a', 3, 13.9], ['b', 11.4, 13.9], ['c', 7.4, 5.4]]
const poly = pts => 'M' + pts.map(([x, y]) => `${f(x)} ${f(y)}`).join('L') + 'Z'
function letter(k, x, y) {
  if (k === 'a') return `M${f(x - 1.7)} ${f(y + 2)}L${x} ${f(y - 2.1)}L${f(x + 1.7)} ${f(y + 2)}M${f(x - 1)} ${f(y + 0.6)}H${f(x + 1)}`
  if (k === 'b') return `M${f(x - 1.3)} ${f(y - 2.1)}V${f(y + 2.1)}H${f(x + 0.4)}C${f(x + 2.2)} ${f(y + 2.1)} ${f(x + 2.2)} ${f(y - 0.1)} ${f(x + 0.3)} ${f(y - 0.1)}H${f(x - 1.3)}M${f(x + 0.2)} ${f(y - 0.1)}C${f(x + 1.8)} ${f(y - 0.1)} ${f(x + 1.8)} ${f(y - 2.1)} ${f(x + 0.2)} ${f(y - 2.1)}H${f(x - 1.3)}`
  return `M${f(x + 1.6)} ${f(y - 1.3)}A2 2.1 0 1 0 ${f(x + 1.6)} ${f(y + 1.3)}`
}
function block([k, x, y]) {
  const [fill, edge, ink] = COL[k], x1 = x + S, y1 = y + S
  const front = poly([[x, y], [x1, y], [x1, y1], [x, y1]])
  const top = poly([[x, y], [x + D, y - D], [x1 + D, y - D], [x1, y]])
  const side = poly([[x1, y], [x1 + D, y - D], [x1 + D, y1 - D], [x1, y1]])
  const all = poly([[x, y], [x + D, y - D], [x1 + D, y - D], [x1 + D, y1 - D], [x1, y1], [x, y1]])
  const cx = f(x + S / 2), cy = f(y + S / 2)
  return [
    ['path', { d: all, fill, class: 'wm-k' }],
    ['path', { d: top, fill: SHINE, 'fill-opacity': '0.42', class: 'wm-k' }],
    ['path', { d: side, fill: SH, 'fill-opacity': '0.3', class: 'wm-k' }],
    ['path', { d: poly([[x + 0.9, y + 0.9], [x1 - 0.9, y + 0.9], [x1 - 0.9, y1 - 0.9], [x + 0.9, y1 - 0.9]]), fill: 'none', stroke: SHINE, 'stroke-width': '0.45', 'stroke-opacity': '0.5', 'stroke-linejoin': 'round', class: 'wm-k' }],
    ['path', { d: poly([[x1 - 0.6, y1 - 3.2], [x1, y1 - 3.2], [x1, y1], [x + 2.6, y1], [x + 2.6, y1 - 0.6], [x1 - 0.6, y1 - 0.6]]), fill: SH, 'fill-opacity': '0.16', class: 'wm-k' }],
    ['path', { d: letter(k, cx, cy), fill: 'none', stroke: SH, 'stroke-width': '1.35', 'stroke-opacity': '0.25', 'stroke-linecap': 'round', 'stroke-linejoin': 'round', class: 'wm-k' }],
    ['path', { d: letter(k, f(cx - 0.12), f(cy - 0.15)), fill: 'none', stroke: ink, 'stroke-width': '1.15', 'stroke-linecap': 'round', 'stroke-linejoin': 'round', class: 'wm-k' }],
    ['path', { d: `M${f(x + 0.2)} ${f(y + 0.2)}L${f(x1 - 0.2)} ${f(y + 0.2)}`, fill: 'none', stroke: SHINE, 'stroke-width': '0.4', 'stroke-opacity': '0.8', class: 'wm-shine' }],
    ['path', { d: all + `M${x} ${y}H${x1}L${f(x1 + D)} ${f(y - D)}M${x1} ${y}V${y1}`, fill: 'none', stroke: edge, 'stroke-width': '0.5', 'stroke-linejoin': 'round', class: 'wm-k' }],
  ]
}
export default function render() {
  const shadow = BLOCKS.map(([, x, y]) => poly([[x, y], [x + D, y - D], [x + S + D, y - D], [x + S + D, y + S - D], [x + S, y + S], [x, y + S]])).join('')
  return [drop(shadow, 0.4, 0.7, '0.2'), ...block(BLOCKS[0]), ...block(BLOCKS[1]), ...block(BLOCKS[2])]
}
