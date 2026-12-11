// forge/hand/rangoli/cupid-bow.mjs — Cupid's bow: a thick glow bow bent toward the upper right with its string behind,
// and a straight kumkum-to-violet arrow crossing it at the grip, tipped with a heart and fletched at the tail.
// Replaces the generated diagonal tangle. Motion: the arrow (wm-a) nudges up-right (dir 315).
import { col } from '../../styles/_rangoli-core.mjs'
import { sparkle } from '../../styles/_rangoli-motifs.mjs'

const N = 'cupid-bow'
const id = n => `wg-rangoli-${N}-${n}`, url = n => `url(#${id(n)})`
const st = (o, c) => ['stop', { offset: o, 'stop-color': c }]
const r2 = v => Math.round(v * 100) / 100
// heart with its point at (px, py), lobes back along angle deg, scale s
function heart(px, py, deg, s) {
  const a = deg * Math.PI / 180, ux = Math.cos(a), uy = Math.sin(a)
  const P = (u, v) => `${r2(px + u * s * ux - v * s * uy)} ${r2(py + u * s * uy + v * s * ux)}`
  return `M${P(0, 0)}C${P(1.2, 2.2)} ${P(2.6, 3.9)} ${P(4.3, 3.9)}C${P(5.7, 3.9)} ${P(6.4, 2.7)} ${P(6.2, 1.6)}C${P(6.05, 0.7)} ${P(5.5, 0.2)} ${P(4.9, 0)}` +
    `C${P(5.5, -0.2)} ${P(6.05, -0.7)} ${P(6.2, -1.6)}C${P(6.4, -2.7)} ${P(5.7, -3.9)} ${P(4.3, -3.9)}C${P(2.6, -3.9)} ${P(1.2, -2.2)} ${P(0, 0)}Z`
}
const BOW = 'M3.3 11.3Q14.4 9.6 12.7 20.7'

export default function render() {
  const line = (d, stroke, w, cls, op) => ['path', { d, fill: 'none', stroke, 'stroke-width': w, 'stroke-linecap': 'round', 'stroke-linejoin': 'round', ...(op ? { 'stroke-opacity': op } : {}), class: cls }]
  return [
    ['defs', {}, [
      ['radialGradient', { id: id(0), cx: 6, cy: 9, r: 14, gradientUnits: 'userSpaceOnUse' }, [st(0, col('c1')), st(0.3, col('c1')), st(1, col('c2'))]],
      ['linearGradient', { id: id(1), x1: 4, y1: 20, x2: 21, y2: 3, gradientUnits: 'userSpaceOnUse' }, [st(0, col('c3')), st(1, col('c4'))]],
    ]],
    line('M3.3 11.85Q14.4 10.15 12.7 21.25', col('shadow'), 2.3, 'wm-shadow', 0.45),
    // string
    line('M3.3 11.3L12.7 20.7', col('c4'), 0.7, 'wm-k'),
    line(BOW, url(0), 2.3, 'wm-k'),
    // arrow: shaft, fletching, heart head
    line('M5.6 18.4L17.6 6.4', url(1), 1.4, 'wm-a'),
    line('M5.4 16.2L7.1 16.9L7.8 18.6M3.6 18L5.3 18.7L6 20.4', col('c3'), 1.2, 'wm-a'),
    ['path', { d: heart(21.8, 2.2, 135, 0.85), fill: col('c3'), class: 'wm-a' }],
    line('M4.8 10.6Q9.2 10.3 11 12', col('shine'), 0.55, 'wm-shine', 0.7),
    ['path', { d: sparkle(5, 4.6, 1.6), fill: col('accent'), class: 'wm-deco' }],
  ]
}
