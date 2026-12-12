// forge/hand/suite/cupid-bow.mjs — everything hangs on one diagonal: the arrow flies up-right along x + y = 23.5
import { col } from '../../styles/_suite-core.mjs'

const NAME = 'cupid-bow'
const id = n => `wg-suite-${NAME}-${n}`
const url = n => `url(#${id(n)})`
const stop = (offset, role, op) => ['stop', op == null ? { offset, 'stop-color': col(role) } : { offset, 'stop-color': col(role), 'stop-opacity': op }]
const lin = (n, x1, y1, x2, y2, stops) => ['linearGradient', { id: id(n), x1, y1, x2, y2, gradientUnits: 'userSpaceOnUse' }, stops]
const lipG = (n, role) => lin(n, 0, -40, 0, 80, [stop(0, role), stop(1, 'shadow')])
const sheenG = (n, x1, y1, x2, y2) => lin(n, x1, y1, x2, y2, [stop(0, 'shine', 0.3), stop(0.5, 'shine', 0), stop(0.5, 'shadow', 0), stop(1, 'shadow', 0.24)])
const r2 = v => Math.round(v * 100) / 100
// shift an absolute path down by dy (for the depth lip)
const NY = { M: [1], L: [1], T: [1], H: [], V: [0], C: [1, 3, 5], S: [1, 3], Q: [1, 3], A: [6], Z: [] }
const NN = { M: 2, L: 2, T: 2, H: 1, V: 1, C: 6, S: 4, Q: 4, A: 7, Z: 0 }
const down = (d, dy) => d.replace(/([MLTHVCSQAZ])([^MLTHVCSQAZ]*)/g, (m, c, a) => {
  const v = (a.match(/-?(?:\d+\.?\d*|\.\d+)/g) || []).map(Number)
  if (NN[c]) for (let i = 0; i < v.length; i++) if (NY[c].includes(i % NN[c])) v[i] = r2(v[i] + dy)
  return c + v.join(' ')
})

const TIP_A = [4, 8], TIP_B = [15.5, 19.5]                // bow tips, the string runs between them
const U = [Math.SQRT1_2, -Math.SQRT1_2]                     // flight direction
const N = [Math.SQRT1_2, Math.SQRT1_2]                      // across the shaft
const MID = [9.75, 13.75]
const ctl = b => [r2(MID[0] + 2 * b * U[0]), r2(MID[1] + 2 * b * U[1])]
const bow = (dy = 0) => {
  const o = ctl(5.1), i = ctl(3.2)
  return `M${TIP_A[0]} ${TIP_A[1] + dy}Q${o[0]} ${r2(o[1] + dy)} ${TIP_B[0]} ${TIP_B[1] + dy}Q${i[0]} ${r2(i[1] + dy)} ${TIP_A[0]} ${TIP_A[1] + dy}Z`
}
const TAIL = [3.25, 20.25]
const at = (t, k = 0) => [r2(TAIL[0] + t * U[0] + k * N[0]), r2(TAIL[1] + t * U[1] + k * N[1])]
const vane = s => { const a = at(4.6), b = at(2.1), c = at(1.2, 1.7 * s), d = at(3.4, 1.7 * s); return `M${a}L${b}L${c}L${d}Z`.replace(/,/g, ' ') }
// heart head: a square with two round lobes, tip on the shaft
const HEART = 'M14.75 8.75V4A2.38 2.38 0 0 1 19.5 4A2.38 2.38 0 0 1 19.5 8.75Z'

export default function render() {
  const nock = at(1.6), s0 = at(1.6), s1 = [14.9, 8.6]
  return [
    ['defs', {}, [lipG(0, 'c1'), sheenG(1, 4, 6, 18, 20), sheenG(2, 14.5, 1.5, 22, 9)]],
    // string, drawn back to the nock
    ['path', { d: `M${TIP_A[0]} ${TIP_A[1]}L${nock[0]} ${nock[1]}L${TIP_B[0]} ${TIP_B[1]}`, 'stroke-linejoin': 'round', stroke: col('c4'), 'stroke-width': 1, 'stroke-linecap': 'round', class: 'wm-k' }],
    // bow limb
    ['path', { d: bow(0.6), fill: url(0), stroke: col('shadow'), 'stroke-width': 1.2, 'stroke-linejoin': 'round', 'stroke-opacity': 0.3, class: 'wm-shadow' }],
    ['path', { d: bow(), fill: col('c1'), stroke: col('c1'), 'stroke-width': 1.4, 'stroke-linejoin': 'round', class: 'wm-k' }],
    ['path', { d: bow(), fill: url(1), class: 'wm-k' }],
    ['circle', { cx: TIP_A[0], cy: TIP_A[1], r: 1.05, fill: col('c1'), class: 'wm-k' }],
    ['circle', { cx: TIP_B[0], cy: TIP_B[1], r: 1.05, fill: col('c1'), class: 'wm-k' }],
    // arrow: shaft, fletching, heart head
    ['path', { d: `M${s0[0]} ${s0[1]}L${s1[0]} ${s1[1]}`, stroke: col('c2'), 'stroke-width': 1.6, 'stroke-linecap': 'round', class: 'wm-a' }],
    ['path', { d: vane(1), fill: col('c2'), stroke: col('c2'), 'stroke-width': 0.6, 'stroke-linejoin': 'round', class: 'wm-a' }],
    ['path', { d: vane(-1), fill: col('c2'), stroke: col('c2'), 'stroke-width': 0.6, 'stroke-linejoin': 'round', class: 'wm-a' }],
    ['path', { d: HEART, fill: col('accent'), stroke: col('accent'), 'stroke-width': 0.8, 'stroke-linejoin': 'round', class: 'wm-a' }],
    ['path', { d: HEART, fill: url(2), class: 'wm-a' }],
  ]
}
