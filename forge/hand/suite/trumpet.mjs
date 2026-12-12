// forge/hand/suite/trumpet.mjs — a trumpet side-on: mouthpiece left, a blue lead pipe into a wide flared bell on the
// right, a violet tubing loop curling back underneath, and three valve casings with press buttons on top (wm-a); the
// generated drawing was a tube with stubs that read as a megaphone.
import { col } from '../../styles/_suite-core.mjs'

const NAME = 'trumpet'
const id = n => `wg-suite-${NAME}-${n}`
const url = n => `url(#${id(n)})`
const stop = (offset, role, op) => ['stop', op == null ? { offset, 'stop-color': col(role) } : { offset, 'stop-color': col(role), 'stop-opacity': op }]
const lin = (n, x1, y1, x2, y2, stops) => ['linearGradient', { id: id(n), x1, y1, x2, y2, gradientUnits: 'userSpaceOnUse' }, stops]
const lipG = (n, role) => lin(n, 0, -40, 0, 80, [stop(0, role), stop(1, 'shadow')])
const sheenG = (n, x1, y1, x2, y2) => lin(n, x1, y1, x2, y2, [stop(0, 'shine', 0.3), stop(0.5, 'shine', 0), stop(0.5, 'shadow', 0), stop(1, 'shadow', 0.24)])

// lead pipe + bell as one plane (pipe y 9.25-11.25, bell flaring to a tall rim at the right)
const body = (dy = 0) => {
  const y = v => Math.round((v + dy) * 100) / 100
  return `M4 ${y(9.25)}H14.5C17.75 ${y(9.25)} 19.75 ${y(7.5)} 21 ${y(4.75)}A0.9 0.9 0 0 1 22.25 ${y(5.1)}V${y(15.4)}A0.9 0.9 0 0 1 21 ${y(15.75)}C19.75 ${y(13)} 17.75 ${y(11.25)} 14.5 ${y(11.25)}H4Z`
}
const MOUTH = 'M1.75 8.5H2.5L4.25 9.5V11L2.5 12H1.75Z'
// tubing loop curling back under the valves
const LOOP = 'M6 10.25C3.75 10.5 3.5 15.75 6.25 15.75H15C17.25 15.75 17.75 12.25 16 10.75'
const VX = [7.5, 10.25, 13]
const casing = (x, dy = 0) => ['rect', { x: x - 0.9, y: 7.25 + dy, width: 1.8, height: 9.75, rx: 0.6 }]

export default function render() {
  const out = [
    ['defs', {}, [
      lipG(0, 'c1'),
      sheenG(1, 2, 4.5, 22.5, 16),
      sheenG(2, 6, 7, 15, 17),
    ]],
    ['path', { d: LOOP, stroke: col('c2'), 'stroke-width': 1.75, 'stroke-linecap': 'round', class: 'wm-k' }],
    ['path', { d: body(0.6), fill: url(0), class: 'wm-shadow' }],
    ['path', { d: body(), fill: col('c1'), class: 'wm-k' }],
    ['path', { d: body(), fill: url(1), class: 'wm-k' }],
    // bell mouth: a lighter rim face
    ['path', { d: 'M21.6 5.6V14.9', stroke: col('edge'), 'stroke-width': 0.8, 'stroke-linecap': 'round', 'stroke-opacity': 0.6, class: 'wm-k' }],
    ['path', { d: MOUTH, fill: col('c4'), class: 'wm-k' }],
  ]
  for (const x of VX) {
    const [t, a] = casing(x)
    out.push([t, { ...a, fill: col('c4'), class: 'wm-k' }], [t, { ...a, fill: url(2), class: 'wm-k' }])
  }
  for (const x of VX) {
    out.push(
      ['rect', { x: x - 0.4, y: 5.25, width: 0.8, height: 2.5, fill: col('c2'), class: 'wm-a' }],
      ['rect', { x: x - 1.1, y: 4, width: 2.2, height: 1.5, rx: 0.75, fill: col('c2'), class: 'wm-a' }],
    )
  }
  return out
}
