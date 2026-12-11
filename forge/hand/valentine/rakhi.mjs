// forge/hand/valentine/rakhi.mjs — a rakhi: a red thread across with a gold bead and tassel hanging at each end and a big
// pink eight-petal flower in the middle, gold centre and red jewel (plate S twinkles); the generated one read as a cog.
import { C, heartD } from '../../styles/_valentine-core.mjs'

const G = 'url(#wg-valentine-rakhi-0)'
const LJ = { 'stroke-linejoin': 'round', 'stroke-linecap': 'round' }
const f = v => Math.round(v * 100) / 100
const disc = (x, y, r) => `M${f(x - r)} ${f(y)}a${r} ${r} 0 1 0 ${f(2 * r)} 0a${r} ${r} 0 1 0 ${f(-2 * r)} 0Z`

const CX = 12, CY = 11
const THREAD = 'M3 12.2C6 10.6 9 10.6 12 11C15 10.6 18 10.6 21 12.2'
const PETALS = Array.from({ length: 8 }, (_, i) => {
  const a = (i * 45 + 22.5) * Math.PI / 180
  return disc(CX + Math.cos(a) * 3.35, CY + Math.sin(a) * 3.35, 1.75)
})
const TASSEL = x => `M${f(x - 0.55)} 14.2H${f(x + 0.55)}L${f(x + 1.25)} 18.6C${f(x + 0.6)} 19.1 ${f(x - 0.6)} 19.1 ${f(x - 1.25)} 18.6Z`
const TASSELS = TASSEL(3) + ' ' + TASSEL(21)
const BEADS = disc(3, 13.25, 1) + ' ' + disc(21, 13.25, 1)

export default function render() {
  return [
    ['defs', {}, [
      ['linearGradient', { id: 'wg-valentine-rakhi-0', x1: 10, y1: 6, x2: 14, y2: 16, gradientUnits: 'userSpaceOnUse' }, [
        ['stop', { offset: 0, 'stop-color': C.c1 }],
        ['stop', { offset: 0.4, 'stop-color': C.c1 }],
        ['stop', { offset: 1, 'stop-color': C.c2 }],
      ]],
    ]],
    ['path', { d: THREAD, fill: 'none', stroke: C.c4, 'stroke-width': 3.2, ...LJ, class: 'wm-k' }],
    ['path', { d: TASSELS + ' ' + BEADS, fill: 'none', stroke: C.c4, 'stroke-width': 1.82, ...LJ, class: 'wm-k' }],
    ['path', { d: PETALS.join(' '), fill: 'none', stroke: C.c4, 'stroke-width': 1.82, ...LJ, class: 'wm-k' }],
    ['path', { d: heartD(20.4, 4.4, 1.2), fill: C.c2, stroke: C.ink, 'stroke-width': 0.45, 'stroke-linejoin': 'round', class: 'wm-deco' }],
    ['path', { d: heartD(4, 5.6, 0.9, -12), fill: C.c2, stroke: C.ink, 'stroke-width': 0.45, 'stroke-linejoin': 'round', class: 'wm-deco' }],
    // thread, tassels and beads
    ['path', { d: THREAD, fill: 'none', stroke: C.ink, 'stroke-width': 2.1, ...LJ, class: 'wm-k' }],
    ['path', { d: THREAD, fill: 'none', stroke: C.c2, 'stroke-width': 0.8, ...LJ, class: 'wm-k' }],
    ['path', { d: TASSELS, fill: C.c2, stroke: C.ink, 'stroke-width': 0.6, ...LJ, class: 'wm-k' }],
    ['path', { d: 'M2.6 15.4V18.3M3.4 15.4V18.3M20.6 15.4V18.3M21.4 15.4V18.3', fill: 'none', stroke: C.shadow, 'stroke-width': 0.4, 'stroke-linecap': 'round', 'stroke-opacity': 0.8, class: 'wm-shadow' }],
    ['path', { d: BEADS, fill: C.tint, stroke: C.ink, 'stroke-width': 0.6, class: 'wm-k' }],
    // flower: eight petals, a gold centre
    ...PETALS.map(d => ['path', { d, fill: G, stroke: C.ink, 'stroke-width': 0.72, ...LJ, class: 'wm-k' }]),
    ['path', { d: disc(CX, CY, 2.55), fill: C.tint, stroke: C.ink, 'stroke-width': 0.72, class: 'wm-k' }],
    ['path', { d: Array.from({ length: 8 }, (_, i) => { const a = i * Math.PI / 4; return `M${f(CX + Math.cos(a) * 1.95)} ${f(CY + Math.sin(a) * 1.95)}h.01` }).join(''), fill: 'none', stroke: C.c3, 'stroke-width': 0.45, 'stroke-linecap': 'round', class: 'wm-k' }],
    ['path', { d: 'M8.6 8.3C8.9 7.6 9.4 7.1 10.1 6.8', fill: 'none', stroke: C.shine, 'stroke-width': 0.6, 'stroke-linecap': 'round', 'stroke-opacity': 0.9, class: 'wm-shine' }],
    // jewel (plate S)
    ['path', { d: disc(CX, CY, 1.2), fill: C.c2, stroke: C.ink, 'stroke-width': 0.5, class: 'wm-s' }],
    ['circle', { cx: 11.6, cy: 10.6, r: 0.38, fill: C.shine, class: 'wm-s' }],
  ]
}
