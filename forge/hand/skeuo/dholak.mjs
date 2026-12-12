// skeuo / dholak: a red-lacquered barrel drum on its side, a small treble head left and a big bass head right, with rope tension lines and brass rings.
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
const BODY_C = R('c1', '#B5482A'), BODY_E = R('edge', '#4E160A'), SKIN = R('c3', '#F3E4C6'), SKIN_E = R('edge', '#7A5A30')
const ROPE = R('c4', '#FFF3DC'), RING = R('c2', '#E7B33F'), RING_E = R('edge', '#7C5610')
const BODY = 'M4.4 8.6C8.6 6.8 14.8 6.2 19.4 7.2L19.4 17.8C14.8 18.8 8.6 18.2 4.4 16.4Z'
const ell = (cx, cy, rx, ry) => `M${cx} ${f(cy - ry)}A${rx} ${ry} 0 0 1 ${cx} ${f(cy + ry)}A${rx} ${ry} 0 0 1 ${cx} ${f(cy - ry)}Z`
const LH = ell(4.4, 12.5, 1.5, 3.95), RH = ell(19.4, 12.5, 2, 5.35)
const L = [9.4, 12.5, 15.6], Rr = [8.6, 11.2, 13.8, 16.4]
const ROPES = `M6.1 ${L[0]}L17.6 ${Rr[0]}M6.1 ${L[0]}L17.6 ${Rr[1]}M6.1 ${L[1]}L17.6 ${Rr[1]}M6.1 ${L[1]}L17.6 ${Rr[2]}M6.1 ${L[2]}L17.6 ${Rr[2]}M6.1 ${L[2]}L17.6 ${Rr[3]}`
const RINGS = [[12.2, 9.4], [12.2, 12.1], [12.2, 14.8]]
export default function render() {
  return [
    drop(BODY + RH, 0.45, 0.8, '0.2'),
    ...piece(BODY, BODY_C, BODY_E, 'wm-k', { k: 1.3, hi: '0.38' }),
    ['path', { d: ROPES, fill: 'none', stroke: BODY_E, 'stroke-width': '1.05', 'stroke-opacity': '0.4', 'stroke-linecap': 'round', class: 'wm-a' }],
    ['path', { d: ROPES, fill: 'none', stroke: ROPE, 'stroke-width': '0.6', 'stroke-linecap': 'round', class: 'wm-a' }],
    ...RINGS.flatMap(([x, y]) => [
      ['ellipse', { cx: x, cy: y, rx: '0.7', ry: '1.05', fill: RING, stroke: RING_E, 'stroke-width': '0.4', class: 'wm-a' }],
      ['ellipse', { cx: f(x - 0.18), cy: f(y - 0.3), rx: '0.22', ry: '0.4', fill: SHINE, 'fill-opacity': '0.85', class: 'wm-a' }],
    ]),
    ...piece(LH, SKIN, SKIN_E, 'wm-k', { k: 0.5, sh: '0.18', w: '0.5' }),
    ['path', { d: LH, fill: 'none', stroke: BODY_C, 'stroke-width': '0.9', 'stroke-opacity': '0.9', class: 'wm-k' }],
    ...piece(RH, SKIN, SKIN_E, 'wm-k', { k: 0.6, sh: '0.18', w: '0.5' }),
    ['path', { d: RH, fill: 'none', stroke: BODY_C, 'stroke-width': '1.1', 'stroke-opacity': '0.9', class: 'wm-k' }],
    ['ellipse', { cx: '19.6', cy: '12.6', rx: '0.75', ry: '2', fill: BODY_E, 'fill-opacity': '0.28', class: 'wm-k' }],
    glint('M6.6 8.2C9.4 7.2 12.6 6.8 15.6 6.9', '0.7', '0.7'),
  ]
}
