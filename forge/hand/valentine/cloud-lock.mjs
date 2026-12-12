// forge/hand/valentine/cloud-lock.mjs — a soft cream cloud with a red padlock badge (plate S) and chocolate shackle (plate A) sitting clear of it in the lower right behind a cream gap; the generated lock was jammed into the cloud's edge.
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

// the library's cloud (three arcs on a flat base), scaled by s and moved by dx, dy
const cloud = (s, dx, dy) => {
  const P = (x, y) => `${r2(x * s + dx)} ${r2(y * s + dy)}`, R = r => r2(r * s)
  return `M${P(7, 19)}A${R(4.5)} ${R(4.5)} 0 0 1 ${P(6.2, 10.1)}A${R(6.2)} ${R(6.2)} 0 0 1 ${P(18.1, 10.6)}A${R(4.25)} ${R(4.25)} 0 0 1 ${P(17.25, 19)}Z`
}
const CLOUD_D = cloud(0.86, -0.6, -2.15)
const LOCK = 'M14.25 14.25H20.75A1.25 1.25 0 0 1 22 15.5V20.5A1.25 1.25 0 0 1 20.75 21.75H14.25A1.25 1.25 0 0 1 13 20.5V15.5A1.25 1.25 0 0 1 14.25 14.25Z'
const SHACKLE = 'M15.25 14.25V12.5A2.25 2.25 0 0 1 19.75 12.5V14.25'
const G = 'url(#wg-valentine-cloud-lock-0)'

export default function render() {
  return [
    ['defs', {}, [lin('wg-valentine-cloud-lock-0', 15, 14, 19, 21.75)]],
    halo(CLOUD_D),
    heart(4, 19, 1.35),
    body(CLOUD_D, C.c4),
    shade('M18.3 8.9A3.4 3.4 0 0 1 14.6 14.15H7.5C8.4 14.5 14 14.5 14.8 14.55A3.6 3.6 0 0 0 18.3 8.9Z', 0.35),
    shine('M4.3 11.6A2.6 2.6 0 0 1 5.6 8.6'),
    tubeHalo(SHACKLE, 1.2, 'wm-a'),
    ['path', { d: LOCK, fill: C.c4, stroke: C.c4, 'stroke-width': 2.8, 'stroke-linejoin': 'round', class: 'wm-s' }],
    ...tube(SHACKLE, 1.2, C.c3, 'wm-a'),
    body(LOCK, G, 'wm-s'),
    shade('M21.6 15.6V20.5A1 1 0 0 1 20.6 21.4H14.4C15 21.1 20.4 21.1 20.8 20.8C21.1 20.5 21.2 20.2 21.2 19.8V15.6Z', 0.55, 'wm-s'),
    ['path', { d: heartD(17.5, 17.75, 1.25), fill: C.c4, stroke: C.ink, 'stroke-width': 0.45, 'stroke-linejoin': 'round', class: 'wm-s' }],
    shine('M14 15.6V17.6', 'wm-shine'),
  ]
}
