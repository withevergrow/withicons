// forge/hand/rangoli/baby-bottle.mjs — a tall baby bottle: a gold teat with a flared base, a kumkum-to-violet collar ring
// parted from it, a glowing body with two cream volume ticks and a small heart, and a soft shine down the left
// (the generated bottle was short, with teat and ring merged, muddy ticks and a badge on top).
// Motion: the bottle sways from its base (12 21).
import { col } from '../../styles/_rangoli-core.mjs'

const N = 'baby-bottle'
const id = n => `wg-rangoli-${N}-${n}`, url = n => `url(#${id(n)})`
const st = (o, c) => ['stop', { offset: o, 'stop-color': c }]
const r2 = v => Math.round(v * 100) / 100
const body = (dy = 0) => {
  const y = v => r2(v + dy)
  return `M7.25 ${y(11.2)}C7.25 ${y(10.5)} 7.75 ${y(10.1)} 8.5 ${y(10.1)}H15.5C16.25 ${y(10.1)} 16.75 ${y(10.5)} 16.75 ${y(11.2)}` +
    `V${y(19.4)}C16.75 ${y(20.8)} 15.9 ${y(21.6)} 14.5 ${y(21.6)}H9.5C8.1 ${y(21.6)} 7.25 ${y(20.8)} 7.25 ${y(19.4)}Z`
}
const collar = (dy = 0) => `M6.75 ${r2(8.4 + dy)}A1.1 1.1 0 0 1 7.85 ${r2(7.3 + dy)}H16.15A1.1 1.1 0 0 1 17.25 ${r2(8.4 + dy)}A1.1 1.1 0 0 1 16.15 ${r2(9.5 + dy)}H7.85A1.1 1.1 0 0 1 6.75 ${r2(8.4 + dy)}Z`
const teat = (dy = 0) => {
  const y = v => r2(v + dy)
  return `M9.4 ${y(6.7)}C9.4 ${y(5.9)} 10 ${y(5.5)} 10.7 ${y(5.3)}C10.6 ${y(3.4)} 11.1 ${y(2.1)} 12 ${y(2.1)}C12.9 ${y(2.1)} 13.4 ${y(3.4)} 13.3 ${y(5.3)}` +
    `C14 ${y(5.5)} 14.6 ${y(5.9)} 14.6 ${y(6.7)}Z`
}
const heart = (cx, cy, s) => {
  const p = (x, y) => `${r2(cx + x * s)} ${r2(cy + y * s)}`
  return `M${p(0, 1)}C${p(-1.3, 0.1)} ${p(-1.6, -0.4)} ${p(-1.6, -0.8)}C${p(-1.6, -1.4)} ${p(-1.1, -1.7)} ${p(-0.75, -1.7)}` +
    `C${p(-0.4, -1.7)} ${p(-0.1, -1.5)} ${p(0, -1.2)}C${p(0.1, -1.5)} ${p(0.4, -1.7)} ${p(0.75, -1.7)}` +
    `C${p(1.1, -1.7)} ${p(1.6, -1.4)} ${p(1.6, -0.8)}C${p(1.6, -0.4)} ${p(1.3, 0.1)} ${p(0, 1)}Z`
}

export default function render() {
  return [
    ['defs', {}, [
      ['radialGradient', { id: id(0), cx: 9, cy: 11, r: 13, gradientUnits: 'userSpaceOnUse' }, [st(0, col('c1')), st(0.3, col('c1')), st(1, col('c2'))]],
      ['linearGradient', { id: id(1), x1: 4, y1: 3, x2: 20, y2: 21, gradientUnits: 'userSpaceOnUse' }, [st(0, col('c3')), st(1, col('c4'))]],
    ]],
    ['path', { d: body(0.6) + collar(0.6) + teat(0.6), fill: col('shadow'), 'fill-opacity': 0.45, class: 'wm-shadow' }],
    ['path', { d: teat(), fill: col('accent'), class: 'wm-k' }],
    ['path', { d: collar(), fill: url(1), class: 'wm-k' }],
    ['path', { d: body(), fill: url(0), class: 'wm-k' }],
    ['path', { d: 'M16.75 13.4H14.2M16.75 16.4H15', fill: 'none', stroke: col('edge'), 'stroke-width': 1, 'stroke-linecap': 'round', class: 'wm-k' }],
    ['path', { d: heart(11.2, 17.4, 1.25), fill: url(1), class: 'wm-k' }],
    ['path', { d: 'M8.9 12.2V15.6M11.4 3.6Q11.5 2.9 12 2.8', fill: 'none', stroke: col('shine'), 'stroke-opacity': 0.7, 'stroke-width': 0.6, 'stroke-linecap': 'round', class: 'wm-shine' }],
  ]
}
