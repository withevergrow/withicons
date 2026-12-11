// forge/hand/rangoli/clover.mjs — a four-leaf clover: four equal heart leaves in the festive glow set on the diagonals
// around a bindu centre, on a curved kumkum-to-violet stem; the sparkles sit in free corners
// off the leaves. Replaces the generated clipped, lopsided clover. Motion: twirls on its centre (12 11.5).
import { col } from '../../styles/_rangoli-core.mjs'
import { sparkle } from '../../styles/_rangoli-motifs.mjs'

const N = 'clover'
const id = n => `wg-rangoli-${N}-${n}`, url = n => `url(#${id(n)})`
const st = (o, c) => ['stop', { offset: o, 'stop-color': c }]
const r2 = v => Math.round(v * 100) / 100
const CX = 12, CY = 10.6
// heart leaf with its point near the centre and its lobes out along angle deg
function heart(deg, dy = 0, s = 0.88) {
  const a = deg * Math.PI / 180, ux = Math.cos(a), uy = Math.sin(a)
  const P = (u, v) => `${r2(CX + (0.9 + u * s) * ux - v * s * uy)} ${r2(CY + dy + (0.9 + u * s) * uy + v * s * ux)}`
  return `M${P(0, 0)}C${P(1.2, 2.2)} ${P(2.6, 3.9)} ${P(4.3, 3.9)}C${P(5.7, 3.9)} ${P(6.4, 2.7)} ${P(6.2, 1.6)}C${P(6, 0.6)} ${P(5.1, 0.15)} ${P(4.4, 0)}` +
    `C${P(5.1, -0.15)} ${P(6, -0.6)} ${P(6.2, -1.6)}C${P(6.4, -2.7)} ${P(5.7, -3.9)} ${P(4.3, -3.9)}C${P(2.6, -3.9)} ${P(1.2, -2.2)} ${P(0, 0)}Z`
}
const ANG = [-135, -45, 45, 135]
const leaves = dy => ANG.map(d => heart(d, dy)).join('')

export default function render() {
  return [
    ['defs', {}, [
      ['radialGradient', { id: id(0), cx: 8, cy: 6.5, r: 15, gradientUnits: 'userSpaceOnUse' }, [st(0, col('c1')), st(0.3, col('c1')), st(1, col('c2'))]],
      ['linearGradient', { id: id(1), x1: 10, y1: 12, x2: 18, y2: 22, gradientUnits: 'userSpaceOnUse' }, [st(0, col('c3')), st(1, col('c4'))]],
    ]],
    ['path', { d: leaves(0.55), fill: col('shadow'), 'fill-opacity': 0.45, class: 'wm-shadow' }],
    ['path', { d: 'M12 12C12.2 16 13.4 19 16.2 21.6', fill: 'none', stroke: url(1), 'stroke-width': 1.6, 'stroke-linecap': 'round', class: 'wm-a' }],
    ['path', { d: leaves(0), fill: url(0), class: 'wm-k' }],
    ['circle', { cx: CX, cy: CY, r: 0.9, fill: col('accent'), class: 'wm-k' }],
    ['path', { d: 'M7.3 8.7Q7.3 7.3 8.5 6.6', fill: 'none', stroke: col('shine'), 'stroke-opacity': 0.7, 'stroke-width': 0.55, 'stroke-linecap': 'round', class: 'wm-shine' }],
    ['path', { d: sparkle(20.4, 3.6, 1.6), fill: col('accent'), class: 'wm-deco' }],
    ['path', { d: sparkle(4.2, 19.6, 1.1), fill: col('c3'), class: 'wm-deco' }],
  ]
}
