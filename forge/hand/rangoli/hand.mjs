// forge/hand/rangoli/hand.mjs — an open palm raised in greeting: four distinct rounded fingers of varied length, a
// separate thumb angled out, a clear wrist, all in festive glow, with a small mehndi flower in the palm as the rangoli
// motif (the generated drawing read as a fist). Motion: the whole hand waves from the wrist; mehndi wm-deco.
import { col } from '../../styles/_rangoli-core.mjs'

const N = 'hand'
const id = n => `wg-rangoli-${N}-${n}`, url = n => `url(#${id(n)})`
const st = (o, c) => ['stop', { offset: o, 'stop-color': c }]
const f = v => +v.toFixed(2)
const FW = 2.5
const FINGERS = [[8, 6.2], [10.8, 3.6], [13.6, 4.4], [16.3, 7]]
const palm = (dy = 0) => `M6.7 ${11 + dy}H17.6V${15.2 + dy}C17.6 ${17.6 + dy} 16.6 ${19.1 + dy} 15.4 ${19.9 + dy}V${22 + dy}H8.6V${20.1 + dy}C7.4 ${19.2 + dy} 6.7 ${17.8 + dy} 6.7 ${16 + dy}Z`
const fingers = (dy = 0) => FINGERS.map(([x, y]) => `M${x} ${y + dy}V${12 + dy}`).join('') + `M7.6 ${16.4 + dy}L4.2 ${11.6 + dy}`

export default function render() {
  const petals = Array.from({ length: 6 }, (_, k) => {
    const a = k * Math.PI / 3 - Math.PI / 2
    return ['circle', { cx: f(12.2 + 1.35 * Math.cos(a)), cy: f(15.6 + 1.35 * Math.sin(a)), r: 0.55, fill: col('edge'), class: 'wm-deco' }]
  })
  return [
    ['defs', {}, [
      ['radialGradient', { id: id(0), cx: 8.5, cy: 7.5, r: 17, gradientUnits: 'userSpaceOnUse' }, [st(0, col('c1')), st(0.3, col('c1')), st(1, col('c2'))]],
    ]],
    ['path', { d: fingers(0.6), fill: 'none', stroke: col('shadow'), 'stroke-opacity': 0.45, 'stroke-width': FW, 'stroke-linecap': 'round', class: 'wm-shadow' }],
    ['path', { d: palm(0.6), fill: col('shadow'), 'fill-opacity': 0.45, class: 'wm-shadow' }],
    ['path', { d: fingers(), fill: 'none', stroke: url(0), 'stroke-width': FW, 'stroke-linecap': 'round', class: 'wm-k' }],
    ['path', { d: palm(), fill: url(0), class: 'wm-k' }],
    ['path', { d: 'M8.6 20.4H15.4', stroke: col('shadow'), 'stroke-opacity': 0.35, 'stroke-width': 0.6, 'stroke-linecap': 'round', class: 'wm-k' }],
    ...petals,
    ['circle', { cx: 12.2, cy: 15.6, r: 0.7, fill: col('c3'), class: 'wm-deco' }],
    ['path', { d: 'M7.4 10.5V6.6', stroke: col('shine'), 'stroke-opacity': 0.7, 'stroke-width': 0.55, 'stroke-linecap': 'round', class: 'wm-shine' }],
    ['path', { d: 'M10.2 9V4', stroke: col('shine'), 'stroke-opacity': 0.7, 'stroke-width': 0.55, 'stroke-linecap': 'round', class: 'wm-shine' }],
  ]
}
