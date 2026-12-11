// forge/hand/rangoli/message-circle-reply.mjs — a round festive-glow speech bubble with a pointed tail at the lower left, a bold magenta-to-violet reply arrow (hook shaft, open head pointing left) and one Diwali twinkle in the free corner; the generated drawing hid the bubble inside a petal ring and the arrow was muddy. Arrow is wm-a (nudges left).
import { col } from '../../styles/_rangoli-core.mjs'
import { sparkle, disc } from '../../styles/_rangoli-motifs.mjs'

const r2 = v => Math.round(v * 100) / 100
const st = (o, c) => ['stop', { offset: o, 'stop-color': c }]
// bubble: circle (12.75, 11.25) r 9 with a pointed tail at the lower left (same body as message-circle)
const bubble = (dy = 0) => {
  const y = v => r2(v + dy)
  return `M10.42 ${y(19.94)}A9 9 0 1 0 4.29 ${y(14.33)}C4.55 ${y(16.35)} 3.95 ${y(18.35)} 3.12 ${y(19.85)}` +
    `Q2.6 ${y(20.85)} 3.05 ${y(21.25)}Q3.45 ${y(21.6)} 4.35 ${y(21.3)}C6.3 ${y(20.7)} 8.45 ${y(20.15)} 10.42 ${y(19.94)}Z`
}

export default function render(icon) {
  const name = (icon && icon.name) || 'message-circle-reply'
  const id = n => `wg-rangoli-${name}-${n}`, url = n => `url(#${id(n)})`
  return [
    ['defs', {}, [
      ['radialGradient', { id: id(0), cx: 8.3, cy: 6.6, r: 23.2, gradientUnits: 'userSpaceOnUse' },
        [st(0, col('c1')), st(0.3, col('c1')), st(1, col('c2'))]],
      ['linearGradient', { id: id(1), x1: 8, y1: 6, x2: 17, y2: 17, gradientUnits: 'userSpaceOnUse' },
        [st(0, col('c3')), st(1, col('c4'))]],
    ]],
    ['path', { d: bubble(0.5), fill: col('shadow'), 'fill-opacity': 0.5, class: 'wm-shadow' }],
    ['path', { d: bubble(), fill: url(0), class: 'wm-k' }],
    ['path', { d: 'M18.97 5.45A8.5 8.5 0 1 0 6.95 17.47A8.5 8.5 0 0 1 18.97 5.45Z', fill: col('shine'), 'fill-opacity': 0.7, class: 'wm-shine' }],
    ['path', { d: 'M9.4 11H13.6Q16.6 11 16.6 14V15.1M11.9 7.9L8.8 11L11.9 14.1', stroke: url(1), 'stroke-width': 2.3, 'stroke-linecap': 'round', 'stroke-linejoin': 'round', class: 'wm-a' }],
    ['path', { d: sparkle(20.6, 3.4, 1.55), fill: col('accent'), class: 'wm-deco' }],
  ]
}
