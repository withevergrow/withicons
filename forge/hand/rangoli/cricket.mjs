// forge/hand/rangoli/cricket.mjs — a cricket bat and ball: a glowing bat on the diagonal with a kumkum-to-violet grip
// banded in cream at the top right, sloping shoulders, a long blade with a centre spine and a rounded toe, and a
// stitched ball at the lower right beside the blade (the generated drawing was a thick striped paddle with a loose,
// over-sized ball). Motion: the bat swings from the handle (19.75 4); the ball wm-a bounces.
import { col } from '../../styles/_rangoli-core.mjs'
import { disc } from '../../styles/_rangoli-motifs.mjs'

const N = 'cricket'
const id = n => `wg-rangoli-${N}-${n}`, url = n => `url(#${id(n)})`
const st = (o, c) => ['stop', { offset: o, 'stop-color': c }]
const r2 = v => Math.round(v * 100) / 100
// local frame: s along the bat from the handle top (20.1, 3.9) toward the toe, k across (+ = lower right side)
const T0 = [20.1, 3.9], U = [-Math.SQRT1_2, Math.SQRT1_2], V = [Math.SQRT1_2, Math.SQRT1_2]
const Q = (s, k, dy = 0) => `${r2(T0[0] + U[0] * s + V[0] * k)} ${r2(T0[1] + U[1] * s + V[1] * k + dy)}`
const grip = (dy = 0) => `M${Q(0.4, -0.8, dy)}Q${Q(0, -0.8, dy)} ${Q(0, 0, dy)}Q${Q(0, 0.8, dy)} ${Q(0.4, 0.8, dy)}L${Q(5.2, 0.8, dy)}L${Q(5.2, -0.8, dy)}Z`
const W = 2.75, E = 20.6
const blade = (dy = 0) => `M${Q(5.6, -0.9, dy)}L${Q(5.6, 0.9, dy)}C${Q(6.5, 0.9, dy)} ${Q(6.9, W, dy)} ${Q(8, W, dy)}` +
  `L${Q(E - 1, W, dy)}C${Q(E - 0.2, W, dy)} ${Q(E, W - 0.5, dy)} ${Q(E, 0, dy)}C${Q(E, -W + 0.5, dy)} ${Q(E - 0.2, -W, dy)} ${Q(E - 1, -W, dy)}` +
  `L${Q(8, -W, dy)}C${Q(6.9, -W, dy)} ${Q(6.5, -0.9, dy)} ${Q(5.6, -0.9, dy)}Z`
const B = [15.2, 17.4], BR = 2.6

export default function render() {
  const bands = [1.6, 2.9, 4.2].map(s => `M${Q(s, -0.8)}L${Q(s, 0.8)}`).join('')
  return [
    ['defs', {}, [
      ['radialGradient', { id: id(0), cx: 9, cy: 10, r: 13, gradientUnits: 'userSpaceOnUse' }, [st(0, col('c1')), st(0.3, col('c1')), st(1, col('c2'))]],
      ['linearGradient', { id: id(1), x1: 4, y1: 3, x2: 20, y2: 21, gradientUnits: 'userSpaceOnUse' }, [st(0, col('c3')), st(1, col('c4'))]],
    ]],
    ['path', { d: blade(0.55) + grip(0.55), fill: col('shadow'), 'fill-opacity': 0.45, class: 'wm-shadow' }],
    ['path', { d: grip(), fill: url(1), class: 'wm-k' }],
    ['path', { d: bands, fill: 'none', stroke: col('edge'), 'stroke-opacity': 0.8, 'stroke-width': 0.5, class: 'wm-k' }],
    ['path', { d: blade(), fill: url(0), class: 'wm-k' }],
    ['path', { d: `M${Q(8.6, 0)}L${Q(18.6, 0)}`, fill: 'none', stroke: col('shadow'), 'stroke-opacity': 0.35, 'stroke-width': 0.6, 'stroke-linecap': 'round', class: 'wm-k' }],
    ['path', { d: `M${Q(8.4, -1.8)}L${Q(15, -1.8)}`, fill: 'none', stroke: col('shine'), 'stroke-opacity': 0.7, 'stroke-width': 0.55, 'stroke-linecap': 'round', class: 'wm-shine' }],
    // ball
    ['path', { d: disc(B[0], B[1] + 0.55, BR), fill: col('shadow'), 'fill-opacity': 0.45, class: 'wm-a' }],
    ['path', { d: disc(B[0], B[1], BR), fill: url(1), class: 'wm-a' }],
    ['path', { d: `M${r2(B[0] - 1.6)} ${r2(B[1] - 1.9)}Q${r2(B[0] + 0.2)} ${r2(B[1])} ${r2(B[0] + 1.9)} ${r2(B[1] + 1.6)}`, fill: 'none', stroke: col('edge'), 'stroke-width': 0.55, 'stroke-linecap': 'round', class: 'wm-a' }],
    ['path', { d: [[-0.95, -0.85], [-0.2, -0.1], [0.55, 0.6], [1.25, 1.2]].map(([x, y]) => `M${r2(B[0] + x - 0.45)} ${r2(B[1] + y + 0.45)}L${r2(B[0] + x + 0.15)} ${r2(B[1] + y - 0.15)}`).join(''), fill: 'none', stroke: col('edge'), 'stroke-width': 0.4, 'stroke-linecap': 'round', class: 'wm-a' }],
    ['path', { d: `M${r2(B[0] - 1.9)} ${r2(B[1] + 0.2)}Q${r2(B[0] - 1.6)} ${r2(B[1] - 1.4)} ${r2(B[0] - 0.4)} ${r2(B[1] - 2)}`, fill: 'none', stroke: col('shine'), 'stroke-opacity': 0.6, 'stroke-width': 0.45, 'stroke-linecap': 'round', class: 'wm-a' }],
  ]
}
