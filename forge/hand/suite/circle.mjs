// forge/hand/suite/circle.mjs — a plain filled blue disc with the suite sheen, a lip below and a soft shine arc, matching the
// circle-* siblings' discs; the generated drawing was a thick ring whose empty middle read as a blank button.
import { col } from '../../styles/_suite-core.mjs'

const NAME = 'circle'
const id = n => `wg-suite-${NAME}-${n}`
const url = n => `url(#${id(n)})`
const stop = (offset, role, op) => ['stop', op == null ? { offset, 'stop-color': col(role) } : { offset, 'stop-color': col(role), 'stop-opacity': op }]
const lin = (n, x1, y1, x2, y2, stops) => ['linearGradient', { id: id(n), x1, y1, x2, y2, gradientUnits: 'userSpaceOnUse' }, stops]
const lipG = (n, role) => lin(n, 0, -40, 0, 80, [stop(0, role), stop(1, 'shadow')])
const sheenG = (n, x1, y1, x2, y2) => lin(n, x1, y1, x2, y2, [stop(0, 'shine', 0.3), stop(0.5, 'shine', 0), stop(0.5, 'shadow', 0), stop(1, 'shadow', 0.24)])
const r2 = v => Math.round(v * 100) / 100

const disc = (dy = 0) => `M2 ${12 + dy}A10 10 0 1 1 22 ${12 + dy}A10 10 0 1 1 2 ${12 + dy}Z`

export default function render() {
  return [
    ['defs', {}, [lipG(0, 'c1'), sheenG(1, 2, 2, 22, 22)]],
    ['path', { d: disc(0.6), fill: url(0), class: 'wm-shadow' }],
    ['path', { d: disc(), fill: col('c1'), class: 'wm-k' }],
    ['path', { d: disc(), fill: url(1), class: 'wm-k' }],
    ['path', { d: 'M5.1 10.2A7.2 7.2 0 0 1 10.2 5.1', stroke: col('shine'), 'stroke-width': 1.5, 'stroke-linecap': 'round', 'stroke-opacity': 0.55, class: 'wm-shine' }],
  ]
}
