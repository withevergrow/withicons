// forge/hand/suite/rat.mjs — a side-view rat: a blue bean body with a pointed snout, an orange nose and an eye, a round violet
// ear behind the head, two little feet and a long curling tail; the generated drawing read as a mole or slug.
const NAME = 'rat'
import { col } from '../../styles/_suite-core.mjs'

const id = n => `wg-suite-${NAME}-${n}`
const url = n => `url(#${id(n)})`
const stop = (offset, role, op) => ['stop', op == null ? { offset, 'stop-color': col(role) } : { offset, 'stop-color': col(role), 'stop-opacity': op }]
const lin = (n, x1, y1, x2, y2, stops) => ['linearGradient', { id: id(n), x1, y1, x2, y2, gradientUnits: 'userSpaceOnUse' }, stops]
const lipG = (n, role) => lin(n, 0, -40, 0, 80, [stop(0, role), stop(1, 'shadow')])
const sheenG = (n, x1, y1, x2, y2) => lin(n, x1, y1, x2, y2, [stop(0, 'shine', 0.3), stop(0.5, 'shine', 0), stop(0.5, 'shadow', 0), stop(1, 'shadow', 0.24)])
// move an absolute path (M L H V C A Z, numbers space-separated) down by dy: the depth lip
const YS = { M: [1], L: [1], H: [], V: [0], C: [1, 3, 5], A: [6], Z: [] }, PER = { M: 2, L: 2, H: 1, V: 1, C: 6, A: 7, Z: 1 }
const shift = (d, dy = 0.6) => d.replace(/([MLHVCAZ])([^MLHVCAZ]*)/g, (_, c, args) => {
  const n = (args.match(/-?\d*\.?\d+/g) || []).map(Number)
  return c + n.map((v, i) => YS[c].includes(i % PER[c]) ? +(v + dy).toFixed(2) : v).join(' ')
})

const BODY = 'M4.6 17.2C3.6 12.6 7.2 9.4 11.6 9.4C14.6 9.4 16.8 11 18.3 13.2L21.3 15C21.9 15.4 21.8 16.2 21.1 16.4L17.9 17.6C17.3 18.2 16.4 18.5 15.4 18.5H6.4C5.5 18.5 4.9 18 4.6 17.2Z'
const FEET = 'M8.2 17H9.8A1.1 1.1 0 0 1 10.9 18.1V19A1.1 1.1 0 0 1 9.8 20.1H8.2A1.1 1.1 0 0 1 7.1 19V18.1A1.1 1.1 0 0 1 8.2 17ZM14.2 17H15.8A1.1 1.1 0 0 1 16.9 18.1V19A1.1 1.1 0 0 1 15.8 20.1H14.2A1.1 1.1 0 0 1 13.1 19V18.1A1.1 1.1 0 0 1 14.2 17Z'

export default function render() {
  return [
    ['defs', {}, [
      lipG(0, 'c1'),
      sheenG(1, 3.6, 9.4, 21.8, 18.5),
    ]],
    // back plane: tail, feet, ear
    ['path', { d: 'M5.2 16.4C2.6 16.6 1.3 18.6 2.2 20.2C3.1 21.7 5.4 21.8 7.4 21.4', stroke: col('c2'), 'stroke-width': 1.4, 'stroke-linecap': 'round', fill: 'none', class: 'wm-a' }],
    ['path', { d: FEET, fill: col('c2'), class: 'wm-a' }],
    ['circle', { cx: 13.8, cy: 9.3, r: 3.1, fill: col('c2'), class: 'wm-a' }],
    ['circle', { cx: 13.8, cy: 9.1, r: 1.7, fill: col('tint'), 'fill-opacity': 0.55, class: 'wm-a' }],
    ['path', { d: shift(BODY), fill: url(0), class: 'wm-shadow' }],
    ['path', { d: BODY, fill: col('c1'), class: 'wm-k' }],
    ['path', { d: BODY, fill: url(1), class: 'wm-k' }],
    ['circle', { cx: 17.2, cy: 13.1, r: 0.85, fill: col('shadow'), class: 'wm-k' }],
    ['circle', { cx: 17.5, cy: 12.8, r: 0.28, fill: col('shine'), class: 'wm-shine' }],
    ['circle', { cx: 21.3, cy: 15.7, r: 0.8, fill: col('accent'), class: 'wm-k' }],
    ['path', { d: 'M6.4 12.6A6 6 0 0 1 9.6 10.6', stroke: col('shine'), 'stroke-width': 1, 'stroke-linecap': 'round', 'stroke-opacity': 0.45, fill: 'none', class: 'wm-shine' }],
  ]
}
