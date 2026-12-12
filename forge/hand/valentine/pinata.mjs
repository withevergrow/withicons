// forge/hand/valentine/pinata.mjs — a chunky rosy donkey piñata (long ears, snout, two legs, tasselled tail) with gold and cream paper fringe bands, hanging from a chocolate rope (plate A, it sways); the generated one was a thin outlined box.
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

const G = 'url(#wg-valentine-pinata-0)'
const BODY = 'M4.75 9H12.25V5.5C12.25 4.1 13.35 3.25 14.75 3.25H19C20.35 3.25 21.25 4.25 21.25 5.5C21.25 6.75 20.35 7.75 19 7.75H16.5V12.75C16.5 14 15.75 15 14.25 15H4.75C3.5 15 2.75 14 2.75 12.75V11C2.75 9.75 3.5 9 4.75 9Z'
const LEGS = 'M4.25 14.5H7V19.75A1 1 0 0 1 6 20.75H5.25A1 1 0 0 1 4.25 19.75Z M11.75 14.5H14.5V19.75A1 1 0 0 1 13.5 20.75H12.75A1 1 0 0 1 11.75 19.75Z'
const EAR1 = 'M13.25 3.6C12.6 2.4 12.7 1.1 13.4 0.9C14.2 1.1 14.8 2.3 14.9 3.4Z'
const EAR2 = 'M15 3.4C14.8 2.1 15.3 0.9 16.1 0.85C16.7 1.2 16.85 2.4 16.6 3.5Z'
const ROPE = 'M8.75 9V1.25'
const TAIL = 'M2.9 10.6C1.6 10.7 1.2 11.9 1.4 13.25'
// a paper fringe band: straight top, scalloped bottom
const band = (x0, x1, y0, y1) => {
  const n = Math.round((x1 - x0) / 1.3), w = (x1 - x0) / n, r = r2(w / 2)
  let d = `M${x0} ${y0}H${x1}V${y1}`
  for (let i = 0; i < n; i++) d += `A${r} ${r} 0 0 1 ${r2(x1 - (i + 1) * w)} ${y1}`
  return d + 'Z'
}
const B1 = band(2.75, 16.5, 10.6, 11.9)
const B2 = band(2.75, 16.5, 12.7, 13.9)
const B3 = band(12.25, 16.5, 7.75, 8.75)

export default function render() {
  return [
    ['defs', {}, [lin('wg-valentine-pinata-0', 8, 3, 13, 20.75)]],
    tubeHalo(ROPE, 1.2, 'wm-a'),
    tubeHalo(TAIL, 1, 'wm-k'),
    halo(EAR1), halo(EAR2), halo(LEGS), halo(BODY),
    heart(19.5, 12.5, 1.4),
    heart(4.25, 4.5, 1.1),
    ...tube(ROPE, 1.2, C.c3, 'wm-a'),
    ...tube(TAIL, 1, C.tint),
    body(EAR1, C.c2),
    body(LEGS, G),
    shade('M6.6 15V19.75A.75 .75 0 0 1 6 20.4H5.4C6 20.1 6.1 19.6 6.1 19.2V15Z M14.1 15V19.75A.75 .75 0 0 1 13.5 20.4H12.9C13.5 20.1 13.6 19.6 13.6 19.2V15Z', 0.45),
    body(EAR2, G),
    ['path', { d: 'M15.55 3.2C15.5 2.4 15.7 1.7 16 1.5', fill: 'none', stroke: C.c4, 'stroke-width': 0.6, 'stroke-linecap': 'round', class: 'wm-k' }],
    body(BODY, G),
    ['path', { d: B1, fill: C.tint, class: 'wm-k' }],
    ['path', { d: B2, fill: C.c4, class: 'wm-k' }],
    ['path', { d: B3, fill: C.c4, class: 'wm-k' }],
    shade('M16.1 12.5V12.75C16.1 13.8 15.4 14.6 14.25 14.6H4.75C4 14.6 3.5 14.3 3.2 13.8C3.7 14.1 4.2 14.15 4.75 14.15H14.25C15.2 14.15 15.8 13.5 16.1 12.5Z', 0.55),
    body(BODY, 'none'),
    ['circle', { cx: 18, cy: 5.1, r: 0.6, fill: C.ink, class: 'wm-k' }],
    ['circle', { cx: 20.5, cy: 5.9, r: 0.35, fill: C.ink, class: 'wm-k' }],
    shine('M13.4 6.4V5.4C13.4 4.8 13.8 4.4 14.4 4.4'),
    shine('M3.9 10.2C4.1 9.95 4.4 9.85 4.8 9.85H7.4'),
  ]
}
