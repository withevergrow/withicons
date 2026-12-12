// forge/hand/valentine/ham.mjs — a roast ham leg: a glazed red-to-chocolate body with scored diamond cuts, a cream fat rim
// round the pink cut face (bone dot in the middle) and a cream bone with a knobbed cap at the upper right; the generated
// one was a pink egg with a brown knob.
import { C, heartD } from '../../styles/_valentine-core.mjs'

const LJ = { 'stroke-linejoin': 'round', 'stroke-linecap': 'round' }
const halo = (d, cls = 'wm-k') => ['path', { d, fill: 'none', stroke: C.c4, 'stroke-width': 1.82, ...LJ, class: cls }]
const body = (d, fill, cls = 'wm-k', w = 0.72) => ['path', { d, fill, stroke: C.ink, 'stroke-width': w, 'stroke-linejoin': 'round', class: cls }]
const tubeHalo = (d, w, cls = 'wm-k') => ['path', { d, fill: 'none', stroke: C.c4, 'stroke-width': w + 1.82, ...LJ, class: cls }]
const tube = (d, w, color, cls = 'wm-k') => [
  ['path', { d, fill: 'none', stroke: C.ink, 'stroke-width': w + 0.72, ...LJ, class: cls }],
  ['path', { d, fill: 'none', stroke: color, 'stroke-width': w - 0.72, ...LJ, class: cls }],
]
const line = (d, w = 0.6, color = C.ink, cls = 'wm-k', o = 1) => ['path', { d, fill: 'none', stroke: color, 'stroke-width': w, ...LJ, 'stroke-opacity': o, class: cls }]
const shine = (d, cls = 'wm-shine') => ['path', { d, fill: 'none', stroke: C.shine, 'stroke-width': 0.8, 'stroke-linecap': 'round', 'stroke-opacity': 0.9, class: cls }]
const dot = (cx, cy, r = 0.4, cls = 'wm-shine') => ['circle', { cx, cy, r, fill: C.shine, 'fill-opacity': 0.9, class: cls }]
const shade = (d, o = 0.5, cls = 'wm-shadow') => ['path', { d, fill: C.shadow, 'fill-opacity': o, class: cls }]
const heart = (x, y, r) => ['path', { d: heartD(x, y, r), fill: C.c2, stroke: C.ink, 'stroke-width': 0.45, 'stroke-linejoin': 'round', class: 'wm-deco' }]
const lin = (id, x1, y1, x2, y2, a = C.c1, b = C.c2) => ['linearGradient', { id, x1, y1, x2, y2, gradientUnits: 'userSpaceOnUse' }, [
  ['stop', { offset: 0, 'stop-color': a }], ['stop', { offset: 0.4, 'stop-color': a }], ['stop', { offset: 1, 'stop-color': b }]]]
const r2 = v => Math.round(v * 100) / 100
const circ = (cx, cy, r) => `M${r2(cx - r)} ${cy}a${r} ${r} 0 1 0 ${r2(2 * r)} 0a${r} ${r} 0 1 0 ${r2(-2 * r)} 0Z`
const G = 'url(#wg-valentine-ham-0)'
const M = 'url(#wg-valentine-ham-1)'
const LEG = 'M2.8 14.4C2.8 9.9 6.5 7 10.6 7.3C12.6 7.45 13.9 7.2 15.2 6.4L17.7 8.9C16.9 10.2 16.7 11.5 17 13.4C17.6 17.9 14.3 21.3 9.9 21.3C5.9 21.3 2.8 18.6 2.8 14.4Z'
// the cut face: an oval tipped to the left, cream fat rim round the pink meat
const ell = (cx, cy, rx, ry, deg) => {
  const a = deg * Math.PI / 180, dx = r2(Math.cos(a) * rx), dy = r2(Math.sin(a) * rx)
  return `M${r2(cx - dx)} ${r2(cy - dy)}A${rx} ${ry} ${deg} 1 0 ${r2(cx + dx)} ${r2(cy + dy)}A${rx} ${ry} ${deg} 1 0 ${r2(cx - dx)} ${r2(cy - dy)}Z`
}
const FACE = ell(8.3, 15.1, 5.1, 4.2, 60)
const MEAT = ell(8.3, 15.1, 3.95, 3.1, 60)
const BONE = 'M16.4 7.7L18.6 5.5'
const KNOBS = circ(18.35, 4.15, 1.35) + ' ' + circ(19.95, 5.75, 1.35)

export default function render() {
  return [
    ['defs', {}, [
      lin('wg-valentine-ham-0', 10, 6.5, 15, 21.3, C.c2, C.c3),
      lin('wg-valentine-ham-1', 7, 11, 10, 19.5, C.edge, C.c1),
    ]],
    tubeHalo(BONE, 2, 'wm-a'), halo(KNOBS, 'wm-a'), halo(LEG),
    heart(4.6, 4.9, 1.35),
    ['path', { d: KNOBS, fill: C.c4, stroke: C.ink, 'stroke-width': 0.72, 'stroke-linejoin': 'round', class: 'wm-a' }],
    ...tube(BONE, 2, C.c4, 'wm-a'),
    body(LEG, G),
    // scored glaze: a diamond cross-hatch on the roast skin
    line('M12.4 9.1L16.1 12.8M12.6 12.4L16.4 16.2M11.2 15.3L15 19.1M15.2 9.3L12.5 12M16.6 12.5L11.6 17.5M16.3 16.7L13.9 19.1', 0.5, C.ink, 'wm-k', 0.45),
    line('M13.3 8.25L14.6 8.05', 0.55, C.tint, 'wm-shine', 0.9),
    shade('M16.6 14.2C16.8 17.9 14 20.9 9.9 20.9H8.9V20.5H9.8C13.6 20.5 16.2 17.7 16.2 14.2Z', 0.5),
    body(FACE, C.c4),
    body(MEAT, M, 'wm-k', 0.5),
    ['circle', { cx: 8.6, cy: 15.4, r: 0.95, fill: C.c4, stroke: C.ink, 'stroke-width': 0.5, class: 'wm-k' }],
    line('M6.3 12.6C6.9 12 7.6 11.7 8.3 11.6M10.3 17.5C10.8 17.1 11.1 16.6 11.3 16', 0.5, C.shine, 'wm-shine', 0.85),
    shine('M5 10.6C6.2 9.2 7.7 8.5 9.4 8.3'),
    dot(17.9, 3.75, 0.38),
  ]
}
