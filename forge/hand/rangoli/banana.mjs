// forge/hand/rangoli/banana.mjs — a curved banana lying on its belly: a glowing crescent with a peel ridge running along
// it, a short kumkum-to-violet stem at the top right and a dark tip at the lower left, plus the style's corner marigold in
// the open space above (the generated drawing was a ridgeless crescent that read as a smile or a boat).
// Motion: the banana rocks on its belly (origin 12 19); marigold wm-deco.
import { col } from '../../styles/_rangoli-core.mjs'
import { marigold } from '../../styles/_rangoli-motifs.mjs'

const N = 'banana'
const id = n => `wg-rangoli-${N}-${n}`, url = n => `url(#${id(n)})`
const st = (o, c) => ['stop', { offset: o, 'stop-color': c }]
const r2 = v => Math.round(v * 100) / 100
const body = (dy = 0) => {
  const y = v => r2(v + dy)
  return `M16.2 ${y(6.4)}C17.3 ${y(5.9)} 18.4 ${y(5.9)} 19.2 ${y(6.4)}C21.6 ${y(12.6)} 18.4 ${y(20.4)} 10.6 ${y(20.6)}` +
    `C7.4 ${y(20.7)} 4.8 ${y(19.4)} 3.2 ${y(17)}C3.1 ${y(16.4)} 3.5 ${y(16)} 4.1 ${y(16.1)}C7.6 ${y(17)} 11.4 ${y(16.6)} 14 ${y(14.2)}` +
    `C16.2 ${y(12.2)} 16.9 ${y(9.4)} 16.2 ${y(6.4)}Z`
}

export default function render() {
  const [o, i, h] = marigold(6.2, 6.4, 2.4)
  return [
    ['defs', {}, [
      ['radialGradient', { id: id(0), cx: 11, cy: 12, r: 12, gradientUnits: 'userSpaceOnUse' }, [st(0, col('c1')), st(0.35, col('c1')), st(1, col('c2'))]],
      ['linearGradient', { id: id(1), x1: 4, y1: 3, x2: 20, y2: 21, gradientUnits: 'userSpaceOnUse' }, [st(0, col('c3')), st(1, col('c4'))]],
    ]],
    ['path', { d: body(0.6), fill: col('shadow'), 'fill-opacity': 0.45, class: 'wm-shadow' }],
    ['path', { d: body(), fill: url(0), class: 'wm-k' }],
    // stem
    ['path', { d: 'M16.8 6.2L17.1 4.2C17.2 3.5 18.3 3.5 18.4 4.2L18.6 6.2C18 6 17.4 6 16.8 6.2Z', fill: url(1), class: 'wm-k' }],
    // dark tip
    ['path', { d: 'M3.2 17C3.1 16.4 3.5 16 4.1 16.1L5.3 16.4C5 17.2 4.9 17.9 5.1 18.6C4.3 18.2 3.7 17.7 3.2 17Z', fill: col('shadow'), class: 'wm-k' }],
    // peel ridge
    ['path', { d: 'M6.6 18.4C10.6 19.4 15.4 17.6 17.4 13.6C18.4 11.6 18.6 9.2 18 7', fill: 'none', stroke: col('shadow'), 'stroke-opacity': 0.4, 'stroke-width': 0.7, 'stroke-linecap': 'round', class: 'wm-k' }],
    ['path', { d: 'M7.6 17.4C10.6 17.6 13.4 16.6 15.2 14.4', fill: 'none', stroke: col('shine'), 'stroke-opacity': 0.7, 'stroke-width': 0.55, 'stroke-linecap': 'round', class: 'wm-shine' }],
    ['path', { d: o, fill: col('accent'), class: 'wm-deco' }],
    ['path', { d: i, fill: url(1), class: 'wm-deco' }],
    ['path', { d: h, fill: col('shadow'), class: 'wm-deco' }],
  ]
}
