// forge/hand/suite/ham.mjs — a roast ham leg: a warm tapered meat body with a glaze highlight and scored lines, a pale fat band at the shank, and a light bone poking out to the top right with a rounded knuckle; the generated drawing was a round bomb with a knob.
import { col } from '../../styles/_suite-core.mjs'

const NAME = 'ham'
const id = n => `wg-suite-${NAME}-${n}`
const url = n => `url(#${id(n)})`
const stop = (offset, role, op) => ['stop', op == null ? { offset, 'stop-color': col(role) } : { offset, 'stop-color': col(role), 'stop-opacity': op }]
const lin = (n, x1, y1, x2, y2, stops) => ['linearGradient', { id: id(n), x1, y1, x2, y2, gradientUnits: 'userSpaceOnUse' }, stops]
const lipG = (n, role) => lin(n, 0, -40, 0, 80, [stop(0, role), stop(1, 'shadow')])
const sheenG = (n, x1, y1, x2, y2) => lin(n, x1, y1, x2, y2, [stop(0, 'shine', 0.3), stop(0.5, 'shine', 0), stop(0.5, 'shadow', 0), stop(1, 'shadow', 0.24)])
// shift an absolute path down by dy (for the depth lip)
const NY = { M: [1], L: [1], T: [1], H: [], V: [0], C: [1, 3, 5], S: [1, 3], Q: [1, 3], A: [6], Z: [] }
const NN = { M: 2, L: 2, T: 2, H: 1, V: 1, C: 6, S: 4, Q: 4, A: 7, Z: 0 }
const down = (d, dy = 0.6) => d.replace(/([MLTHVCSQAZ])([^MLTHVCSQAZ]*)/g, (m, c, a) => {
  const v = (a.match(/-?(?:\d+\.?\d*|\.\d+)/g) || []).map(Number)
  if (NN[c]) for (let i = 0; i < v.length; i++) if (NY[c].includes(i % NN[c])) v[i] = Math.round((v[i] + dy) * 100) / 100
  return c + v.join(' ')
})
const r2 = v => Math.round(v * 100) / 100
// one suite plane: deep lip just below, the hue, then the sheen
const plane = (d, role, lip, sheen, cls = 'wm-k') => [
  ['path', { d: down(d), fill: url(lip), class: cls === 'wm-k' ? 'wm-shadow' : cls }],
  ['path', { d, fill: col(role), class: cls }],
  ['path', { d, fill: url(sheen), class: cls }],
]

const MEAT = 'M14.5 6.75C11 4.75 5.25 6.25 3.75 11C2.25 15.75 5.25 20.5 10 20.5C14.75 20.5 18 16.5 17.25 11.5C17 10.25 16.75 9.25 16.25 8.5Z'
const FAT = 'M13.25 7.5A2.4 1.1 45 0 1 16.65 10.9A2.4 1.1 45 0 1 13.25 7.5Z'
const BONE = 'M14.25 8.25L17.1 5.4A1.65 1.65 0 1 1 19.6 3.3A1.65 1.65 0 1 1 19.1 7.4L15.75 9.75Z'

export default function render() {
  return [
    ['defs', {}, [lipG(0, 'accent'), sheenG(1, 2.5, 6, 17, 20.5), lipG(2, 'c4'), sheenG(3, 14.5, 2.5, 21.5, 10.25)]],
    // bone (behind the meat)
    ['path', { d: down(BONE), fill: url(2), class: 'wm-a' }],
    ['path', { d: BONE, fill: col('tint'), class: 'wm-a' }],
    ['path', { d: BONE, fill: url(3), class: 'wm-a' }],
    ...plane(MEAT, 'accent', 0, 1),
    ['path', { d: FAT, fill: col('tint'), class: 'wm-k' }],
    // scored glaze lines
    ['path', { d: 'M7.25 16.75L12.25 11.75M9.75 18.25L14.25 13.75M5.5 14.25L9.75 10', stroke: col('shadow'), 'stroke-width': 0.7, 'stroke-linecap': 'round', 'stroke-opacity': 0.3, class: 'wm-k' }],
    ['path', { d: 'M5.5 11.25C6.25 9.5 7.75 8.5 9.5 8.25', stroke: col('shine'), 'stroke-width': 1.1, 'stroke-linecap': 'round', 'stroke-opacity': 0.55, class: 'wm-shine' }],
  ]
}
