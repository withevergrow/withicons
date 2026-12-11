// forge/hand/valentine/forklift.mjs — a side-view forklift: a rosy cab with a cream window over a low chassis, two chocolate
// wheels with cream hubs, a bold chocolate mast and the forks lifting a pallet with a cream heart parcel (plate A);
// the generated one merged a thin mast, cab and wheels into a blob.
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
const G = 'url(#wg-valentine-forklift-0)'
const CAB = 'M3 12.7A1.2 1.2 0 0 1 4.2 11.5H4.6V5.9A1.5 1.5 0 0 1 6.1 4.4H9.7A1.5 1.5 0 0 1 11.15 5.5L12.75 11.5H12.9A1 1 0 0 1 13.9 12.5V16.3A1.2 1.2 0 0 1 12.7 17.5H4.2A1.2 1.2 0 0 1 3 16.3Z'
const WIN = 'M6.75 6.2H9.3A0.6 0.6 0 0 1 9.88 6.65L11 10.75H6.2V6.75A0.55 0.55 0 0 1 6.75 6.2Z'
const MAST = 'M15.6 3.2V19.4'
const FORK = 'M15.6 15.15H21.9'
const PALLET = 'M16.6 13.1H21.9V14.4H16.6Z'
const BOX = 'M17.6 7.4H20.8A0.7 0.7 0 0 1 21.5 8.1V13.1H16.9V8.1A0.7 0.7 0 0 1 17.6 7.4Z'
const W = [[6.2, 18.4], [11.4, 18.4]]

export default function render() {
  return [
    ['defs', {}, [lin('wg-valentine-forklift-0', 7, 4.4, 10, 17.5)]],
    tubeHalo(MAST, 2), halo(CAB), ...W.map(([x, y]) => halo(circ(x, y, 2.3))),
    tubeHalo(FORK, 1.3, 'wm-a'), halo(PALLET, 'wm-a'), halo(BOX, 'wm-a'),
    heart(19.5, 3.9, 1.25),
    ...tube(MAST, 2, C.c3),
    line('M15.6 4.6V18', 0.5, C.shine, 'wm-shine', 0.5),
    body(CAB, G),
    shade('M13.5 13V16.3A0.8 0.8 0 0 1 12.7 17.1H5V16.6H12.6A0.4 0.4 0 0 0 13 16.2V13Z', 0.5),
    body(WIN, C.c4, 'wm-k', 0.6),
    line('M7.1 9.6L8.6 7.2', 0.65, C.edge, 'wm-k'),
    shine('M3.95 15.6V12.9A0.6 0.6 0 0 1 4.55 12.3'),
    line('M13.9 13.4H15', 0.9, C.ink, 'wm-k'),
    ...W.flatMap(([x, y]) => [
      ['circle', { cx: x, cy: y, r: 2.3, fill: C.c3, stroke: C.ink, 'stroke-width': 0.72, class: 'wm-k' }],
      ['circle', { cx: x, cy: y, r: 0.95, fill: C.c4, stroke: C.ink, 'stroke-width': 0.5, class: 'wm-k' }],
    ]),
    // the lifted load (plate A): forks, pallet, parcel
    ...tube(FORK, 1.3, C.c3, 'wm-a'),
    body(PALLET, C.c3, 'wm-a', 0.6),
    body(BOX, C.c4, 'wm-a', 0.6),
    ['path', { d: heartD(19.2, 10.35, 1.25), fill: C.c2, stroke: C.ink, 'stroke-width': 0.4, 'stroke-linejoin': 'round', class: 'wm-a' }],
  ]
}
