// skeuo / avatar-monster-fluffy: a round violet fur-ball with eight soft tufts, two big glossy eyes and one toothy grin.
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
const FUR = R('c1', '#8457E6'), FUR_E = R('edge', '#331A73'), INK = R('ink', '#1E0E40')
const WHITE = R('c4', '#FFFFFF')
const CX = 12, CY = 12.8, RAD = 7.5, N = 8
const P = i => { const a = -Math.PI / 2 + (i + 0.5) / N * 2 * Math.PI; return `${f(CX + RAD * Math.cos(a))} ${f(CY + RAD * Math.sin(a))}` }
let BODY = `M${P(0)}`
for (let i = 1; i <= N; i++) BODY += `A3.3 3.3 0 0 1 ${P(i % N)}`
BODY += 'Z'
const eye = (x, y) => [
  ['circle', { cx: x, cy: y, r: '2.35', fill: WHITE, stroke: FUR_E, 'stroke-width': '0.5', class: 'wm-a' }],
  ['circle', { cx: f(x + 0.35), cy: f(y + 0.3), r: '1.25', fill: INK, class: 'wm-a' }],
  ['circle', { cx: f(x - 0.05), cy: f(y - 0.15), r: '0.42', fill: SHINE, class: 'wm-a' }],
]
export default function render() {
  return [
    drop(BODY, 0.5, 0.8, '0.2'),
    ...piece(BODY, FUR, FUR_E, 'wm-k', { k: 1.2 }),
    ...eye(9.2, 10.4), ...eye(14.8, 10.4),
    ['path', { d: 'M7.9 14.3Q12 15.3 16.1 14.3Q15.6 18.6 12 18.6Q8.4 18.6 7.9 14.3Z', fill: INK, stroke: FUR_E, 'stroke-width': '0.45', 'stroke-linejoin': 'round', class: 'wm-k' }],
    ['path', { d: 'M9.4 14.7L10.3 16.3L11.1 14.9ZM12.9 14.9L13.7 16.3L14.6 14.7Z', fill: WHITE, class: 'wm-k' }],
    ['path', { d: 'M10.2 17.6Q12 16.6 13.8 17.6Q13 18.2 12 18.2Q11 18.2 10.2 17.6Z', fill: R('c3', '#F06D8E'), class: 'wm-k' }],
    glint('M6.6 7.4C7.4 6.2 8.6 5.4 9.8 5.1', '0.8', '0.8'),
  ]
}
