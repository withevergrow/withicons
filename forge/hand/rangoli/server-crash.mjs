// forge/hand/rangoli/server-crash.mjs — two equal stacked saffron rack units, each with cream status lights and a vent
// slot, and a violet lightning bolt (wm-s) striking down across the seam on the right, ringed in cream so it stands off
// the rack (the generated drawing was two mismatched blobs). Motion: the rack pulses (wm-k), the bolt flickers (wm-s).
import { col } from '../../styles/_rangoli-core.mjs'
import { disc, sparkle } from '../../styles/_rangoli-motifs.mjs'

const st = (o, c) => ['stop', { offset: o, 'stop-color': c }]
const r2 = v => Math.round(v * 100) / 100
const unit = (y, dy = 0) => {
  const a = r2(y + dy), b = r2(y + 7 + dy)
  return `M4.6 ${a}H15.4Q17.6 ${a} 17.6 ${r2(y + 2.2 + dy)}V${r2(y + 4.8 + dy)}Q17.6 ${b} 15.4 ${b}H4.6Q2.4 ${b} 2.4 ${r2(y + 4.8 + dy)}V${r2(y + 2.2 + dy)}Q2.4 ${a} 4.6 ${a}Z`
}
const BOLT = 'M17.2 6.2H21.8L19.6 11.6H22.4L15.8 21.8L17.4 14.6H14.6Z'

export default function render(icon) {
  const name = (icon && icon.name) || 'server-crash'
  const id = n => `wg-rangoli-${name}-${n}`, url = n => `url(#${id(n)})`
  const lights = y => disc(5.4, y + 3.5, 0.85) + disc(8.1, y + 3.5, 0.85)
  const slot = y => `M10.6 ${y + 3.5}H13.6`
  return [
    ['defs', {}, [
      ['radialGradient', { id: id(0), cx: 6, cy: 4, r: 18, gradientUnits: 'userSpaceOnUse' }, [st(0, col('c1')), st(0.3, col('c1')), st(1, col('c2'))]],
      ['linearGradient', { id: id(1), x1: 20, y1: 6, x2: 15, y2: 22, gradientUnits: 'userSpaceOnUse' }, [st(0, col('c3')), st(1, col('c4'))]],
    ]],
    ['path', { d: unit(3, 0.55) + unit(12, 0.55), fill: col('shadow'), 'fill-opacity': 0.45, class: 'wm-shadow' }],
    ['path', { d: unit(3) + unit(12), fill: url(0), class: 'wm-k' }],
    ['path', { d: lights(3) + lights(12), fill: col('tint'), class: 'wm-k' }],
    ['path', { d: disc(5.4, 6.5, 0.4), fill: col('c3'), class: 'wm-k' }],
    ['path', { d: slot(3) + slot(12), fill: 'none', stroke: col('shadow'), 'stroke-opacity': 0.45, 'stroke-width': 0.8, 'stroke-linecap': 'round', class: 'wm-k' }],
    ['path', { d: 'M3.4 8.2V5.2Q3.4 4 4.6 4H9', fill: 'none', stroke: col('shine'), 'stroke-opacity': 0.7, 'stroke-width': 0.55, 'stroke-linecap': 'round', 'stroke-linejoin': 'round', class: 'wm-shine' }],
    // the bolt over the seam
    ['path', { d: BOLT, fill: url(1), stroke: col('tint'), 'stroke-width': 0.9, 'stroke-linejoin': 'round', 'paint-order': 'stroke', class: 'wm-s' }],
    ['path', { d: sparkle(21.2, 2.6, 1.3), fill: col('accent'), class: 'wm-deco' }],
  ]
}
