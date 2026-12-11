// forge/hand/suite/ice-cream-bowl.mjs — a sundae: a blue footed bowl holding three distinct scoops (light blue, teal, violet), a striped wafer tucked in at the right and an orange cherry on top; the generated drawing was a dome in a flat bowl.
import { col } from '../../styles/_suite-core.mjs'

const NAME = 'ice-cream-bowl'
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

const scoop = (cx, cy, r) => `M${cx - r} ${cy}A${r} ${r} 0 1 1 ${cx + r} ${cy}A${r} ${r} 0 1 1 ${cx - r} ${cy}Z`
const BOWL = 'M3 13H21C21 16.75 17.25 18.75 12 18.75C6.75 18.75 3 16.75 3 13Z'
const FOOT = 'M10.5 18.25H13.5L14 19.5H15.5A1 1 0 0 1 15.5 21.5H8.5A1 1 0 0 1 8.5 19.5H10Z'
const WAFER = 'M16.5 9.25L19.25 4.75L21 5.75L18.75 10.25Z'

export default function render() {
  return [
    ['defs', {}, [
      lipG(0, 'c1'), sheenG(1, 3, 13, 21, 21.5),
      sheenG(2, 4, 8, 12, 16), sheenG(3, 12, 8, 20, 16), sheenG(4, 8.5, 5, 15.5, 12), lipG(5, 'accent'),
    ]],
    ['path', { d: WAFER, fill: col('tint'), stroke: col('tint'), 'stroke-width': 0.5, 'stroke-linejoin': 'round', class: 'wm-a' }],
    ['path', { d: 'M17.4 8.4L19.9 9.6M18.3 6.9L20.6 8.2', stroke: col('c4'), 'stroke-width': 0.5, 'stroke-opacity': 0.8, class: 'wm-a' }],
    ['path', { d: scoop(7.75, 12, 3.25), fill: col('c4'), class: 'wm-a' }],
    ['path', { d: scoop(7.75, 12, 3.25), fill: url(2), class: 'wm-a' }],
    ['path', { d: scoop(16.25, 12, 3.25), fill: col('c3'), class: 'wm-a' }],
    ['path', { d: scoop(16.25, 12, 3.25), fill: url(3), class: 'wm-a' }],
    ['path', { d: scoop(12, 9, 3.25), fill: col('c2'), class: 'wm-a' }],
    ['path', { d: scoop(12, 9, 3.25), fill: url(4), class: 'wm-a' }],
    ['path', { d: 'M10 7.75A2.25 2.25 0 0 1 11.5 6.25', stroke: col('shine'), 'stroke-width': 0.8, 'stroke-linecap': 'round', 'stroke-opacity': 0.55, class: 'wm-shine' }],
    // cherry
    ['path', { d: 'M12.5 4.5C12.75 3.25 13.5 2.25 14.5 1.75', stroke: col('c3'), 'stroke-width': 0.8, 'stroke-linecap': 'round', class: 'wm-a' }],
    ['circle', { cx: 12.25, cy: 5.35, r: 1.5, fill: url(5), class: 'wm-a' }],
    ['circle', { cx: 12.25, cy: 4.85, r: 1.5, fill: col('accent'), class: 'wm-a' }],
    ['circle', { cx: 11.75, cy: 4.35, r: 0.45, fill: col('shine'), 'fill-opacity': 0.7, class: 'wm-shine' }],
    // bowl and foot
    ...plane(FOOT, 'c1', 0, 1),
    ...plane(BOWL, 'c1', 0, 1),
    ['path', { d: 'M3.6 13.75H20.4', stroke: col('edge'), 'stroke-width': 0.8, 'stroke-linecap': 'round', 'stroke-opacity': 0.6, class: 'wm-k' }],
  ]
}
