// forge/hand/valentine/lasso.mjs — a pink rope lasso: a big open loop with twist bands, a gold honda knot where it closes and
// a rope tail trailing down to a frayed end; the generated one was a loose loop with an arrowhead that read as a speech swirl.
import { C, heartD } from '../../styles/_valentine-core.mjs'

const G = 'url(#wg-valentine-lasso-0)'
const LJ = { 'stroke-linejoin': 'round', 'stroke-linecap': 'round' }
const f = v => Math.round(v * 100) / 100
const W = 2 // rope thickness

// loop: an ellipse closed at the knot K (its lower left)
const E = { cx: 12.6, cy: 8.5, rx: 8.4, ry: 5.2 }
const at = deg => { const a = deg * Math.PI / 180; return [f(E.cx + Math.cos(a) * E.rx), f(E.cy + Math.sin(a) * E.ry)] }
const K = at(118), K2 = at(-62)
const LOOP = `M${K[0]} ${K[1]}A${E.rx} ${E.ry} 0 0 1 ${K2[0]} ${K2[1]}A${E.rx} ${E.ry} 0 0 1 ${K[0]} ${K[1]}`
const TAIL = `M${K[0]} ${K[1]}C${f(K[0] + 0.6)} 16.4 12 16.6 14.2 17.6C15.9 18.4 16.7 19.4 17.1 20.6`
const FRAY = 'M17.1 20.6L16.6 21.7M17.1 20.6L17.6 21.8M17.1 20.6L18.3 21.4'
const rope = (d, cls = 'wm-k') => [
  ['path', { d, fill: 'none', stroke: C.ink, 'stroke-width': W + 0.72, ...LJ, class: cls }],
  ['path', { d, fill: 'none', stroke: G, 'stroke-width': W - 0.72, ...LJ, class: cls }],
  ['path', { d, fill: 'none', stroke: C.c2, 'stroke-width': W - 0.72, 'stroke-dasharray': '0.45 1.2', class: cls }],
]
const disc = (x, y, r) => `M${f(x - r)} ${f(y)}a${r} ${r} 0 1 0 ${f(2 * r)} 0a${r} ${r} 0 1 0 ${f(-2 * r)} 0Z`

export default function render() {
  return [
    ['defs', {}, [
      ['linearGradient', { id: 'wg-valentine-lasso-0', x1: 10, y1: 3, x2: 14, y2: 21, gradientUnits: 'userSpaceOnUse' }, [
        ['stop', { offset: 0, 'stop-color': C.c1 }],
        ['stop', { offset: 0.5, 'stop-color': C.c1 }],
        ['stop', { offset: 1, 'stop-color': C.c2 }],
      ]],
    ]],
    ['path', { d: LOOP + TAIL, fill: 'none', stroke: C.c4, 'stroke-width': W + 1.82, ...LJ, class: 'wm-k' }],
    ['path', { d: FRAY, fill: 'none', stroke: C.c4, 'stroke-width': 1.9, ...LJ, class: 'wm-k' }],
    ['path', { d: disc(K[0], K[1], 1.55), fill: C.c4, class: 'wm-k' }],
    ['path', { d: heartD(20.6, 16.2, 1.2), fill: C.c2, stroke: C.ink, 'stroke-width': 0.45, 'stroke-linejoin': 'round', class: 'wm-deco' }],
    ['path', { d: FRAY, fill: 'none', stroke: C.ink, 'stroke-width': 0.8, ...LJ, class: 'wm-k' }],
    ...rope(TAIL),
    ...rope(LOOP),
    ['path', { d: `M${at(200)[0]} ${at(200)[1]}A${E.rx} ${E.ry} 0 0 1 ${at(245)[0]} ${at(245)[1]}`, fill: 'none', stroke: C.shine, 'stroke-width': 0.45, 'stroke-linecap': 'round', 'stroke-opacity': 0.9, class: 'wm-shine' }],
    // honda knot
    ['path', { d: disc(K[0], K[1], 1.2), fill: C.tint, stroke: C.ink, 'stroke-width': 0.72, class: 'wm-k' }],
    ['path', { d: `M${f(K[0] - 0.55)} ${f(K[1] - 0.45)}L${f(K[0] + 0.55)} ${f(K[1] + 0.45)}`, fill: 'none', stroke: C.c3, 'stroke-width': 0.45, 'stroke-linecap': 'round', class: 'wm-k' }],
  ]
}
