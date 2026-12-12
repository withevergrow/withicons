// skeuo / mehndi-hand: an open terracotta-toned palm with five clear fingers, henna-dipped fingertips and a henna mandala on the palm.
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
import { roundStrokeSet, unionSets } from '../../kernel/bool.mjs'
const SKIN = R('c1', '#E9A77A'), SKIN_E = R('edge', '#7A3A1C'), HENNA = R('accent', '#8A3212')
const FINGERS = [[[7.9, 12], [7.1, 5.2], 2.45], [[11.1, 11.5], [11, 3], 2.5], [[14.3, 12], [14.9, 3.9], 2.45], [[17.4, 12.6], [18.6, 7], 2.2], [[8, 16.4], [4.2, 11.6], 2.6]]
const PALM = 'M6.7 10.8H18.6V16.4C18.6 19.6 16.4 21.6 12.8 21.6C9.2 21.6 6.7 19.6 6.7 16.4Z'
const HAND = setD(unionSets([toSet(PALM), ...FINGERS.map(([a, b, w]) => roundStrokeSet([a, b], w))]), 0.04)
const lerp = (a, b, t) => [a[0] + (b[0] - a[0]) * t, a[1] + (b[1] - a[1]) * t]
const len = (a, b) => Math.hypot(b[0] - a[0], b[1] - a[1])
// henna caps on the fingertips and a band across each finger
const CAPS = setD(unionSets(FINGERS.map(([a, b, w]) => roundStrokeSet([b, lerp(b, a, 0.75 / len(a, b))], w - 0.7))), 0.04)
const BANDS = FINGERS.map(([a, b]) => {
  const m = lerp(b, a, 3.1 / len(a, b)), L = len(a, b), nx = -(b[1] - a[1]) / L * 0.75, ny = (b[0] - a[0]) / L * 0.75
  return `M${f(m[0] - nx)} ${f(m[1] - ny)}L${f(m[0] + nx)} ${f(m[1] + ny)}`
}).join('')
const MC = [12.7, 15.6]
let DOTS = ''
for (let i = 0; i < 8; i++) { const a = i / 8 * 2 * Math.PI; DOTS += `M${f(MC[0] + 3.2 * Math.cos(a) + 0.32)} ${f(MC[1] + 3.2 * Math.sin(a))}A0.32 0.32 0 1 1 ${f(MC[0] + 3.2 * Math.cos(a) - 0.32)} ${f(MC[1] + 3.2 * Math.sin(a))}A0.32 0.32 0 1 1 ${f(MC[0] + 3.2 * Math.cos(a) + 0.32)} ${f(MC[1] + 3.2 * Math.sin(a))}Z` }
export default function render() {
  return [
    drop(HAND, 0.45, 0.75, '0.2'),
    ...piece(HAND, SKIN, SKIN_E, 'wm-k', { k: 1, hi: '0.4', sh: '0.22' }),
    ['path', { d: CAPS, fill: HENNA, 'fill-opacity': '0.9', class: 'wm-a' }],
    ['path', { d: BANDS, fill: 'none', stroke: HENNA, 'stroke-width': '0.5', 'stroke-linecap': 'round', class: 'wm-a' }],
    ['circle', { cx: MC[0], cy: MC[1], r: '2', fill: 'none', stroke: HENNA, 'stroke-width': '0.55', class: 'wm-a' }],
    ['circle', { cx: MC[0], cy: MC[1], r: '0.85', fill: HENNA, class: 'wm-a' }],
    ['path', { d: DOTS, fill: HENNA, class: 'wm-a' }],
    glint('M7.6 9.6C7.4 8.4 7.2 7.2 7.2 6.2', '0.55', '0.7'),
  ]
}
