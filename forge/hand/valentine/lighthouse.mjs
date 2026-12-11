// forge/hand/valentine/lighthouse.mjs — a striped lighthouse: a tapered rosy tower with cream bands and a little arched door on a wide chocolate rock, a chocolate gallery, a glowing gold lantern room with two short beams (plate S, they flicker) and a red domed cap; the generated spike read as a rocket.
import { C, heartD } from '../../styles/_valentine-core.mjs'

const r2 = v => Math.round(v * 100) / 100
const LJ = { 'stroke-linejoin': 'round', 'stroke-linecap': 'round' }
// the cream die-cut rim behind a shape, an ink-outlined fill, a round ink-cased tube
const rim = (d, cls = 'wm-k', w = 1.82) => ['path', { d, fill: 'none', stroke: C.c4, 'stroke-width': r2(w), ...LJ, class: cls }]
const ink = (d, fill, cls = 'wm-k', w = 0.72) => ['path', { d, fill, stroke: C.ink, 'stroke-width': w, ...LJ, class: cls }]
const tubeRim = (d, w, cls = 'wm-k') => rim(d, cls, w + 1.82)
const tube = (d, w, color, cls = 'wm-k') => [
  ['path', { d, fill: 'none', stroke: C.ink, 'stroke-width': r2(w + 0.72), ...LJ, class: cls }],
  ['path', { d, fill: 'none', stroke: color, 'stroke-width': r2(w - 0.72), ...LJ, class: cls }],
]
const line = (d, color, w, cls = 'wm-k') => ['path', { d, fill: 'none', stroke: color, 'stroke-width': w, ...LJ, class: cls }]
const shine = (d, cls = 'wm-shine') => ['path', { d, fill: 'none', stroke: C.shine, 'stroke-width': 0.8, 'stroke-linecap': 'round', 'stroke-opacity': 0.9, class: cls }]
const dot = (cx, cy, r = 0.4, cls = 'wm-shine') => ['circle', { cx, cy, r, fill: C.shine, 'fill-opacity': 0.9, class: cls }]
const shade = (d, o = 0.5, cls = 'wm-shadow') => ['path', { d, fill: C.shadow, 'fill-opacity': o, class: cls }]
const heart = (x, y, r) => ['path', { d: heartD(x, y, r), fill: C.c2, stroke: C.ink, 'stroke-width': 0.45, 'stroke-linejoin': 'round', class: 'wm-deco' }]
const lin = (id, x1, y1, x2, y2, a = C.c1, b = C.c2) => ['linearGradient', { id, x1, y1, x2, y2, gradientUnits: 'userSpaceOnUse' }, [
  ['stop', { offset: 0, 'stop-color': a }], ['stop', { offset: 0.4, 'stop-color': a }], ['stop', { offset: 1, 'stop-color': b }]]]

const G = 'url(#wg-valentine-lighthouse-0)'
const TOWER = 'M8.5 20L9.85 10.5H14.15L15.5 20Z'
const BANDS = 'M9.32 14.25H14.68L14.96 16.25H9.04Z M9.82 10.85H14.18L14.4 12.4H9.6Z'
const ROCK = 'M3.5 21.5Q3.5 19.75 5.75 19.75H18.25Q20.5 19.75 20.5 21.5Z'
const GALLERY = 'M8.25 9.25H15.75V10.75H8.25Z'
const LANTERN = 'M10 6.25H14V9.25H10Z'
const CAP = 'M9.25 6.5Q9.25 3.25 12 3.25Q14.75 3.25 14.75 6.5Z'
const DOOR = 'M11 20V18.5A1 1 0 0 1 13 18.5V20Z'
const RAYS = 'M7.75 7.25L4.25 6M16.25 7.25L19.75 6'

export default function render() {
  return [
    ['defs', {}, [lin('wg-valentine-lighthouse-0', 10, 10, 14, 20)]],
    rim(TOWER),
    rim(ROCK),
    rim(GALLERY),
    rim(CAP),
    rim(LANTERN, 'wm-s'),
    tubeRim(RAYS, 1.5, 'wm-s'),
    ['circle', { cx: 12, cy: 2.75, r: 0.6, fill: 'none', stroke: C.c4, 'stroke-width': 1.82, class: 'wm-k' }],
    heart(4.5, 14, 1.3),
    heart(19.75, 12.5, 1.05),
    ...tube(RAYS, 1.5, C.tint, 'wm-s'),
    ink(TOWER, G),
    ['path', { d: BANDS, fill: C.c4, class: 'wm-k' }],
    line('M9.32 14.25H14.68M9.04 16.25H14.96M9.6 12.4H14.4', C.ink, 0.45),
    ink(TOWER, 'none'),
    shade('M14.6 17.5L15 20H14.3Z', 0.5),
    shine('M10.6 13.5L10.3 15.5'),
    ink(DOOR, C.c3),
    ink(ROCK, C.c3),
    ink(LANTERN, C.tint, 'wm-s'),
    line('M12 6.5V9', C.ink, 0.45, 'wm-s'),
    ink(GALLERY, C.c3),
    line('M9.5 9.25V10.75M11 9.25V10.75M13 9.25V10.75M14.5 9.25V10.75', C.c4, 0.45),
    ink(CAP, C.c2),
    ['circle', { cx: 12, cy: 2.75, r: 0.6, fill: C.c2, stroke: C.ink, 'stroke-width': 0.5, class: 'wm-k' }],
    shine('M10.4 5.6Q10.6 4.6 11.4 4.2'),
  ]
}
