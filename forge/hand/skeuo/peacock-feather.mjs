// skeuo / peacock-feather: a long quill with a glossy teardrop green vane, combed barbs and a gold, teal and navy eye at the top.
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
const VANE = R('c1', '#2E9E6B'), VANE_E = R('edge', '#0B4A2E'), GOLD = R('c2', '#E0B040'), TEAL = R('c3', '#18B3B0')
const NAVY = R('ink', '#1B2A7A'), QUILL = R('c4', '#EFE2BC'), QUILL_E = R('accent', '#7A6A3A'), BARB = R('tint', '#8FE0B4')
const B0 = [4, 20.6], DIR = [0.683, -0.73], N = [0.73, 0.683]
const at = (u, v) => [B0[0] + DIR[0] * u + N[0] * v, B0[1] + DIR[1] * u + N[1] * v]
const p = (u, v) => { const [x, y] = at(u, v); return `${f(x)} ${f(y)}` }
const ANG = f(Math.atan2(DIR[1], DIR[0]) * 180 / Math.PI)
const VD = `M${p(7, 0)}C${p(10, 1.7)} ${p(12.2, 4.5)} ${p(16, 4.5)}C${p(19.2, 4.5)} ${p(21.3, 2.5)} ${p(21.3, 0)}C${p(21.3, -2.5)} ${p(19.2, -4.5)} ${p(16, -4.5)}C${p(12.2, -4.5)} ${p(10, -1.7)} ${p(7, 0)}Z`
const EYE = 16.1
const ell = (u, rx, ry) => `M${p(u - rx, 0)}A${rx} ${ry} ${ANG} 1 1 ${p(u + rx, 0)}A${rx} ${ry} ${ANG} 1 1 ${p(u - rx, 0)}Z`
// loose barbs below the vane and combed barbs inside it
let LOOSE = ''
for (const u of [3.4, 4.7, 6]) for (const s of [1, -1]) LOOSE += `M${p(u, 0)}Q${p(u + 1, s * 1.1)} ${p(u + 1.9, s * 2.3)}`
let COMB = ''
for (const u of [8.6, 10.2, 11.8]) for (const s of [1, -1]) COMB += `M${p(u, s * 0.4)}Q${p(u + 1.1, s * 1.5)} ${p(u + 2, s * (u < 9 ? 1.9 : u < 11 ? 3 : 3.7))}`
const QD = `M${p(0, 0)}L${p(12.4, 0)}`
export default function render() {
  return [
    drop(VD, 0.45, 0.75, '0.2'),
    ['path', { d: LOOSE, fill: 'none', stroke: VANE, 'stroke-width': '0.6', 'stroke-linecap': 'round', class: 'wm-k' }],
    ...piece(VD, VANE, VANE_E, 'wm-k', { k: 0.9 }),
    ['path', { d: COMB, fill: 'none', stroke: BARB, 'stroke-width': '0.4', 'stroke-opacity': '0.75', 'stroke-linecap': 'round', class: 'wm-k' }],
    ['path', { d: QD, fill: 'none', stroke: QUILL_E, 'stroke-width': '1.35', 'stroke-linecap': 'round', class: 'wm-k' }],
    ['path', { d: QD, fill: 'none', stroke: QUILL, 'stroke-width': '0.75', 'stroke-linecap': 'round', class: 'wm-k' }],
    ...piece(ell(EYE, 3.4, 2.95), GOLD, VANE_E, 'wm-a', { k: 0.6, w: '0.45' }),
    ...piece(ell(EYE + 0.3, 2.35, 2.0), TEAL, VANE_E, 'wm-a', { k: 0.5, w: '0.4' }),
    ['path', { d: ell(EYE + 0.6, 1.3, 1.1), fill: NAVY, class: 'wm-a' }],
    ['circle', { cx: f(at(EYE + 0.7, -0.45)[0]), cy: f(at(EYE + 0.7, -0.45)[1]), r: '0.4', fill: SHINE, 'fill-opacity': '0.9', class: 'wm-shine' }],
  ]
}
