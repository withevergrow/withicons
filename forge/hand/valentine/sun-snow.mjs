// forge/hand/valentine/sun-snow.mjs — a golden sun with rounded red rays and a round cream badge in the lower right holding a tidy pink snowflake (plate A, it turns); the generated sun and spiky flake floated apart.
import { C, heartD } from '../../styles/_valentine-core.mjs'

const LJ = { 'stroke-linejoin': 'round', 'stroke-linecap': 'round' }
const halo = (d, cls = 'wm-k') => ['path', { d, fill: 'none', stroke: C.c4, 'stroke-width': 1.82, ...LJ, class: cls }]
const body = (d, fill, cls = 'wm-k', w = 0.72) => ['path', { d, fill, stroke: C.ink, 'stroke-width': w, 'stroke-linejoin': 'round', class: cls }]
// a round tube: ink outline under a coloured core (w = visible core width)
const tubeHalo = (d, w, cls = 'wm-k') => ['path', { d, fill: 'none', stroke: C.c4, 'stroke-width': w + 1.82, ...LJ, class: cls }]
const tube = (d, w, color, cls = 'wm-k') => [
  ['path', { d, fill: 'none', stroke: C.ink, 'stroke-width': w + 0.72, ...LJ, class: cls }],
  ['path', { d, fill: 'none', stroke: color, 'stroke-width': w - 0.72, ...LJ, class: cls }],
]
const shine = (d, cls = 'wm-shine') => ['path', { d, fill: 'none', stroke: C.shine, 'stroke-width': 0.8, 'stroke-linecap': 'round', 'stroke-opacity': 0.9, class: cls }]
const dot = (cx, cy, r = 0.4, cls = 'wm-shine') => ['circle', { cx, cy, r, fill: C.shine, 'fill-opacity': 0.9, class: cls }]
const shade = (d, o = 0.5, cls = 'wm-shadow') => ['path', { d, fill: C.shadow, 'fill-opacity': o, class: cls }]
const heart = (x, y, r) => ['path', { d: heartD(x, y, r), fill: C.c2, stroke: C.ink, 'stroke-width': 0.45, 'stroke-linejoin': 'round', class: 'wm-deco' }]
const lin = (id, x1, y1, x2, y2, a = C.c1, b = C.c2) => ['linearGradient', { id, x1, y1, x2, y2, gradientUnits: 'userSpaceOnUse' }, [
  ['stop', { offset: 0, 'stop-color': a }], ['stop', { offset: 0.4, 'stop-color': a }], ['stop', { offset: 1, 'stop-color': b }]]]
const r2 = v => Math.round(v * 100) / 100

const SUN = [8.75, 8.75, 4.4]
const RAYS = [0, 2, 3, 4, 5, 6, 7].map(i => {
  const a = i * Math.PI / 4, c = Math.cos(a), s = Math.sin(a)
  return `M${r2(SUN[0] + c * 6.25)} ${r2(SUN[1] + s * 6.25)}L${r2(SUN[0] + c * 7.6)} ${r2(SUN[1] + s * 7.6)}`
}).join('')
const BX = 16.5, BY = 16.25, BR = 5.25
const FLAKE = Array.from({ length: 6 }, (_, i) => {
  const a = Math.PI / 2 + i * Math.PI / 3, c = Math.cos(a), s = Math.sin(a)
  const p = (t, n) => `${r2(BX + c * t - s * n)} ${r2(BY + s * t + c * n)}`
  return `M${p(0, 0)}L${p(3.25, 0)}M${p(2.05, -0.75)}L${p(2.6, 0)}L${p(2.05, 0.75)}`
}).join('')

export default function render() {
  return [
    ['defs', {}, [lin('wg-valentine-sun-snow-0', 6, 5, 11, 13, C.tint, C.c1)]],
    tubeHalo(RAYS, 1.6),
    ['circle', { cx: SUN[0], cy: SUN[1], r: SUN[2], fill: 'none', stroke: C.c4, 'stroke-width': 1.82, class: 'wm-k' }],
    heart(20, 4, 1.4),
    heart(3.5, 19.5, 1.1),
    ...tube(RAYS, 1.6, C.c2),
    ['circle', { cx: SUN[0], cy: SUN[1], r: SUN[2], fill: 'url(#wg-valentine-sun-snow-0)', stroke: C.ink, 'stroke-width': 0.72, class: 'wm-k' }],
    shine("M5.9 9A2.9 2.9 0 0 1 8.1 6.1"),
    ['circle', { cx: BX, cy: BY, r: BR + 0.2, fill: C.c4, class: 'wm-s' }],
    ['circle', { cx: BX, cy: BY, r: BR - 0.55, fill: C.c4, stroke: C.ink, 'stroke-width': 0.72, class: 'wm-s' }],
    ['path', { d: `M${BX + 3.9} ${BY + 1.2}A4.1 4.1 0 0 1 ${BX - 1.2} ${BY + 3.9}A4.7 4.7 0 0 0 ${BX + 3.9} ${BY + 1.2}Z`, fill: C.edge, 'fill-opacity': 0.55, class: 'wm-s' }],
    ['path', { d: FLAKE, fill: 'none', stroke: C.c2, 'stroke-width': 1.15, ...LJ, class: 'wm-a' }],
    ['circle', { cx: BX, cy: BY, r: 0.85, fill: C.c2, class: 'wm-a' }],
  ]
}
