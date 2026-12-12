// forge/hand/valentine/traffic-light.mjs — a rosy signal housing with hooded red, amber and green lamps (the red one lit with a glow) on a chocolate post; the generated pill with three white dots read as a toggle or menu.
import { C, heartD } from '../../styles/_valentine-core.mjs'

const halo = (d, cls = 'wm-k') => ['path', { d, fill: 'none', stroke: C.c4, 'stroke-width': 1.82, 'stroke-linejoin': 'round', 'stroke-linecap': 'round', class: cls }]
const body = (d, fill, cls = 'wm-k', w = 0.72) => ['path', { d, fill, stroke: C.ink, 'stroke-width': w, 'stroke-linejoin': 'round', class: cls }]
// a round tube: ink outline under a coloured core (w = visible core width)
const tubeHalo = (d, w, cls = 'wm-k') => ['path', { d, fill: 'none', stroke: C.c4, 'stroke-width': w + 1.82, 'stroke-linecap': 'round', 'stroke-linejoin': 'round', class: cls }]
const tube = (d, w, color, cls = 'wm-k') => [
  ['path', { d, fill: 'none', stroke: C.ink, 'stroke-width': w + 0.72, 'stroke-linecap': 'round', 'stroke-linejoin': 'round', class: cls }],
  ['path', { d, fill: 'none', stroke: color, 'stroke-width': w - 0.72, 'stroke-linecap': 'round', 'stroke-linejoin': 'round', class: cls }],
]
const shine = (d, cls = 'wm-shine') => ['path', { d, fill: 'none', stroke: C.shine, 'stroke-width': 0.8, 'stroke-linecap': 'round', 'stroke-opacity': 0.9, class: cls }]
const dot = (cx, cy, r = 0.4) => ['circle', { cx, cy, r, fill: C.shine, 'fill-opacity': 0.9, class: 'wm-shine' }]
const shade = (d, o = 0.5) => ['path', { d, fill: C.shadow, 'fill-opacity': o, class: 'wm-shadow' }]
const heart = (x, y, r) => ['path', { d: heartD(x, y, r), fill: C.c2, stroke: C.ink, 'stroke-width': 0.45, 'stroke-linejoin': 'round', class: 'wm-deco' }]
const lin = (id, x1, y1, x2, y2, a = C.c1, b = C.c2) => ['linearGradient', { id, x1, y1, x2, y2, gradientUnits: 'userSpaceOnUse' }, [
  ['stop', { offset: 0, 'stop-color': a }], ['stop', { offset: 0.4, 'stop-color': a }], ['stop', { offset: 1, 'stop-color': b }]]]

const G = 'url(#wg-valentine-traffic-light-0)'
const BOX = 'M9.5 1.75H14.5A2.5 2.5 0 0 1 17 4.25V16.75A2.5 2.5 0 0 1 14.5 19.25H9.5A2.5 2.5 0 0 1 7 16.75V4.25A2.5 2.5 0 0 1 9.5 1.75Z'
const POST = 'M12 19.5V22'
const Y = [5, 10.5, 16]
const r2 = v => Math.round(v * 100) / 100
const hood = y => `M9.79 ${r2(y - 0.8)}A2.35 2.35 0 0 1 14.21 ${r2(y - 0.8)}L14.91 ${r2(y - 1.06)}A3.1 3.1 0 0 0 9.09 ${r2(y - 1.06)}Z`

export default function render() {
  const lamps = [C.c2, C.tint, C.accent]
  return [
    ['defs', {}, [lin('wg-valentine-traffic-light-0', 10, 1.75, 14, 19.25)]],
    tubeHalo(POST, 2.2),
    halo(BOX),
    ...tube(POST, 2.2, C.c3),
    body(BOX, G),
    shade('M16.6 4.4V16.75A2.1 2.1 0 0 1 14.5 18.85H9.6C11.4 18.5 15.4 18.4 15.7 16.2V4.4C15.7 3.8 16.1 3.6 16.6 4.4Z', 0.4),
    // lit glow behind the red lamp
    ['circle', { cx: 12, cy: Y[0], r: 2.7, fill: C.tint, 'fill-opacity': 0.55, class: 'wm-a' }],
    ...Y.flatMap((y, i) => [
      ['circle', { cx: 12, cy: y, r: 1.95, fill: lamps[i], stroke: C.ink, 'stroke-width': 0.65, class: 'wm-a' }],
      ['circle', { cx: 11.35, cy: y - 0.6, r: 0.45, fill: C.shine, 'fill-opacity': 0.9, class: 'wm-shine' }],
    ]),
    ...Y.map(y => body(hood(y), C.c3, 'wm-k', 0.5)),
    heart(19.75, 5.5, 1.4),
  ]
}
