// forge/hand/suite/snake.mjs — a teal snake in a tapered S coil: a distinct rounded-triangle head at the top right with an eye
// and an orange forked tongue, the body thinning to a pointed tail, a light belly band along the coil.
const NAME = 'snake'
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
import { parsePath, resample, ribbon, setD } from '../../kernel/geom.mjs'
import { normalize, unionSets, solid } from '../../kernel/bool.mjs'

const SPINE = resample(parsePath('M15.5 6.4C10.5 4.4 4.2 6.2 5.6 10.2C7 14 17.6 11.2 18.2 15.6C18.8 19.8 11.5 20.9 3.6 19.4')[0].pts, 0.25).map(o => o.p)
const W = u => 4.3 - 3.7 * Math.pow(u, 1.4)
const HEAD = 'M13.8 4.2C15.2 2.5 18.6 2.9 20.8 5.2C21.6 6 21.4 7 20.5 7.5C18.2 9.1 15.3 9.7 13.9 8.5C12.9 7.4 12.9 5.3 13.8 4.2Z'
const f = n => +n.toFixed(2)

export default function render() {
  const body = setD(unionSets([solid(ribbon(SPINE, (t, i, u) => W(u))), normalize(parsePath(HEAD)[0].pts)]), 0.02)
  // belly band: a line along the coil, offset to one side
  const n0 = Math.round(SPINE.length * 0.12), n1 = Math.round(SPINE.length * 0.8), pts = []
  for (let i = n0; i <= n1; i += 3) {
    const p = SPINE[i], q = SPINE[Math.min(i + 1, SPINE.length - 1)], tx = q[0] - p[0], ty = q[1] - p[1], l = Math.hypot(tx, ty) || 1
    const o = W(i / (SPINE.length - 1)) * 0.22
    pts.push(`${f(p[0] - ty / l * o)} ${f(p[1] + tx / l * o)}`)
  }
  return [
    ['defs', {}, [
      lipG(0, 'c3'),
      sheenG(1, 3.6, 3, 21.5, 20.5),
    ]],
    ['path', { d: 'M20.9 6.6H22.2L23.2 5.5M22.2 6.6L23.2 7.7', stroke: col('accent'), 'stroke-width': 0.8, 'stroke-linecap': 'round', 'stroke-linejoin': 'round', fill: 'none', class: 'wm-a' }],
    ['path', { d: shift(body), fill: url(0), class: 'wm-shadow' }],
    ['path', { d: body, fill: col('c3'), class: 'wm-k' }],
    ['path', { d: body, fill: url(1), class: 'wm-k' }],
    ['path', { d: 'M' + pts.join('L'), stroke: col('edge'), 'stroke-width': 1, 'stroke-linecap': 'round', 'stroke-linejoin': 'round', 'stroke-opacity': 0.55, fill: 'none', class: 'wm-k' }],
    ['circle', { cx: 17.6, cy: 5.4, r: 0.9, fill: col('shadow'), class: 'wm-k' }],
    ['circle', { cx: 17.9, cy: 5.1, r: 0.3, fill: col('shine'), class: 'wm-shine' }],
  ]
}
