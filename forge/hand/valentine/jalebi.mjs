// forge/hand/valentine/jalebi.mjs — two chunky glossy orange-pink jalebi coils overlapping on a little cream plate, each a
// thick syrupy spiral with a highlight; the generated one was a thin bare spiral that read as a snail.
import { C, heartD } from '../../styles/_valentine-core.mjs'

const G = 'url(#wg-valentine-jalebi-0)'
const LJ = { 'stroke-linejoin': 'round', 'stroke-linecap': 'round' }
const f = v => Math.round(v * 100) / 100
const W = 2.05 // coil thickness

// an Archimedean spiral from radius R (angle a0, degrees) inward over `turns`, as smooth cubics (Catmull-Rom)
function spiral(cx, cy, R, r1, turns, a0) {
  const n = Math.round(turns * 16), pts = []
  for (let i = 0; i <= n; i++) {
    const t = i / n, a = (a0 + t * turns * 360) * Math.PI / 180, r = R + (r1 - R) * t
    pts.push([cx + Math.cos(a) * r, cy + Math.sin(a) * r])
  }
  let d = `M${f(pts[0][0])} ${f(pts[0][1])}`
  for (let i = 0; i < n; i++) {
    const p0 = pts[Math.max(0, i - 1)], p1 = pts[i], p2 = pts[i + 1], p3 = pts[Math.min(n, i + 2)]
    const c1 = [p1[0] + (p2[0] - p0[0]) / 6, p1[1] + (p2[1] - p0[1]) / 6]
    const c2 = [p2[0] - (p3[0] - p1[0]) / 6, p2[1] - (p3[1] - p1[1]) / 6]
    d += `C${f(c1[0])} ${f(c1[1])} ${f(c2[0])} ${f(c2[1])} ${f(p2[0])} ${f(p2[1])}`
  }
  return d
}
const BACK = spiral(7.7, 12.8, 4.4, 0.75, 1.32, 150)
const FRONT = spiral(16, 11.9, 4.7, 0.8, 1.38, 200)
const PLATE = 'M3.5 17.4H20.5C20.1 19.6 17.2 20.75 12 20.75C6.8 20.75 3.9 19.6 3.5 17.4Z'
const coil = (d, cls = 'wm-k') => [
  ['path', { d, fill: 'none', stroke: C.c4, 'stroke-width': W + 1.82, ...LJ, class: cls }],
  ['path', { d, fill: 'none', stroke: C.ink, 'stroke-width': W + 0.72, ...LJ, class: cls }],
  ['path', { d, fill: 'none', stroke: G, 'stroke-width': W - 0.72, ...LJ, class: cls }],
]

export default function render() {
  return [
    ['defs', {}, [
      ['linearGradient', { id: 'wg-valentine-jalebi-0', x1: 10, y1: 6, x2: 13, y2: 17.5, gradientUnits: 'userSpaceOnUse' }, [
        ['stop', { offset: 0, 'stop-color': C.tint }],
        ['stop', { offset: 0.1, 'stop-color': C.tint }],
        ['stop', { offset: 1, 'stop-color': C.c2 }],
      ]],
    ]],
    ['path', { d: PLATE, fill: 'none', stroke: C.c4, 'stroke-width': 1.82, ...LJ, class: 'wm-k' }],
    ['path', { d: heartD(4.4, 5, 1.2), fill: C.c2, stroke: C.ink, 'stroke-width': 0.45, 'stroke-linejoin': 'round', class: 'wm-deco' }],
    ['path', { d: PLATE, fill: C.c4, stroke: C.ink, 'stroke-width': 0.72, ...LJ, class: 'wm-k' }],
    ['path', { d: 'M5.2 18.8C7 19.6 9.4 20 12 20C14.6 20 17 19.6 18.8 18.8', fill: 'none', stroke: C.shadow, 'stroke-width': 0.6, 'stroke-linecap': 'round', 'stroke-opacity': 0.35, class: 'wm-shadow' }],
    ...coil(BACK),
    ...coil(FRONT),
    // syrup gloss on the outer turns
    ['path', { d: 'M5.2 11C5.8 10.1 6.8 9.5 7.8 9.4M12.3 9.2C13 8.4 14.1 7.9 15.2 7.9', fill: 'none', stroke: C.shine, 'stroke-width': 0.6, 'stroke-linecap': 'round', 'stroke-opacity': 0.95, class: 'wm-shine' }],
  ]
}
