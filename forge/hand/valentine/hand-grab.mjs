// forge/hand/valentine/hand-grab.mjs — a grabbing hand: four rosy fingers curled over with round knuckle tops and folded tips,
// a thumb wrapped in from the left and a wrist below; the generated mitt with slits read as a glove or a bread loaf.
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
const G = 'url(#wg-valentine-hand-grab-0)'
const F = [[4.6, 7.8, 7.2], [7.8, 11, 5.6], [11, 14.2, 5.6], [14.2, 17.4, 6.8]]
const fin = ([a, b, t]) => { const r = r2((b - a) / 2); return `M${a} 13.6V${r2(t + r)}A${r} ${r} 0 0 1 ${b} ${r2(t + r)}V13.6A${r} ${r} 0 0 1 ${a} 13.6Z` }
const FINGERS = F.map(fin)
// the curled finger tips, tucked down over the palm
const TIPS = F.map(([a, b]) => `M${r2(a + 0.45)} 11.6A1.15 1.15 0 0 1 ${r2(a + 1.6)} 10.45H${r2(b - 1.6)}A1.15 1.15 0 0 1 ${r2(b - 0.45)} 11.6V13.3A1.6 1.6 0 0 1 ${r2(b - 2.05)} 14.9H${r2(a + 2.05)}A1.6 1.6 0 0 1 ${r2(a + 0.45)} 13.3Z`)
const PALM = 'M4.6 11.5H19.4V16.4C19.4 19.3 17.2 21.5 14.3 21.5H9.7C6.8 21.5 4.6 19.3 4.6 16.4Z'
const THUMB = 'M2.4 13.6C1.9 12.3 3 11.1 4.4 11.5C5.4 11.8 6 12.6 6.4 13.5L8.2 17C8.7 18.2 7.1 19.1 6.2 18Z'

export default function render() {
  return [
    ['defs', {}, [lin('wg-valentine-hand-grab-0', 10, 5, 14, 21.5)]],
    halo(PALM), ...FINGERS.map(d => halo(d)), halo(THUMB),
    heart(20.6, 5.4, 1.4),
    body(PALM, G),
    shade('M19 12V16.4C19 19 17 21.1 14.3 21.1H11.5V20.6H14.2C16.7 20.6 18.5 18.7 18.5 16.3V12Z', 0.5),
    ...FINGERS.map(d => body(d, G, 'wm-k', 0.68)),
    ...TIPS.map(d => body(d, G, 'wm-k', 0.6)),
    line(F.map(([a, b, t]) => `M${r2(a + 0.8)} ${r2(t + 2.4)}V${r2(t + 1.5)}`).join(''), 0.65, C.shine, 'wm-shine', 0.9),
    line(F.map(([a, b]) => `M${r2(a + 1.25)} 11.35H${r2(b - 1.5)}`).join(''), 0.5, C.shine, 'wm-shine', 0.8),
    body(THUMB, G),
    line('M3.3 12.5C3.8 12.4 4.3 12.6 4.7 13.1', 0.55, C.shine, 'wm-shine', 0.9),
  ]
}
