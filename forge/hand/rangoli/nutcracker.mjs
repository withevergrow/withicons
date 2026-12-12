// forge/hand/rangoli/nutcracker.mjs — a simple tall toy soldier: a tall kumkum-violet shako hat with a gold band, a
// light face with dark eyes and a big moustache, a glowing jacket with a dark belt and gold buckle, and two legs with
// dark boots; no sparkles (the generated drawing was an unreadable stack). Motion: whole figure rocks; parts wm-k.
import { col } from '../../styles/_rangoli-core.mjs'

const N = 'nutcracker'
const id = n => `wg-rangoli-${N}-${n}`, url = n => `url(#${id(n)})`
const st = (o, c) => ['stop', { offset: o, 'stop-color': c }]
const rr = (x0, y0, x1, y1, r) => `M${x0 + r} ${y0}H${x1 - r}A${r} ${r} 0 0 1 ${x1} ${y0 + r}V${y1 - r}A${r} ${r} 0 0 1 ${x1 - r} ${y1}H${x0 + r}A${r} ${r} 0 0 1 ${x0} ${y1 - r}V${y0 + r}A${r} ${r} 0 0 1 ${x0 + r} ${y0}Z`

export default function render() {
  const hat = 'M8.6 7.4V3.4C8.6 2.4 9.4 1.6 10.4 1.6H13.6C14.6 1.6 15.4 2.4 15.4 3.4V7.4Z'
  const coat = rr(7.6, 12.6, 16.4, 18.2, 1.6)
  const legs = rr(8.6, 17.6, 11.4, 21.6, 0.8) + rr(12.6, 17.6, 15.4, 21.6, 0.8)
  const face = rr(8.9, 7, 15.1, 12.9, 1.2)
  return [
    ['defs', {}, [
      ['radialGradient', { id: id(0), cx: 9.5, cy: 13, r: 9, gradientUnits: 'userSpaceOnUse' }, [st(0, col('c1')), st(0.3, col('c1')), st(1, col('c2'))]],
      ['linearGradient', { id: id(1), x1: 8, y1: 1.5, x2: 16, y2: 22, gradientUnits: 'userSpaceOnUse' }, [st(0, col('c3')), st(1, col('c4'))]],
    ]],
    ['ellipse', { cx: 12, cy: 22.2, rx: 5, ry: 0.7, fill: col('shadow'), 'fill-opacity': 0.35, class: 'wm-shadow' }],
    ['path', { d: rr(7.6, 13.2, 16.4, 18.8, 1.6), fill: col('shadow'), 'fill-opacity': 0.4, class: 'wm-shadow' }],
    ['path', { d: legs, fill: url(1), class: 'wm-k' }],
    ['path', { d: rr(8.3, 19.8, 11.7, 21.8, 0.8) + rr(12.3, 19.8, 15.7, 21.8, 0.8), fill: col('ink'), stroke: col('shadow'), 'stroke-width': 0.3, class: 'wm-k' }],
    ['path', { d: coat, fill: url(0), class: 'wm-k' }],
    ['path', { d: 'M7.6 15.4H16.4V16.7H7.6Z', fill: col('ink'), class: 'wm-k' }],
    ['path', { d: rr(11.1, 15.1, 12.9, 17, 0.4), fill: col('accent'), class: 'wm-k' }],
    ['path', { d: 'M12 12.9V15.1', stroke: col('edge'), 'stroke-width': 0.6, 'stroke-linecap': 'round', class: 'wm-k' }],
    ['path', { d: face, fill: col('tint'), stroke: col('c1'), 'stroke-width': 0.5, class: 'wm-k' }],
    ['path', { d: hat, fill: url(1), class: 'wm-k' }],
    ['path', { d: 'M8.2 6.4H15.8V7.8H8.2Z', fill: col('accent'), class: 'wm-k' }],
    ['circle', { cx: 12, cy: 4.4, r: 0.85, fill: col('accent'), class: 'wm-k' }],
    ['circle', { cx: 10.6, cy: 9.2, r: 0.65, fill: col('ink'), class: 'wm-k' }],
    ['circle', { cx: 13.4, cy: 9.2, r: 0.65, fill: col('ink'), class: 'wm-k' }],
    ['path', { d: 'M12 10.6C11.4 10.3 10 10.3 9.6 11.3C10.6 11.7 11.5 11.5 12 11.1C12.5 11.5 13.4 11.7 14.4 11.3C14 10.3 12.6 10.3 12 10.6Z', fill: col('ink'), class: 'wm-k' }],
    ['path', { d: 'M10.6 12.2H13.4', stroke: col('c2'), 'stroke-width': 0.6, 'stroke-linecap': 'round', class: 'wm-k' }],
    ['path', { d: 'M9.4 6V3.3C9.4 2.8 9.8 2.4 10.3 2.4', fill: 'none', stroke: col('shine'), 'stroke-opacity': 0.6, 'stroke-width': 0.5, 'stroke-linecap': 'round', class: 'wm-shine' }],
  ]
}
