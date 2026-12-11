// forge/hand/rangoli/lamp-ceiling.mjs — a hanging ceiling lamp: a violet ceiling canopy and cord, a wide saffron-glow
// dome shade with a row of cream rangoli dots along its rim, a golden bulb peeping out below and three short rays;
// the generated drawing (rods and a tiny flame) read as a campfire. Motion: the lamp sways from the ceiling, the
// bulb and rays flicker (wm-a).
import { col } from '../../styles/_rangoli-core.mjs'
import { disc } from '../../styles/_rangoli-motifs.mjs'

const st = (o, c) => ['stop', { offset: o, 'stop-color': c }]
const r2 = v => Math.round(v * 100) / 100
const SHADE = dy => { const y = v => r2(v + dy); return `M3.6 ${y(13.4)}C3.6 ${y(8.9)} 7.4 ${y(6.2)} 12 ${y(6.2)}C16.6 ${y(6.2)} 20.4 ${y(8.9)} 20.4 ${y(13.4)}Q20.4 ${y(14.2)} 19.6 ${y(14.2)}H4.4Q3.6 ${y(14.2)} 3.6 ${y(13.4)}Z` }

export default function render(icon) {
  const name = (icon && icon.name) || 'lamp-ceiling'
  const id = n => `wg-rangoli-${name}-${n}`, url = n => `url(#${id(n)})`
  const ln = w => ({ fill: 'none', 'stroke-width': w, 'stroke-linecap': 'round', 'stroke-linejoin': 'round' })
  return [
    ['defs', {}, [
      ['radialGradient', { id: id(0), cx: 8.5, cy: 7.5, r: 13, gradientUnits: 'userSpaceOnUse' }, [st(0, col('c1')), st(0.3, col('c1')), st(1, col('c2'))]],
      ['linearGradient', { id: id(1), x1: 6, y1: 1, x2: 18, y2: 22, gradientUnits: 'userSpaceOnUse' }, [st(0, col('c3')), st(1, col('c4'))]],
    ]],
    ['path', { d: 'M12 2.4V6.6', ...ln(1.1), stroke: col('c4'), class: 'wm-k' }],
    ['path', { d: 'M9.6 1.2H14.4Q15.2 1.2 15.2 2V2.2Q15.2 3 14.4 3H9.6Q8.8 3 8.8 2.2V2Q8.8 1.2 9.6 1.2Z', fill: url(1), class: 'wm-k' }],
    ['path', { d: disc(12, 14.4, 2.6), fill: col('accent'), class: 'wm-a' }],
    ['path', { d: 'M12 19V21.4M8.1 17.6L6.5 19.2M15.9 17.6L17.5 19.2', ...ln(1.6), stroke: url(1), class: 'wm-a' }],
    ['path', { d: SHADE(0.5), fill: col('shadow'), 'fill-opacity': 0.45, class: 'wm-shadow' }],
    ['path', { d: SHADE(0), fill: url(0), class: 'wm-k' }],
    ['path', { d: [6.2, 8.8, 11.4, 14, 16.6].map(x => disc(x + 0.6, 12.2, 0.55)).join(''), fill: col('tint'), class: 'wm-k' }],
    ['path', { d: 'M5.1 10.8C5.6 8.9 7.4 7.5 9.6 7.1', ...ln(0.55), stroke: col('shine'), 'stroke-opacity': 0.7, class: 'wm-shine' }],
  ]
}
