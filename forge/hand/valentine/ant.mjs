// forge/hand/valentine/ant.mjs — a top-down rosy ant marching right: three clearly separate round segments (abdomen, thorax, head), six bent chocolate legs from the thorax and two elbowed antennae (plate A, they twitch); the generated one read as a spider.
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

const G = 'url(#wg-valentine-ant-0)'
const ABD = 'M2.25 12A4.25 3.6 0 1 0 10.75 12A4.25 3.6 0 1 0 2.25 12Z'
const THX = 'M11.4 12A1.95 2 0 1 0 15.3 12A1.95 2 0 1 0 11.4 12Z'
const HEAD = 'M15.95 12A2.45 2.45 0 1 0 20.85 12A2.45 2.45 0 1 0 15.95 12Z'
const LEGS = [
  'M14.25 11L15.9 8.1L16 5.6', 'M13.35 10.6L12.9 7.4L11.3 5.25', 'M12.5 11L10.4 8.5L7.9 7.1',
  'M14.25 13L15.9 15.9L16 18.4', 'M13.35 13.4L12.9 16.6L11.3 18.75', 'M12.5 13L10.4 15.5L7.9 16.9',
].join('')
const ANT = 'M19.6 10L20.1 7.4L22.2 6.1M19.6 14L20.1 16.6L22.2 17.9'

export default function render() {
  return [
    ['defs', {}, [lin('wg-valentine-ant-0', 6, 8, 12, 17)]],
    tubeHalo(LEGS, 1.05),
    tubeHalo(ANT, 0.95, 'wm-a'),
    halo(ABD), halo(THX), halo(HEAD),
    heart(3.75, 4.5, 1.35),
    heart(4.5, 19.5, 1.05),
    ...tube(LEGS, 1.05, C.c3),
    ...tube(ANT, 0.95, C.c3, 'wm-a'),
    ['circle', { cx: 22.2, cy: 6.1, r: 0.6, fill: C.c2, stroke: C.ink, 'stroke-width': 0.45, class: 'wm-a' }],
    ['circle', { cx: 22.2, cy: 17.9, r: 0.6, fill: C.c2, stroke: C.ink, 'stroke-width': 0.45, class: 'wm-a' }],
    body(ABD, G),
    shade('M10.3 12.6C9.9 14.4 8.4 15.6 6.5 15.6C5.3 15.6 4.2 15.1 3.5 14.3C4.3 14.8 5.3 15.1 6.5 15.1C8.4 15.1 9.8 14.1 10.3 12.6Z', 0.6),
    body(THX, G),
    body(HEAD, G),
    shade('M20.4 12.9C20.1 14 19.2 14.6 18.3 14.6C17.7 14.6 17.2 14.4 16.8 14.1C17.5 14.3 18.2 14.2 18.8 13.9C19.5 13.6 20 13.3 20.4 12.9Z', 0.6),
    shine('M3.4 11.1C3.6 10 4.4 9.2 5.4 8.9'),
    dot(12.6, 11.2, 0.4),
    dot(17.4, 10.9, 0.5),
  ]
}
