// forge/hand/rangoli/chinese-knot.mjs — a lucky knot hanging from a cord loop: a bold glow diamond woven into four by two
// cream bands, with an ear loop on each side, then a gold bead and a kumkum-to-violet tassel of strands below. Replaces
// the generated lattice that read as a kite. Motion: the knot sways from the loop (12 2); tassel wm-a swings from 12 15.5.
import { col } from '../../styles/_rangoli-core.mjs'

const N = 'chinese-knot'
const id = n => `wg-rangoli-${N}-${n}`, url = n => `url(#${id(n)})`
const st = (o, c) => ['stop', { offset: o, 'stop-color': c }]
const r2 = v => Math.round(v * 100) / 100
const diamond = (dy = 0) => {
  const y = v => r2(v + dy)
  return `M11.35 ${y(5.15)}Q12 ${y(4.5)} 12.65 ${y(5.15)}L16.85 ${y(9.35)}Q17.5 ${y(10)} 16.85 ${y(10.65)}L12.65 ${y(14.85)}` +
    `Q12 ${y(15.5)} 11.35 ${y(14.85)}L7.15 ${y(10.65)}Q6.5 ${y(10)} 7.15 ${y(9.35)}Z`
}
const TASSEL = 'M10.7 17.6H13.3V18.6L14.9 21.8Q15.2 22.6 14.3 22.6H9.7Q8.8 22.6 9.1 21.8L10.7 18.6Z'

export default function render() {
  return [
    ['defs', {}, [
      ['radialGradient', { id: id(0), cx: 10, cy: 7, r: 10, gradientUnits: 'userSpaceOnUse' }, [st(0, col('c1')), st(0.3, col('c1')), st(1, col('c2'))]],
      ['linearGradient', { id: id(1), x1: 6, y1: 2, x2: 18, y2: 22, gradientUnits: 'userSpaceOnUse' }, [st(0, col('c3')), st(1, col('c4'))]],
    ]],
    ['path', { d: diamond(0.55), fill: col('shadow'), 'fill-opacity': 0.45, class: 'wm-shadow' }],
    // hanging cord and ear loops
    ['path', { d: 'M12 3.6V5.2M13.1 2.5A1.1 1.1 0 1 1 10.9 2.5A1.1 1.1 0 1 1 13.1 2.5Z' +
      'M6.2 10A1.75 1.75 0 1 1 2.7 10A1.75 1.75 0 1 1 6.2 10ZM21.3 10A1.75 1.75 0 1 1 17.8 10A1.75 1.75 0 1 1 21.3 10Z',
      fill: 'none', stroke: url(1), 'stroke-width': 1.3, 'stroke-linecap': 'round', class: 'wm-k' }],
    ['path', { d: diamond(), fill: url(0), class: 'wm-k' }],
    // woven bands
    ['path', { d: 'M9.5 7.6L14.4 12.5M14.5 7.6L9.6 12.5', fill: 'none', stroke: col('edge'), 'stroke-width': 0.9, 'stroke-linecap': 'round', class: 'wm-k' }],
    ['path', { d: 'M8.1 9.6L11.6 6.1', fill: 'none', stroke: col('shine'), 'stroke-opacity': 0.7, 'stroke-width': 0.55, 'stroke-linecap': 'round', class: 'wm-shine' }],
    // bead and tassel
    ['path', { d: 'M12 15.4V16', fill: 'none', stroke: url(1), 'stroke-width': 1, class: 'wm-a' }],
    ['circle', { cx: 12, cy: 16.5, r: 1.05, fill: col('accent'), class: 'wm-a' }],
    ['path', { d: TASSEL, fill: url(1), class: 'wm-a' }],
    ['path', { d: 'M11.2 19.2L10.6 21.8M12 19.2V21.8M12.8 19.2L13.4 21.8', fill: 'none', stroke: col('shadow'), 'stroke-opacity': 0.4, 'stroke-width': 0.45, 'stroke-linecap': 'round', class: 'wm-a' }],
  ]
}
