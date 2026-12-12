// forge/hand/rangoli/vacuum.mjs — an upright vacuum cleaner: a violet stick handle with a T-grip on top, a tall saffron-glow body
// with a cream dust window, a wide magenta-violet floor head on two wheels, and a ribbed hose looping from the floor
// head up the side; the generated drawing read as a cloche and a broom. Motion: the hose wiggles (wm-a).
import { col } from '../../styles/_rangoli-core.mjs'
import { disc, sparkle } from '../../styles/_rangoli-motifs.mjs'

const st = (o, c) => ['stop', { offset: o, 'stop-color': c }]
const r2 = v => Math.round(v * 100) / 100
const BODY = dy => { const y = v => r2(v + dy); return `M9.9 ${y(7.2)}H13.1Q15.2 ${y(7.2)} 15.2 ${y(9.3)}V${y(17)}H7.8V${y(9.3)}Q7.8 ${y(7.2)} 9.9 ${y(7.2)}Z` }
const BASE = dy => { const y = v => r2(v + dy); return `M4 ${y(16.6)}H17.6Q20.6 ${y(16.6)} 20.6 ${y(18.9)}Q20.6 ${y(20.4)} 19.1 ${y(20.4)}H3.9Q2.4 ${y(20.4)} 2.4 ${y(18.7)}Q2.4 ${y(16.6)} 4 ${y(16.6)}Z` }
const HANDLE = 'M11.5 7.2V2.8M9.3 2.4H13.7'
const HOSE = 'M18.6 16.6C20.4 13.4 19.6 9.6 15.2 9.4'

export default function render(icon) {
  const name = (icon && icon.name) || 'vacuum'
  const id = n => `wg-rangoli-${name}-${n}`, url = n => `url(#${id(n)})`
  const ln = w => ({ fill: 'none', 'stroke-width': w, 'stroke-linecap': 'round', 'stroke-linejoin': 'round' })
  return [
    ['defs', {}, [
      ['radialGradient', { id: id(0), cx: 9, cy: 8, r: 13, gradientUnits: 'userSpaceOnUse' }, [st(0, col('c1')), st(0.3, col('c1')), st(1, col('c2'))]],
      ['linearGradient', { id: id(1), x1: 3, y1: 2, x2: 20, y2: 21, gradientUnits: 'userSpaceOnUse' }, [st(0, col('c3')), st(1, col('c4'))]],
    ]],
    ['path', { d: BODY(0.5) + BASE(0.5) + disc(6, 20.9, 1.5) + disc(17, 20.9, 1.5), fill: col('shadow'), 'fill-opacity': 0.45, class: 'wm-shadow' }],
    ['path', { d: HANDLE, ...ln(2), stroke: url(1), class: 'wm-k' }],
    ['path', { d: HOSE, ...ln(1.8), stroke: url(1), class: 'wm-a' }],
    ['path', { d: 'M19.1 14.3L20.3 14.6M19.2 12.2L20.3 11.9M17.9 10.4L18.6 9.5', ...ln(0.5), stroke: col('tint'), 'stroke-opacity': 0.85, class: 'wm-a' }],
    ['path', { d: BODY(0), fill: url(0), class: 'wm-k' }],
    ['path', { d: 'M10.1 9.2H12.9Q13.6 9.2 13.6 9.9V13Q13.6 13.7 12.9 13.7H10.1Q9.4 13.7 9.4 13V9.9Q9.4 9.2 10.1 9.2Z', fill: col('tint'), class: 'wm-k' }],
    ['path', { d: 'M10.1 12.3Q11 11.6 11.8 12.2Q12.6 12.8 12.9 12.1', ...ln(0.5), stroke: col('c3'), class: 'wm-k' }],
    ['path', { d: 'M8.7 15.6V9.6Q8.7 8.4 9.9 8.2', ...ln(0.5), stroke: col('shine'), 'stroke-opacity': 0.7, class: 'wm-shine' }],
    ['path', { d: disc(6, 20.4, 1.5) + disc(17, 20.4, 1.5), fill: col('shadow'), class: 'wm-k' }],
    ['path', { d: BASE(0), fill: url(1), class: 'wm-k' }],
    ['path', { d: disc(6, 20.4, 0.55) + disc(17, 20.4, 0.55), fill: col('tint'), class: 'wm-k' }],
    ['path', { d: 'M3.6 17.9Q3.8 17.4 4.5 17.4H9', ...ln(0.45), stroke: col('shine'), 'stroke-opacity': 0.6, class: 'wm-shine' }],
    ['path', { d: sparkle(5.2, 5, 1.7), fill: col('accent'), class: 'wm-deco' }],
  ]
}
