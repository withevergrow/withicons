// forge/hand/rangoli/dices.mjs — two dice with a clear gap: an upright glow die in front showing three cream pips on its
// diagonal, and a kumkum-to-violet die tilted behind it showing two, both with the same rounded-cube depth lip.
// Replaces the generated flat tile stack. Motion: the pair rocks; back die wm-a.
import { col } from '../../styles/_rangoli-core.mjs'

const N = 'dices'
const id = n => `wg-rangoli-${N}-${n}`, url = n => `url(#${id(n)})`
const st = (o, c) => ['stop', { offset: o, 'stop-color': c }]
const r2 = v => Math.round(v * 100) / 100
// rounded square centred on (cx, cy), half-size h, corner radius r, rotated deg
function sq(cx, cy, h, r, deg) {
  const a = deg * Math.PI / 180, c = Math.cos(a), s = Math.sin(a)
  const p = (u, v) => `${r2(cx + u * c - v * s)} ${r2(cy + u * s + v * c)}`
  const k = h - r
  return `M${p(-k, -h)}L${p(k, -h)}A${r} ${r} 0 0 1 ${p(h, -k)}L${p(h, k)}A${r} ${r} 0 0 1 ${p(k, h)}` +
    `L${p(-k, h)}A${r} ${r} 0 0 1 ${p(-h, k)}L${p(-h, -k)}A${r} ${r} 0 0 1 ${p(-k, -h)}Z`
}
const pip = (x, y, r) => `M${r2(x - r)} ${r2(y)}A${r} ${r} 0 1 0 ${r2(x + r)} ${r2(y)}A${r} ${r} 0 1 0 ${r2(x - r)} ${r2(y)}Z`
const BX = 16.9, BY = 7.1, BA = -16

export default function render() {
  const a = BA * Math.PI / 180, rot = (u, v) => [BX + u * Math.cos(a) - v * Math.sin(a), BY + u * Math.sin(a) + v * Math.cos(a)]
  const [p1x, p1y] = rot(-1.7, -1.7), [p2x, p2y] = rot(1.7, 1.7)
  return [
    ['defs', {}, [
      ['radialGradient', { id: id(0), cx: 5, cy: 12, r: 13, gradientUnits: 'userSpaceOnUse' }, [st(0, col('c1')), st(0.3, col('c1')), st(1, col('c2'))]],
      ['linearGradient', { id: id(1), x1: 12, y1: 1, x2: 22, y2: 13, gradientUnits: 'userSpaceOnUse' }, [st(0, col('c3')), st(1, col('c4'))]],
    ]],
    ['path', { d: sq(BX, BY + 0.55, 4.1, 1.6, BA) + sq(8, 15.85, 5.5, 2.1, 0), fill: col('shadow'), 'fill-opacity': 0.45, class: 'wm-shadow' }],
    ['path', { d: sq(BX, BY, 4.1, 1.6, BA), fill: url(1), class: 'wm-a' }],
    ['path', { d: pip(p1x, p1y, 0.95) + pip(p2x, p2y, 0.95), fill: col('tint'), class: 'wm-a' }],
    ['path', { d: sq(8, 15.3, 5.5, 2.1, 0), fill: url(0), class: 'wm-k' }],
    ['path', { d: pip(5.4, 12.7, 1.15) + pip(8, 15.3, 1.15) + pip(10.6, 17.9, 1.15), fill: col('tint'), class: 'wm-k' }],
    ['path', { d: 'M3.6 17.2V12.6Q3.6 10.9 5.3 10.9', fill: 'none', stroke: col('shine'), 'stroke-opacity': 0.7, 'stroke-width': 0.55, 'stroke-linecap': 'round', class: 'wm-shine' }],
  ]
}
