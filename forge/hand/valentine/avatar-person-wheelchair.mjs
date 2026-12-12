// forge/hand/valentine/avatar-person-wheelchair.mjs — the access pictogram as a filled valentine avatar: skin head with hair, a bold pink jumper body (back, seat, shin and reaching arm) and a heavy red wheel arc; the generated thin brown stroke figure was off-style and illegible.
import { C, heartD } from '../../styles/_valentine-core.mjs'

const halo = (d, cls = 'wm-k') => ['path', { d, fill: 'none', stroke: C.c4, 'stroke-width': 1.82, 'stroke-linejoin': 'round', 'stroke-linecap': 'round', class: cls }]
const body = (d, fill, cls = 'wm-k', w = 0.72) => ['path', { d, fill, stroke: C.ink, 'stroke-width': w, 'stroke-linejoin': 'round', class: cls }]
// a round tube: ink outline under a coloured core (w = visible core width)
const tubeHalo = (d, w, rim = C.c4, cls = 'wm-k') => ['path', { d, fill: 'none', stroke: rim, 'stroke-width': w + 1.82, 'stroke-linecap': 'round', 'stroke-linejoin': 'round', class: cls }]
const tube = (d, w, color, cls = 'wm-k') => [
  ['path', { d, fill: 'none', stroke: C.ink, 'stroke-width': w + 0.72, 'stroke-linecap': 'round', 'stroke-linejoin': 'round', class: cls }],
  ['path', { d, fill: 'none', stroke: color, 'stroke-width': w - 0.72, 'stroke-linecap': 'round', 'stroke-linejoin': 'round', class: cls }],
]
const shine = (d, cls = 'wm-shine') => ['path', { d, fill: 'none', stroke: C.shine, 'stroke-width': 0.8, 'stroke-linecap': 'round', 'stroke-opacity': 0.9, class: cls }]
const dot = (cx, cy, r = 0.4) => ['circle', { cx, cy, r, fill: C.shine, 'fill-opacity': 0.9, class: 'wm-shine' }]
const shade = (d, o = 0.5) => ['path', { d, fill: C.shadow, 'fill-opacity': o, class: 'wm-shadow' }]
const heart = (x, y, r) => ['path', { d: heartD(x, y, r), fill: 'var(--with-valentine-accent, #E8304F)', stroke: C.ink, 'stroke-width': 0.45, 'stroke-linejoin': 'round', class: 'wm-deco' }]
const lin = (id, x1, y1, x2, y2, a = C.c1, b = C.c2) => ['linearGradient', { id, x1, y1, x2, y2, gradientUnits: 'userSpaceOnUse' }, [
  ['stop', { offset: 0, 'stop-color': a }], ['stop', { offset: 0.4, 'stop-color': a }], ['stop', { offset: 1, 'stop-color': b }]]]

// the person's own role fallbacks (skin, hair, sweetheart top), as the generated avatars use them
const SKIN = 'var(--with-valentine-c1, #EEBF98)'
const HAIR = 'var(--with-valentine-c2, #6E4428)'
const TOP = 'var(--with-valentine-c4, #FF6B8E)'
const WHEELC = 'var(--with-valentine-accent, #E8304F)'
const RIM = 'var(--with-valentine-shine, #FFFFFF)'

const BODY = 'M8.75 8.75V13.5H14.25L16 18.75'
const ARM = 'M8.75 10.5H13'
const WHEEL = 'M6.1 12.4A5.6 5.6 0 1 0 15.55 18.2'

export default function render() {
  return [
    tubeHalo(WHEEL, 2.2, RIM),
    tubeHalo(BODY, 3.4, RIM),
    tubeHalo(ARM, 2.4, RIM),
    ['circle', { cx: 9, cy: 4, r: 2.6, fill: 'none', stroke: RIM, 'stroke-width': 1.82, class: 'wm-k' }],
    heart(19, 5, 1.4),
    ...tube(WHEEL, 2.3, WHEELC),
    ...tube(BODY, 3.4, TOP),
    ...tube(ARM, 2.4, TOP),
    shine('M7.9 9.3V12.4'),
    // head: skin with a cap of hair
    ['circle', { cx: 9, cy: 4, r: 2.6, fill: SKIN, stroke: C.ink, 'stroke-width': 0.72, class: 'wm-k' }],
    ['path', { d: 'M6.45 3.6A2.6 2.6 0 0 1 11.55 3.6C10.6 3.2 9.6 2.95 8.4 3.3C7.7 3.5 7.1 3.6 6.45 3.6Z', fill: HAIR, stroke: C.ink, 'stroke-width': 0.5, 'stroke-linejoin': 'round', class: 'wm-k' }],
    ['circle', { cx: 10.1, cy: 4.6, r: 0.35, fill: C.ink, class: 'wm-k' }],
  ]
}
