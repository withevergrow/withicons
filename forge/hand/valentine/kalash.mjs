// forge/hand/valentine/kalash.mjs — a round-bellied gold kalash with a narrow neck, flared rim and red band, four green
// mango leaves fanning out (plate A, they sway) and a brown coconut with a red tilak on top; the generated one was a squashed bowl.
import { C, heartD } from '../../styles/_valentine-core.mjs'

const G = 'url(#wg-valentine-kalash-0)'
const LJ = { 'stroke-linejoin': 'round', 'stroke-linecap': 'round' }
const rim = (d, cls = 'wm-k') => ['path', { d, fill: 'none', stroke: C.c4, 'stroke-width': 1.82, ...LJ, class: cls }]
const ink = (d, fill, cls = 'wm-k', w = 0.72) => ['path', { d, fill, stroke: C.ink, 'stroke-width': w, ...LJ, class: cls }]
const f = v => Math.round(v * 100) / 100

// a pointed mango leaf from base (bx, by) along angle t (degrees), length L, half-width w
function leaf(bx, by, t, L, w) {
  const a = t * Math.PI / 180, ux = Math.cos(a), uy = Math.sin(a), nx = -uy, ny = ux
  const tx = bx + ux * L, ty = by + uy * L, mx = bx + ux * L * 0.45, my = by + uy * L * 0.45
  const P = (x, y) => `${f(x)} ${f(y)}`
  return {
    d: `M${P(bx, by)}Q${P(mx + nx * w * 2, my + ny * w * 2)} ${P(tx, ty)}Q${P(mx - nx * w * 2, my - ny * w * 2)} ${P(bx, by)}Z`,
    vein: `M${P(bx + ux * 0.8, by + uy * 0.8)}L${P(bx + ux * L * 0.78, by + uy * L * 0.78)}`,
  }
}
const LEAVES = [leaf(10.6, 9.6, -160, 6, 1.05), leaf(11, 9.2, -128, 5.6, 1.05), leaf(13, 9.2, -52, 5.6, 1.05), leaf(13.4, 9.6, -20, 6, 1.05)]
const LEAF_D = LEAVES.map(l => l.d).join(' ')
const BELLY = 'M9.4 11.9A4.9 4.9 0 1 0 14.6 11.9Z'
const NECK = 'M9.7 10.2H14.3V12.6H9.7Z'
const LIP = 'M8.9 9.1H15.1A0.75 0.75 0 0 1 15.1 10.6H8.9A0.75 0.75 0 0 1 8.9 9.1Z'
const FOOT = 'M9.8 19.9H14.2L14.8 21.5H9.2Z'
const BAND = 'M7.46 14.2H16.54A4.9 4.9 0 0 1 16.89 15.7H7.11A4.9 4.9 0 0 1 7.46 14.2Z'
const COCO = 'M12 3.6C13.8 3.6 14.9 5.2 14.9 6.9C14.9 8.4 13.8 9.2 12 9.2C10.2 9.2 9.1 8.4 9.1 6.9C9.1 5.2 10.2 3.6 12 3.6Z'
const TUFT = 'M11.2 4L11.4 2.3L12 3.5L12.6 2.3L12.8 4Z'

export default function render() {
  return [
    ['defs', {}, [
      ['linearGradient', { id: 'wg-valentine-kalash-0', x1: 10, y1: 9, x2: 14, y2: 21.5, gradientUnits: 'userSpaceOnUse' }, [
        ['stop', { offset: 0, 'stop-color': C.tint }],
        ['stop', { offset: 0.45, 'stop-color': C.tint }],
        ['stop', { offset: 1, 'stop-color': C.c3 }],
      ]],
    ]],
    rim(LEAF_D, 'wm-a'), rim(TUFT), rim(COCO), rim(FOOT), rim(BELLY), rim(LIP),
    ['path', { d: heartD(20.5, 14.8, 1.15), fill: C.c2, stroke: C.ink, 'stroke-width': 0.45, 'stroke-linejoin': 'round', class: 'wm-deco' }],
    // mango leaves (plate A)
    ink(LEAF_D, C.accent, 'wm-a'),
    ['path', { d: LEAVES.map(l => l.vein).join(''), fill: 'none', stroke: C.ink, 'stroke-width': 0.45, 'stroke-linecap': 'round', 'stroke-opacity': 0.6, class: 'wm-a' }],
    // coconut
    ink(TUFT, C.c3, 'wm-k', 0.5),
    ink(COCO, C.c3),
    ['circle', { cx: 12, cy: 6.9, r: 0.6, fill: C.c2, class: 'wm-k' }],
    ['path', { d: 'M10.1 6.6C10.2 5.6 10.7 4.8 11.4 4.5', fill: 'none', stroke: C.shine, 'stroke-width': 0.6, 'stroke-linecap': 'round', 'stroke-opacity': 0.7, class: 'wm-shine' }],
    // pot
    ink(FOOT, C.c3, 'wm-k', 0.6),
    ink(NECK, G),
    ink(BELLY, G),
    ink(BAND, C.c2, 'wm-k', 0.5),
    ['path', { d: 'M8.6 14.95h.01M10.4 14.95h.01M12.2 14.95h.01M14 14.95h.01M15.8 14.95h.01', fill: 'none', stroke: C.c4, 'stroke-width': 0.6, 'stroke-linecap': 'round', class: 'wm-k' }],
    ink(LIP, G),
    ['path', { d: 'M16.4 17.4C15.8 18.9 14.4 20 12.6 20.3', fill: 'none', stroke: C.shadow, 'stroke-width': 0.8, 'stroke-linecap': 'round', 'stroke-opacity': 0.45, class: 'wm-shadow' }],
    ['path', { d: 'M8 17.2C7.9 16.8 7.85 16.5 7.85 16.2M8.5 13.2C8.9 12.7 9.4 12.4 9.8 12.3', fill: 'none', stroke: C.shine, 'stroke-width': 0.8, 'stroke-linecap': 'round', 'stroke-opacity': 0.9, class: 'wm-shine' }],
  ]
}
