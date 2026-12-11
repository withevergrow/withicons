// forge/hand/suite/worm.mjs — a teal caterpillar inching along: a thick arched body with light ring inlays between its
// segments, a round head at the right with an eye and a little violet antenna; the generated lump read as a bandage.
const NAME = 'worm'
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
import { parsePath, resample, ribbon, circle, setD } from '../../kernel/geom.mjs'
import { normalize, unionSets, solid } from '../../kernel/bool.mjs'

const SPINE = resample(parsePath('M3.4 18C6.2 18 7.2 11.2 11 11.2C14.6 11.2 14.6 17 17.6 16.4')[0].pts, 0.25).map(o => o.p)
const W = u => 4.8 - 1.4 * Math.max(0, 0.35 - u) / 0.35
const f = n => +n.toFixed(2)

export default function render() {
  const body = setD(unionSets([solid(ribbon(SPINE, (t, i, u) => W(u))), normalize(circle(SPINE[0][0], SPINE[0][1], 1.7, 0.15))]), 0.02)
  const head = 'M15.6 14A3.3 3.3 0 1 0 22.2 14A3.3 3.3 0 1 0 15.6 14Z'
  const rings = [0.16, 0.32, 0.48, 0.64, 0.8].map(u => {
    const i = Math.round(u * (SPINE.length - 1)), p = SPINE[i], q = SPINE[i + 1]
    const tx = q[0] - p[0], ty = q[1] - p[1], l = Math.hypot(tx, ty), h = W(u) / 2 - 0.75
    return `M${f(p[0] - ty / l * h)} ${f(p[1] + tx / l * h)}L${f(p[0] + ty / l * h)} ${f(p[1] - tx / l * h)}`
  }).join('')
  return [
    ['defs', {}, [
      lipG(0, 'c3'),
      sheenG(1, 1.7, 9, 20, 20),
      lipG(2, 'c1'),
      sheenG(3, 15.6, 10.7, 22.2, 17.3),
    ]],
    ['path', { d: 'M19.6 10.9L20.6 7.6', stroke: col('c2'), 'stroke-width': 1.1, 'stroke-linecap': 'round', fill: 'none', class: 'wm-a' }],
    ['circle', { cx: 20.8, cy: 7, r: 1.1, fill: col('c2'), class: 'wm-a' }],
    ['path', { d: shift(body), fill: url(0), class: 'wm-shadow' }],
    ['path', { d: body, fill: col('c3'), class: 'wm-k' }],
    ['path', { d: body, fill: url(1), class: 'wm-k' }],
    ['path', { d: rings, stroke: col('edge'), 'stroke-width': 0.9, 'stroke-linecap': 'round', 'stroke-opacity': 0.7, fill: 'none', class: 'wm-k' }],
    ['path', { d: shift(head), fill: url(2), class: 'wm-shadow' }],
    ['path', { d: head, fill: col('c1'), class: 'wm-k' }],
    ['path', { d: head, fill: url(3), class: 'wm-k' }],
    ['circle', { cx: 19.6, cy: 13.4, r: 0.9, fill: col('shadow'), class: 'wm-k' }],
    ['circle', { cx: 19.9, cy: 13.1, r: 0.3, fill: col('shine'), class: 'wm-shine' }],
  ]
}
