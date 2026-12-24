// forge/hand/suite/heart-handshake.mjs: one heart made of two clasped hands: a violet hand laid over a blue one, with two
// white finger creases
const NAME = 'heart-handshake'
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

const HEART = 'M12 21.2C12 21.2 2.1 15.6 2.1 9C2.1 5.7 4.6 3.1 7.6 3.1C9.4 3.1 11 4 12 5.4C13 4 14.6 3.1 16.4 3.1C19.4 3.1 21.9 5.7 21.9 9C21.9 15.6 12 21.2 12 21.2Z'
// the upper hand: the right lobe of the heart, its thumb reaching over the grip
const OVER = 'M12 5.4C13 4 14.6 3.1 16.4 3.1C19.4 3.1 21.9 5.7 21.9 9C21.9 10.65 21.28 12.24 20.35 13.69L16.2 10.75C15.3 10.1 14.2 10.2 13.4 11L11.9 12.5C10.9 13.5 9.4 13.6 8.4 12.6C7.4 11.6 7.5 10 8.5 9Z'

export default function render() {
  return [
    ['defs', {}, [lipG(0, 'c1'), sheenG(1, 2.1, 3.1, 21.9, 21.2), lipG(2, 'c2')]],
    ['path', { d: shift(HEART), fill: url(0), class: 'wm-shadow' }],
    ['path', { d: HEART, fill: col('c1'), class: 'wm-k' }],
    ['path', { d: shift(OVER), fill: url(2), class: 'wm-a' }],
    ['path', { d: OVER, fill: col('c2'), class: 'wm-a' }],
    ['path', { d: HEART, fill: url(1), class: 'wm-k' }],
    ['path', { d: 'M14.4 14L16.7 16.3M12 16.2L14.2 18.4', stroke: col('edge'), 'stroke-width': 1.5, 'stroke-linecap': 'round', fill: 'none', class: 'wm-a' }],
  ]
}
