// forge/hand/suite/egg.mjs — a fried egg seen from above: a wavy blue white with a round warm yolk sitting off centre,
// the yolk glinting; the generated drawing was a plain narrow egg that read as a water drop.
import { col } from '../../styles/_suite-core.mjs'

const NAME = 'egg'
const id = n => `wg-suite-${NAME}-${n}`
const url = n => `url(#${id(n)})`
const stop = (offset, role, op) => ['stop', op == null ? { offset, 'stop-color': col(role) } : { offset, 'stop-color': col(role), 'stop-opacity': op }]
const lin = (n, x1, y1, x2, y2, stops) => ['linearGradient', { id: id(n), x1, y1, x2, y2, gradientUnits: 'userSpaceOnUse' }, stops]

const WHITE = dy => `M4.25 ${9.5 + dy}C5.5 ${5.25 + dy} 9.75 ${3 + dy} 13.5 ${3.75 + dy}C17.25 ${4.5 + dy} 20.25 ${6.75 + dy} 20.75 ${10.5 + dy}C21.25 ${13.75 + dy} 19.5 ${15.5 + dy} 18.75 ${17.5 + dy}C17.9 ${19.9 + dy} 15.5 ${21.25 + dy} 12.5 ${20.75 + dy}C10.25 ${20.4 + dy} 9 ${19.25 + dy} 6.75 ${18.75 + dy}C3.75 ${18.1 + dy} 2.75 ${14.5 + dy} 4.25 ${9.5 + dy}Z`

export default function render() {
  return [
    ['defs', {}, [
      lin(0, 0, -40, 0, 80, [stop(0, 'c1'), stop(1, 'shadow')]),
      lin(1, 3, 3.5, 21, 21, [stop(0, 'shine', 0.3), stop(0.5, 'shine', 0), stop(0.5, 'shadow', 0), stop(1, 'shadow', 0.24)]),
      lin(2, 0, -30, 0, 60, [stop(0, 'accent'), stop(1, 'shadow')]),
      lin(3, 9, 8, 16, 15, [stop(0, 'shine', 0.32), stop(0.6, 'shine', 0), stop(1, 'shadow', 0.1)]),
    ]],
    ['path', { d: WHITE(0.6), fill: url(0), class: 'wm-shadow' }],
    ['path', { d: WHITE(0), fill: col('c1'), class: 'wm-k' }],
    ['path', { d: WHITE(0), fill: url(1), class: 'wm-k' }],
    ['circle', { cx: 12.25, cy: 11.85, r: 4.25, fill: url(2), class: 'wm-a' }],
    ['circle', { cx: 12.25, cy: 11.5, r: 4.25, fill: col('accent'), class: 'wm-a' }],
    ['circle', { cx: 12.25, cy: 11.5, r: 4.25, fill: url(3), class: 'wm-a' }],
    ['path', { d: 'M10 10.6A2.6 2.6 0 0 1 11.6 9.1', stroke: col('shine'), 'stroke-width': 1.1, 'stroke-linecap': 'round', 'stroke-opacity': 0.85, class: 'wm-shine' }],
    ['path', { d: 'M5.75 10.25C6.5 8 8 6.6 9.75 5.9', stroke: col('shine'), 'stroke-width': 1, 'stroke-linecap': 'round', 'stroke-opacity': 0.45, class: 'wm-shine' }],
  ]
}
