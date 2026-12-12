// forge/hand/rangoli/pilcrow.mjs — a bold pilcrow (¶): a round filled bowl and a stem joined by a top bar, plus the
// second stem, all in the festive glow gradient with a depth lip and a soft shine on the bowl and stem
// (the generated drawing was two flat bars). Motion: second stem wm-a (fills in).
import { col } from '../../styles/_rangoli-core.mjs'

const N = 'pilcrow'
const id = n => `wg-rangoli-${N}-${n}`, url = n => `url(#${id(n)})`
const st = (o, c) => ['stop', { offset: o, 'stop-color': c }]
const main = (dy = 0) => `M9.6 ${2.8 + dy}H18.1A1.2 1.2 0 0 1 18.1 ${5.2 + dy}H13.6V${20 + dy}A1.2 1.2 0 0 1 11.2 ${20 + dy}V${13.6 + dy}H9.6A5.4 5.4 0 0 1 9.6 ${2.8 + dy}Z`
const stem = (dy = 0) => `M15 ${5.2 + dy}H17.4V${20 + dy}A1.2 1.2 0 0 1 15 ${20 + dy}Z`

export default function render() {
  return [
    ['defs', {}, [
      ['radialGradient', { id: id(0), cx: 7, cy: 5, r: 18, gradientUnits: 'userSpaceOnUse' }, [st(0, col('c1')), st(0.3, col('c1')), st(1, col('c2'))]],
    ]],
    ['path', { d: main(0.6) + stem(0.6), fill: col('shadow'), 'fill-opacity': 0.45, class: 'wm-shadow' }],
    ['path', { d: main(), fill: url(0), class: 'wm-k' }],
    ['path', { d: stem(), fill: url(0), class: 'wm-a' }],
    ['path', { d: 'M15.8 18.6V6.4', fill: 'none', stroke: col('shine'), 'stroke-opacity': 0.45, 'stroke-width': 0.5, 'stroke-linecap': 'round', class: 'wm-shine' }],
    ['path', { d: 'M5.5 7.6A4.3 4.3 0 0 1 8.6 4', fill: 'none', stroke: col('shine'), 'stroke-opacity': 0.7, 'stroke-width': 0.6, 'stroke-linecap': 'round', class: 'wm-shine' }],
  ]
}
