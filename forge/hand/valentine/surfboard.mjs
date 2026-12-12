// forge/hand/valentine/surfboard.mjs — a rosy surfboard on the diagonal with a pointed nose, a chocolate centre stringer broken by a cream heart decal and three tail fins (plate A); the generated plain pill read as a baguette.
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

// local board space: x along the board (tail -10.4 .. nose 11), y across; turned -45deg about 12,12
const P = (x, y) => {
  const yb = y, c = Math.SQRT1_2
  return `${r2(12 + (x + yb) * c)} ${r2(12 + (yb - x) * c)}`
}
const path = segs => segs.map(([k, ...v]) => {
  const pts = []
  for (let i = 0; i < v.length; i += 2) pts.push(P(v[i], v[i + 1]))
  return k + pts.join(' ')
}).join('') + 'Z'
const BOARD = path([['M', 11, 0], ['C', 8, -2.3, 4.2, -3.25, 0, -3.25], ['C', -5.2, -3.25, -10.4, -2.7, -10.4, 0], ['C', -10.4, 2.7, -5.2, 3.25, 0, 3.25], ['C', 4.2, 3.25, 8, 2.3, 11, 0]])
const RAIL = path([['M', 10.2, 0.45], ['C', 7.4, 2.2, 3.9, 2.8, 0, 2.8], ['C', -5, 2.8, -9.6, 2.4, -9.95, 0.6], ['C', -9.6, 2.9, -5, 3.25, 0, 3.25], ['C', 4.2, 3.25, 8, 2.3, 10.2, 0.45]])
const fin = (x, y) => path([['M', x, y], ['C', x - 0.6, y - 0.6, x - 1.5, y - 0.6, x - 1.9, y], ['C', x - 1.5, y + 0.6, x - 0.6, y + 0.6, x, y]])
const FINS = fin(-7.1, 0) + fin(-5.5, -1.35) + fin(-5.5, 1.35)
const STRINGER = `M${P(9.8, 0)}L${P(5.6, 0)}M${P(3.4, 0)}L${P(-3.2, 0)}`
const [hx, hy] = P(4.5, 0).split(' ').map(Number)
const G = 'url(#wg-valentine-surfboard-0)'

export default function render() {
  return [
    ['defs', {}, [lin('wg-valentine-surfboard-0', 7, 7, 15, 17)]],
    halo(BOARD),
    heart(5, 5.5, 1.4),
    heart(19.5, 17.5, 1.2),
    body(BOARD, G),
    shade(RAIL, 0.55),
    ['path', { d: heartD(hx, hy, 1.15), fill: C.c4, stroke: C.ink, 'stroke-width': 0.4, 'stroke-linejoin': 'round', class: 'wm-k' }],
    ['path', { d: STRINGER, fill: 'none', stroke: C.c3, 'stroke-width': 0.75, 'stroke-linecap': 'round', class: 'wm-k' }],
    body(FINS, C.c3, 'wm-a', 0.45),
    body(BOARD, 'none'),
    shine(`M${P(2.6, -1.95)}C${P(0.5, -2.2)} ${P(-1.8, -2.2)} ${P(-3.6, -2.05)}`),
  ]
}
