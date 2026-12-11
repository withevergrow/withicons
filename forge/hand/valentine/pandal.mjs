// forge/hand/valentine/pandal.mjs — a festive pandal: two pink tiered roofs with a gold finial, a scalloped cream valance,
// two gold pillars on a chocolate step and a red draped swag (plate A, it sways); the generated one was a tangled gazebo.
import { C, heartD } from '../../styles/_valentine-core.mjs'

const G = 'url(#wg-valentine-pandal-0)'
const LJ = { 'stroke-linejoin': 'round', 'stroke-linecap': 'round' }
const rim = (d, cls = 'wm-k') => ['path', { d, fill: 'none', stroke: C.c4, 'stroke-width': 1.82, ...LJ, class: cls }]
const ink = (d, fill, cls = 'wm-k', w = 0.72) => ['path', { d, fill, stroke: C.ink, 'stroke-width': w, ...LJ, class: cls }]
const f = v => Math.round(v * 100) / 100

const TOP = 'M11.4 3.9C11.7 3.6 12.3 3.6 12.6 3.9L16.6 7.4H7.4Z'
const ROOF = 'M7 7.2H17L20.9 10.6H3.1Z'
// valance: a band under the roof with eight scallops along its bottom edge
const VX0 = 3.6, VX1 = 20.4, N = 8, SW = (VX1 - VX0) / N, SR = f(SW / 2)
let VAL = `M${VX0} 10.4H${VX1}V11.4`
for (let i = N - 1; i >= 0; i--) VAL += `A${SR} ${SR} 0 0 1 ${f(VX0 + i * SW)} 11.4`
VAL += 'Z'
const PILLARS = 'M5 11.8H6.8V19.8H5Z M17.2 11.8H19V19.8H17.2Z'
const STEP = 'M3 19.6H21A0.6 0.6 0 0 1 21.6 20.2V21.5H2.4V20.2A0.6 0.6 0 0 1 3 19.6Z'
const DRAPE = 'M6.8 12.2C8.4 15.6 15.6 15.6 17.2 12.2C16.4 16.4 14.4 17.6 12 17.6C9.6 17.6 7.6 16.4 6.8 12.2Z'

export default function render() {
  return [
    ['defs', {}, [
      ['linearGradient', { id: 'wg-valentine-pandal-0', x1: 10, y1: 3.5, x2: 12, y2: 10.6, gradientUnits: 'userSpaceOnUse' }, [
        ['stop', { offset: 0, 'stop-color': C.c1 }],
        ['stop', { offset: 0.4, 'stop-color': C.c1 }],
        ['stop', { offset: 1, 'stop-color': C.c2 }],
      ]],
    ]],
    rim('M12 2.2V3.8'), rim(TOP), rim(ROOF), rim(VAL), rim(PILLARS), rim(STEP), rim(DRAPE, 'wm-a'),
    ['path', { d: heartD(4, 4.4, 1.15), fill: C.c2, stroke: C.ink, 'stroke-width': 0.45, 'stroke-linejoin': 'round', class: 'wm-deco' }],
    ['path', { d: heartD(20, 4.4, 1.15), fill: C.c2, stroke: C.ink, 'stroke-width': 0.45, 'stroke-linejoin': 'round', class: 'wm-deco' }],
    // pillars and step
    ink(PILLARS, C.tint),
    ['path', { d: 'M6.25 12.4V19.2M18.45 12.4V19.2', fill: 'none', stroke: C.c3, 'stroke-width': 0.5, 'stroke-linecap': 'round', 'stroke-opacity': 0.45, class: 'wm-shadow' }],
    ink(STEP, C.c3),
    // swag (plate A)
    ink(DRAPE, C.c2, 'wm-a'),
    ['path', { d: 'M9.4 15.6C10.9 16.3 13.1 16.3 14.6 15.6', fill: 'none', stroke: C.shadow, 'stroke-width': 0.55, 'stroke-linecap': 'round', 'stroke-opacity': 0.7, class: 'wm-a' }],
    ['circle', { cx: 12, cy: 17.6, r: 0.75, fill: C.tint, stroke: C.ink, 'stroke-width': 0.5, class: 'wm-a' }],
    // roofs, finial, valance
    ['path', { d: 'M12 2.2V3.8', fill: 'none', stroke: C.ink, 'stroke-width': 0.6, 'stroke-linecap': 'round', class: 'wm-k' }],
    ['circle', { cx: 12, cy: 2.2, r: 0.75, fill: C.tint, stroke: C.ink, 'stroke-width': 0.5, class: 'wm-k' }],
    ink(ROOF, G),
    ink(TOP, G),
    ink(VAL, C.c4),
    ['path', { d: 'M8.4 8.4H11.4M10.6 6.2L11.8 5.1', fill: 'none', stroke: C.shine, 'stroke-width': 0.6, 'stroke-linecap': 'round', 'stroke-opacity': 0.85, class: 'wm-shine' }],
  ]
}
