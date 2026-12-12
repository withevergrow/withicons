// forge/hand/valentine/avatar-dino.mjs — a cute pink T-rex head in profile facing right: red back plates, round eye with a
// glint, nostril, a wide smile and blush on a short neck, a sibling of avatar-bear/fox; the generated one was a spiky splash.
import { C, heartD } from '../../styles/_valentine-core.mjs'

const G = 'url(#wg-valentine-avatar-dino-0)'
const LJ = { 'stroke-linejoin': 'round', 'stroke-linecap': 'round' }
const rim = d => ['path', { d, fill: 'none', stroke: C.c4, 'stroke-width': 1.82, ...LJ, class: 'wm-k' }]
const ink = (d, fill, cls = 'wm-k') => ['path', { d, fill, stroke: C.ink, 'stroke-width': 0.72, ...LJ, class: cls }]
const f = v => Math.round(v * 100) / 100

const HEAD = 'M5.6 21.5C5.4 18.6 4.5 15.9 4.4 12.6C4.2 7.3 7.4 4 11.6 4H16.4C19.3 4 21.2 5.9 21.2 8.6V10.9C21.2 13.2 19.7 14.7 17.4 14.7H14.2C12.9 14.7 12.3 15.7 12.4 17.2L12.7 21.5Z'
// back plates: rounded triangles standing on the curve of the skull and neck, tips pointing out
const CTR = [11.6, 12.2], R = 7.4
const PLATES = [-104, -129, -154, -178].map((t, i) => {
  const s = i === 3 ? 0.8 : 1
  const P = (deg, r) => { const a = deg * Math.PI / 180; return [f(CTR[0] + Math.cos(a) * r), f(CTR[1] + Math.sin(a) * r)] }
  const a = P(t - 11 * s, R - 0.6), b = P(t + 11 * s, R - 0.6), c = P(t, R + 2.1 * s)
  return `M${a[0]} ${a[1]}L${c[0]} ${c[1]}L${b[0]} ${b[1]}Z`
}).join(' ')

export default function render() {
  return [
    ['defs', {}, [
      ['linearGradient', { id: 'wg-valentine-avatar-dino-0', x1: 10, y1: 3.5, x2: 14, y2: 21.5, gradientUnits: 'userSpaceOnUse' }, [
        ['stop', { offset: 0, 'stop-color': C.c1 }],
        ['stop', { offset: 0.4, 'stop-color': C.c1 }],
        ['stop', { offset: 1, 'stop-color': C.c2 }],
      ]],
    ]],
    rim(PLATES), rim(HEAD),
    ['path', { d: heartD(20.4, 18.6, 1.2), fill: C.c2, stroke: C.ink, 'stroke-width': 0.45, 'stroke-linejoin': 'round', class: 'wm-deco' }],
    ink(PLATES, C.c2),
    ink(HEAD, G),
    // belly stripe down the neck
    ['path', { d: 'M12.95 15.4C12.7 16 12.65 16.6 12.7 17.3L12.95 21.1', fill: 'none', stroke: C.c4, 'stroke-width': 0.9, 'stroke-linecap': 'round', 'stroke-opacity': 0.8, class: 'wm-k' }],
    ['path', { d: 'M20.45 9.2V10.9C20.45 12.7 19.3 13.95 17.4 13.95H14.4', fill: 'none', stroke: C.shadow, 'stroke-width': 0.8, 'stroke-linecap': 'round', 'stroke-opacity': 0.5, class: 'wm-shadow' }],
    ['path', { d: 'M5.4 11.8C5.4 8.4 7.4 5.6 10.2 5', fill: 'none', stroke: C.shine, 'stroke-width': 0.8, 'stroke-linecap': 'round', 'stroke-opacity': 0.9, class: 'wm-shine' }],
    // face: eye, nostril, smile, blush
    ['circle', { cx: 14.6, cy: 8, r: 1.45, fill: C.ink, class: 'wm-k' }],
    ['circle', { cx: 14.15, cy: 7.55, r: 0.5, fill: C.shine, class: 'wm-k' }],
    ['ellipse', { cx: 19.7, cy: 7.1, rx: 0.42, ry: 0.32, fill: C.ink, class: 'wm-k' }],
    ['path', { d: 'M14.1 11.4C15.9 12.6 18.4 12.6 20 11.3', fill: 'none', stroke: C.ink, 'stroke-width': 0.72, 'stroke-linecap': 'round', class: 'wm-k' }],
    ['ellipse', { cx: 12.6, cy: 10.6, rx: 0.95, ry: 0.55, fill: C.edge, 'fill-opacity': 0.9, class: 'wm-k' }],
  ]
}
