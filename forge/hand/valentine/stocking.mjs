// forge/hand/valentine/stocking.mjs — a classic rosy Christmas stocking (tall leg, heel and toe in cream) under a fluffy cream cuff with a holly sprig and a hanging loop; the generated one read as a bag or mitten.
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

const G = 'url(#wg-valentine-stocking-0)'
const LEG = 'M7 6V13.25C7 18 9.25 21.5 13.5 21.5H17.25C19.4 21.5 21 20.1 21 18.25C21 16.4 19.5 15.25 17.75 15.25H14.5V6Z'
const HEEL = 'M7 15.25C7.4 18.5 9.2 21.1 12 21.5C12.3 18.3 10.2 15.75 7 15.25Z'
const TOE = 'M17.75 15.25C19.5 15.25 21 16.4 21 18.25C21 20.1 19.4 21.5 17.25 21.5H16.9C16.1 20.1 16.1 16.6 17.75 15.25Z'
const CUFF = 'M6.5 2.5H15.5A1 1 0 0 1 16.5 3.5V6.5A1 1 0 0 1 14.5 6.5A1 1 0 0 1 12.5 6.5A1 1 0 0 1 10.5 6.5A1 1 0 0 1 8.5 6.5A1 1 0 0 1 6.5 6.5A1 1 0 0 1 4.5 6.5V3.5A1 1 0 0 1 5.5 2.5Z'
const LOOP = 'M13.25 2.5C13.25 0.5 16.25 0.5 16.25 2.5'

export default function render() {
  return [
    ['defs', {}, [lin('wg-valentine-stocking-0', 10, 6, 15, 21.5)]],
    halo(LEG),
    halo(CUFF),
    tubeHalo(LOOP, 1.3),
    heart(4, 11.5, 1.4),
    ...tube(LOOP, 1.3, C.c2),
    body(LEG, G),
    shade('M14.1 6.5V15.6H17.75C18.6 15.6 19.4 15.9 19.9 16.4C19.2 16.1 18.5 16.1 17.75 16.1H13.6V6.5Z', 0.4),
    body(HEEL, C.c4, 'wm-k', 0.6),
    body(TOE, C.c4, 'wm-k', 0.6),
    shine('M8.2 8V13.6'),
    body(CUFF, C.c4),
    shade('M16.1 3.4V5.7C15.6 5.4 14.9 5.4 14.4 5.6C15.3 5 15.7 4.3 16.1 3.4Z', 0.3),
    // holly sprig
    ['path', { d: 'M6.2 4.6C6.8 3.5 8.1 3.1 9.2 3.5C8.9 4.7 7.6 5.3 6.2 4.6Z M9.2 5.1C10.2 4.4 11.5 4.5 12.3 5.3C11.6 6.2 10.2 6.3 9.2 5.1Z', fill: C.accent, stroke: C.ink, 'stroke-width': 0.45, 'stroke-linejoin': 'round', class: 'wm-deco' }],
    ['circle', { cx: 9, cy: 4.45, r: 0.7, fill: C.c2, stroke: C.ink, 'stroke-width': 0.45, class: 'wm-deco' }],
  ]
}
