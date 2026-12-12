// forge/hand/rangoli/salad.mjs — a salad bowl: a glowing bowl with a light rim, and above it a mound of three leaves in
// the second gradient, a round tomato and a cucumber slice with seeds, each with clear edges (the generated drawing
// spilled one pink blob out of the bowl). Motion: bowl wm-k, leaves + toppings wm-a (sway at 12 12).
import { col } from '../../styles/_rangoli-core.mjs'

const N = 'salad'
const id = n => `wg-rangoli-${N}-${n}`, url = n => `url(#${id(n)})`
const st = (o, c) => ['stop', { offset: o, 'stop-color': c }]
const f = v => +v.toFixed(2)
// leaf from base (bx,by) to tip at angle ang (deg), length L, half-width W
function leaf(bx, by, ang, L, W) {
  const a = ang * Math.PI / 180, u = [Math.cos(a), Math.sin(a)], n = [-u[1], u[0]]
  const p = (t, w) => `${f(bx + u[0] * t * L + n[0] * w)} ${f(by + u[1] * t * L + n[1] * w)}`
  return `M${p(0, 0)}C${p(0.25, W * 1.3)} ${p(0.75, W * 1.1)} ${p(1, 0)}C${p(0.75, -W * 1.1)} ${p(0.25, -W * 1.3)} ${p(0, 0)}Z`
}
const vein = (bx, by, ang, L) => { const a = ang * Math.PI / 180; return `M${bx} ${by}L${f(bx + Math.cos(a) * L * 0.75)} ${f(by + Math.sin(a) * L * 0.75)}` }
const bowl = dy => `M2.8 ${13 + dy}H21.2C21.2 ${17.4 + dy} 17.8 ${20.6 + dy} 13.6 ${20.9 + dy}H10.4C6.2 ${20.6 + dy} 2.8 ${17.4 + dy} 2.8 ${13 + dy}Z`

export default function render() {
  const L = [[10.6, 13.2, -118, 8.4, 2.6], [12, 13.2, -86, 9.4, 2.7], [13.2, 13.2, -50, 8.2, 2.5]]
  return [
    ['defs', {}, [
      ['radialGradient', { id: id(0), cx: 7, cy: 13.5, r: 14, gradientUnits: 'userSpaceOnUse' }, [st(0, col('c1')), st(0.3, col('c1')), st(1, col('c2'))]],
      ['linearGradient', { id: id(1), x1: 5, y1: 3, x2: 19, y2: 13, gradientUnits: 'userSpaceOnUse' }, [st(0, col('c3')), st(1, col('c4'))]],
    ]],
    ...L.map(([x, y, a, l, w]) => ['path', { d: leaf(x, y, a, l, w), fill: url(1), stroke: col('tint'), 'stroke-width': 0.5, class: 'wm-a' }]),
    ['path', { d: L.map(([x, y, a, l]) => vein(x, y - 0.4, a, l)).join(''), fill: 'none', stroke: col('edge'), 'stroke-opacity': 0.75, 'stroke-width': 0.5, 'stroke-linecap': 'round', class: 'wm-a' }],
    ['circle', { cx: 17, cy: 10.9, r: 2.7, fill: col('c2'), stroke: col('tint'), 'stroke-width': 0.5, class: 'wm-a' }],
    ['path', { d: 'M16.3 8.7L17 9.4L17.7 8.7', fill: 'none', stroke: col('c3'), 'stroke-width': 0.55, 'stroke-linecap': 'round', 'stroke-linejoin': 'round', class: 'wm-a' }],
    ['circle', { cx: 16, cy: 11.4, r: 0.5, fill: col('shine'), 'fill-opacity': 0.75, class: 'wm-shine' }],
    ['circle', { cx: 6.6, cy: 11, r: 2.6, fill: col('accent'), stroke: col('tint'), 'stroke-width': 0.5, class: 'wm-a' }],
    ['circle', { cx: 6.6, cy: 11, r: 1.75, fill: col('edge'), class: 'wm-a' }],
    ['path', { d: 'M6.6 10.2v0M7.35 11.4v0M5.85 11.4v0', fill: 'none', stroke: col('c2'), 'stroke-width': 0.5, 'stroke-linecap': 'round', class: 'wm-a' }],
    ['path', { d: bowl(0.6), fill: col('shadow'), 'fill-opacity': 0.45, class: 'wm-shadow' }],
    ['path', { d: bowl(0), fill: url(0), class: 'wm-k' }],
    ['path', { d: 'M2.8 13H21.2V14.2H2.8Z', fill: col('edge'), class: 'wm-k' }],
    ['path', { d: 'M4.6 15.4C5.2 17.4 6.6 18.8 8.6 19.5', fill: 'none', stroke: col('shine'), 'stroke-opacity': 0.7, 'stroke-width': 0.55, 'stroke-linecap': 'round', class: 'wm-shine' }],
  ]
}
