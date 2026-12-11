// forge/hand/rangoli/hospital-bed.mjs — a side-view hospital bed: tall saffron headboard on the left, lower footboard on
// the right, a magenta-violet mattress with its head section raised and a cream pillow, two wheels below, and a plus
// badge in the top-right corner; the generated drawing was a bare bar on two wheels. Motion: the plus badge pulses (wm-s).
import { col } from '../../styles/_rangoli-core.mjs'
import { disc } from '../../styles/_rangoli-motifs.mjs'

const st = (o, c) => ['stop', { offset: o, 'stop-color': c }]
const r2 = v => Math.round(v * 100) / 100
// frame: headboard post, footboard post and the side rail as one outline, shifted down by dy
const frame = (dy = 0) => {
  const y = v => r2(v + dy)
  return `M2 ${y(6.6)}Q2 ${y(5.4)} 3.2 ${y(5.4)}Q4.4 ${y(5.4)} 4.4 ${y(6.6)}V${y(14.6)}H19.6V${y(11.4)}Q19.6 ${y(10.2)} 20.8 ${y(10.2)}` +
    `Q22 ${y(10.2)} 22 ${y(11.4)}V${y(18.6)}Q22 ${y(19.4)} 21.2 ${y(19.4)}Q20.4 ${y(19.4)} 20.4 ${y(18.6)}V${y(17)}H3.6V${y(18.6)}` +
    `Q3.6 ${y(19.4)} 2.8 ${y(19.4)}Q2 ${y(19.4)} 2 ${y(18.6)}Z`
}
// mattress with the head section raised
const MATTRESS = 'M5.2 13.8V10.4Q5.2 9.3 6.2 9.7L10.6 11.6Q11.2 11.9 11.9 11.9H18.4Q18.9 11.9 18.9 12.4V13.8Z'

export default function render(icon) {
  const name = (icon && icon.name) || 'hospital-bed'
  const id = n => `wg-rangoli-${name}-${n}`, url = n => `url(#${id(n)})`
  return [
    ['defs', {}, [
      ['radialGradient', { id: id(0), cx: 4, cy: 6, r: 20, gradientUnits: 'userSpaceOnUse' }, [st(0, col('c1')), st(0.3, col('c1')), st(1, col('c2'))]],
      ['linearGradient', { id: id(1), x1: 5, y1: 8, x2: 19, y2: 15, gradientUnits: 'userSpaceOnUse' }, [st(0, col('c3')), st(1, col('c4'))]],
    ]],
    ['path', { d: frame(0.5) + disc(6.2, 20.6, 1.6) + disc(17.8, 20.6, 1.6), fill: col('shadow'), 'fill-opacity': 0.45, class: 'wm-shadow' }],
    ['path', { d: MATTRESS, fill: url(1), class: 'wm-k' }],
    ['path', { d: 'M6.2 9.9Q5.5 8.4 6.8 8.3L9.3 9.2Q10.4 9.8 9.9 11Q9.6 11.5 8.9 11.2Z', fill: col('tint'), stroke: col('c4'), 'stroke-width': 0.5, 'stroke-linejoin': 'round', class: 'wm-k' }],
    ['path', { d: frame(), fill: url(0), class: 'wm-k' }],
    ['path', { d: 'M3.1 6.9V12.6M5.5 15.7H18', fill: 'none', stroke: col('shine'), 'stroke-opacity': 0.7, 'stroke-width': 0.55, 'stroke-linecap': 'round', class: 'wm-shine' }],
    ['path', { d: disc(6.2, 20.2, 1.6) + disc(17.8, 20.2, 1.6), fill: col('c4'), class: 'wm-k' }],
    ['path', { d: disc(6.2, 20.2, 0.6) + disc(17.8, 20.2, 0.6), fill: col('tint'), class: 'wm-k' }],
    // plus badge, moated in the free corner
    ['path', { d: disc(17.6, 5.2, 3.6), fill: url(1), class: 'wm-s' }],
    ['path', { d: 'M17.6 3.3V7.1M15.7 5.2H19.5', fill: 'none', stroke: col('shine'), 'stroke-width': 1.5, 'stroke-linecap': 'round', class: 'wm-s' }],
  ]
}
