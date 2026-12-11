// forge/hand/suite/shrimp.mjs — an orange shrimp in a clear C-curl: a tapering segmented body arching over the top with light
// ring inlays, a fan tail tucked underneath, a head with a pointed rostrum and an eye, two violet antennae sweeping up.
const NAME = 'shrimp'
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
import { ribbon, circle, setD } from '../../kernel/geom.mjs'
import { normalize, unionSets, solid, roundStrokeSet } from '../../kernel/bool.mjs'

const CX = 11.2, CY = 11.6, R = 5.6
const at = deg => { const a = deg * Math.PI / 180; return [CX + R * Math.cos(a), CY + R * Math.sin(a)] }
const SPINE = []
for (let d = 10; d >= -226; d -= 4) SPINE.push(at(d))
const W = u => 5.4 - 2.4 * u
const f = n => +n.toFixed(2)

export default function render() {
  const body = solid(ribbon(SPINE, (t, i, u) => W(u)))
  const head = normalize([[14.6, 10.6], [16.3, 9.6], [18.4, 9.7], [21.6, 11.4], [18.8, 12.4], [19.4, 13.4], [17.6, 15.2], [15.4, 15.3], [14.2, 13.8]])
  const end = SPINE.at(-1), tip = (deg, L) => { const a = deg * Math.PI / 180; return [end[0] + L * Math.cos(a), end[1] + L * Math.sin(a)] }
  const fan = unionSets([2, 40, 78].map(a => roundStrokeSet([end, tip(a, a === 40 ? 4.6 : 3.9)], 2.2)))
  const all = setD(unionSets([body, head, fan, normalize(circle(end[0], end[1], 1.4, 0.2))]), 0.02)
  // ring inlays across the body
  const rings = [0.16, 0.32, 0.48, 0.64, 0.8].map(u => {
    const i = Math.round(u * (SPINE.length - 1)), p = SPINE[i], q = SPINE[i + 1]
    const tx = q[0] - p[0], ty = q[1] - p[1], l = Math.hypot(tx, ty), nx = -ty / l, ny = tx / l, h = W(u) / 2 - 0.8
    return `M${f(p[0] + nx * h)} ${f(p[1] + ny * h)}L${f(p[0] - nx * h)} ${f(p[1] - ny * h)}`
  }).join('')
  return [
    ['defs', {}, [
      lipG(0, 'accent'),
      sheenG(1, 4, 3, 20, 20),
    ]],
    ['path', { d: 'M18.6 10.2C19.6 7 20.6 5 22.6 3.6M17.4 9.9C17.2 6.6 17.8 4 19.4 2.2', stroke: col('c2'), 'stroke-width': 1, 'stroke-linecap': 'round', fill: 'none', class: 'wm-a' }],
    ['path', { d: shift(all), fill: url(0), class: 'wm-shadow' }],
    ['path', { d: all, fill: col('accent'), class: 'wm-k' }],
    ['path', { d: all, fill: url(1), class: 'wm-k' }],
    ['path', { d: rings + 'M15.2 10.8C14.6 12 14.6 13.4 15.4 14.6', stroke: col('edge'), 'stroke-width': 0.8, 'stroke-linecap': 'round', 'stroke-opacity': 0.75, fill: 'none', class: 'wm-k' }],
    ['circle', { cx: 17.8, cy: 11.4, r: 0.9, fill: col('shadow'), class: 'wm-k' }],
    ['circle', { cx: 18.1, cy: 11.1, r: 0.3, fill: col('shine'), class: 'wm-shine' }],
  ]
}
