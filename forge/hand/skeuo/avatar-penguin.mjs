// skeuo / avatar-penguin: a glossy charcoal penguin with a white heart-shaped face and belly, orange beak, flippers and feet.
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
const BODY_C = R('c1', '#36425A'), BODY_E = R('edge', '#0B0F16')
const BELLY = R('c2', '#F4F5F7'), BELLY_E = R('tint', '#9AA3AF')
const ORANGE = R('c3', '#F28A2E'), ORANGE_E = R('accent', '#8A3A06'), INK = R('ink', '#111620')
const BODY = 'M12 2.6C16.4 2.6 18.4 7 18.4 12.4C18.4 17.6 15.9 20.4 12 20.4C8.1 20.4 5.6 17.6 5.6 12.4C5.6 7 7.6 2.6 12 2.6Z'
const FL = 'M6.1 9.6C4.2 11 3 13.9 3.1 17C4.7 16.4 5.9 14.8 6.5 12.9Z'
const FR = 'M17.9 9.6C19.8 11 21 13.9 20.9 17C19.3 16.4 18.1 14.8 17.5 12.9Z'
const FACE = 'M12 6.1C10.7 4.8 7.7 5 7.7 8C7.7 9.6 8.4 10.7 9.1 11.5C8.1 12.7 7.7 14.1 7.7 15.4C7.7 18.4 9.7 19.7 12 19.7C14.3 19.7 16.3 18.4 16.3 15.4C16.3 14.1 15.9 12.7 14.9 11.5C15.6 10.7 16.3 9.6 16.3 8C16.3 5 13.3 4.8 12 6.1Z'
const FEET = 'M7.4 20.6C7.4 19.6 8.6 19.2 9.8 19.3C11 19.4 11.6 20 11.4 20.7C11.2 21.4 10 21.6 9.2 21.6C8.2 21.6 7.4 21.3 7.4 20.6ZM16.6 20.6C16.6 19.6 15.4 19.2 14.2 19.3C13 19.4 12.4 20 12.6 20.7C12.8 21.4 14 21.6 14.8 21.6C15.8 21.6 16.6 21.3 16.6 20.6Z'
export default function render() {
  return [
    drop(BODY + FL + FR, 0.45, 0.8, '0.2'),
    ...piece(FL, BODY_C, BODY_E, 'wm-k', { hi: '0.3' }),
    ...piece(FR, BODY_C, BODY_E, 'wm-k', { hi: '0.3' }),
    ...piece(BODY, BODY_C, BODY_E, 'wm-k', { hi: '0.32' }),
    ...piece(FACE, BELLY, BELLY_E, 'wm-k', { sh: '0.14', hi: '0.6', w: '0.4' }),
    ['ellipse', { cx: '10', cy: '8.5', rx: '0.95', ry: '1.15', fill: INK, class: 'wm-a' }],
    ['ellipse', { cx: '14', cy: '8.5', rx: '0.95', ry: '1.15', fill: INK, class: 'wm-a' }],
    ['circle', { cx: '10.3', cy: '8.1', r: '0.35', fill: SHINE, class: 'wm-a' }],
    ['circle', { cx: '14.3', cy: '8.1', r: '0.35', fill: SHINE, class: 'wm-a' }],
    ...piece('M10.3 10.2Q12 9.3 13.7 10.2Q13.2 11.6 12 12.4Q10.8 11.6 10.3 10.2Z', ORANGE, ORANGE_E, 'wm-k', { k: 0.6, w: '0.45' }),
    ...piece(FEET, ORANGE, ORANGE_E, 'wm-k', { k: 0.6, w: '0.45' }),
    glint('M7.6 6.6C8.2 5.2 9.3 4.2 10.6 3.8', '0.8', '0.55'),
    glint('M17.3 9.4C17.8 11 17.9 13 17.6 15', '0.45', '0.4'),
  ]
}
