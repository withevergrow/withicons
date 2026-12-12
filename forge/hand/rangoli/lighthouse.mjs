// forge/hand/rangoli/lighthouse.mjs — a lighthouse: a tall tapered festive-glow tower banded with two violet stripes, a
// violet gallery and domed cap, a glowing gold lantern room with mullions, and symmetric gold light beams fanning out
// each side, on a low violet rock (the generated drawing's lamp room and beams read as a crown or an arrow).
// Motion: the beams flicker (wm-s).
import { col } from '../../styles/_rangoli-core.mjs'

const N = 'lighthouse'
const id = n => `wg-rangoli-${N}-${n}`, url = n => `url(#${id(n)})`
const st = (o, c) => ['stop', { offset: o, 'stop-color': c }]
const r2 = v => Math.round(v * 100) / 100
// tower edges: top y 10.9 half-width 2.2, bottom y 19.4 half-width 3.6
const T0 = 10.9, T1 = 19.4, W0 = 2.2, W1 = 3.6
const hw = y => W0 + (W1 - W0) * (y - T0) / (T1 - T0)
const band = (a, b) => `M${r2(12 - hw(a))} ${a}H${r2(12 + hw(a))}L${r2(12 + hw(b))} ${b}H${r2(12 - hw(b))}Z`
const tower = (dy = 0) => `M${r2(12 - W0)} ${r2(T0 + dy)}H${r2(12 + W0)}L${r2(12 + W1)} ${r2(T1 + dy)}H${r2(12 - W1)}Z`
const rock = (dy = 0) => `M4.4 ${r2(19 + dy)}H19.6Q20.8 ${r2(19 + dy)} 20.8 ${r2(20.2 + dy)}Q20.8 ${r2(21 + dy)} 20 ${r2(21 + dy)}H4Q3.2 ${r2(21 + dy)} 3.2 ${r2(20.2 + dy)}Q3.2 ${r2(19 + dy)} 4.4 ${r2(19 + dy)}Z`
const cap = (dy = 0) => `M9.4 ${r2(6.9 + dy)}Q9.6 ${r2(4.4 + dy)} 12 ${r2(4 + dy)}Q14.4 ${r2(4.4 + dy)} 14.6 ${r2(6.9 + dy)}Z`
const gallery = (dy = 0) => `M8.8 ${r2(9.9 + dy)}H15.2Q15.7 ${r2(9.9 + dy)} 15.7 ${r2(10.4 + dy)}Q15.7 ${r2(10.9 + dy)} 15.2 ${r2(10.9 + dy)}H8.8Q8.3 ${r2(10.9 + dy)} 8.3 ${r2(10.4 + dy)}Q8.3 ${r2(9.9 + dy)} 8.8 ${r2(9.9 + dy)}Z`
export default function render() {
  return [
    ['defs', {}, [
      ['radialGradient', { id: id(0), cx: 9.5, cy: 11, r: 11, gradientUnits: 'userSpaceOnUse' }, [st(0, col('c1')), st(0.3, col('c1')), st(1, col('c2'))]],
      ['linearGradient', { id: id(1), x1: 4, y1: 3, x2: 20, y2: 21, gradientUnits: 'userSpaceOnUse' }, [st(0, col('c3')), st(1, col('c4'))]],
    ]],
    // beams
    ['path', { d: 'M9 7.6L3.2 5.6Q2.6 5.4 2.6 6V10.4Q2.6 11 3.2 10.8L9 8.8Z', fill: col('accent'), 'fill-opacity': 0.9, class: 'wm-s' }],
    ['path', { d: 'M15 7.6L20.8 5.6Q21.4 5.4 21.4 6V10.4Q21.4 11 20.8 10.8L15 8.8Z', fill: col('accent'), 'fill-opacity': 0.9, class: 'wm-s' }],
    ['path', { d: rock(0.55) + tower(0.55) + gallery(0.55) + cap(0.55), fill: col('shadow'), 'fill-opacity': 0.45, class: 'wm-shadow' }],
    ['path', { d: rock(), fill: url(1), class: 'wm-k' }],
    ['path', { d: tower(), fill: url(0), class: 'wm-k' }],
    ['path', { d: band(12.6, 14.2) + band(15.9, 17.5), fill: url(1), class: 'wm-k' }],
    ['path', { d: 'M12 17.9C11.2 17.9 10.9 18.4 10.9 19V19.4H13.1V19C13.1 18.4 12.8 17.9 12 17.9Z', fill: col('shadow'), 'fill-opacity': 0.7, class: 'wm-k' }],
    // lantern room
    ['path', { d: 'M10 6.9H14V9.9H10Z', fill: col('accent'), class: 'wm-k' }],
    ['path', { d: 'M10 6.9H14V9.9H10ZM12 6.9V9.9', fill: 'none', stroke: col('c2'), 'stroke-width': 0.5, 'stroke-linejoin': 'round', class: 'wm-k' }],
    ['path', { d: gallery(), fill: url(1), class: 'wm-k' }],
    ['path', { d: cap(), fill: url(1), class: 'wm-k' }],
    ['circle', { cx: 12, cy: 3.4, r: 0.6, fill: col('c4'), class: 'wm-k' }],
    ['path', { d: 'M10.6 12.1L10.1 18.3', fill: 'none', stroke: col('shine'), 'stroke-opacity': 0.65, 'stroke-width': 0.55, 'stroke-linecap': 'round', class: 'wm-shine' }],
  ]
}
