// forge/hand/solid/peacock-feather.mjs — solid peacock feather on the diagonal: a long straight quill running into a long teardrop vane, its shaft knocked out up the middle, symmetric barb notches angled toward the tip, and a big eye ring knocked out around a solid eye.
import { setD } from '../../kernel/geom.mjs'
import { normalize, unionSets, differenceSets, strokeSet, roundStrokeSet } from '../../kernel/bool.mjs'
const r = n => Math.round(n * 100) / 100
const K = Math.SQRT1_2
// local frame: x runs up the quill to the tip, y across it
const P = (x, y) => [3.75 + K * x + K * y, 20.25 - K * x + K * y]
const W = (x, y) => { const p = P(x, y); return `${r(p[0])} ${r(p[1])}` }
const ell = (cx, a, b) => `M${W(cx - a, 0)}A${a} ${b} -45 1 0 ${W(cx + a, 0)}A${a} ${b} -45 1 0 ${W(cx - a, 0)}Z`
// sample a cubic outline in the local frame
const bez = (p0, p1, p2, p3, n = 16) => Array.from({ length: n }, (_, i) => {
  const t = i / n, u = 1 - t
  return [0, 1].map(k => u * u * u * p0[k] + 3 * u * u * t * p1[k] + 3 * u * t * t * p2[k] + t * t * t * p3[k])
})
export default function render() {
  const outline = [
    ...bez([2.5, 0], [7, -1.25], [11, -4.5], [16, -4.5]), ...bez([16, -4.5], [20, -4.5], [22.5, -2.75], [22.5, 0]),
    ...bez([22.5, 0], [22.5, 2.75], [20, 4.5], [16, 4.5]), ...bez([16, 4.5], [11, 4.5], [7, 1.25], [2.5, 0]),
  ].map(p => P(...p))
  const notches = []
  for (const x of [7.25, 10.25]) for (const s of [-1, 1]) notches.push(strokeSet([P(x, s * 1.9), P(x + 2.5, s * 6)], 1.1))
  notches.push(roundStrokeSet([P(5.75, 0), P(11.25, 0)], 1.1))
  const vane = differenceSets(normalize(outline), unionSets(notches))
  return [
    ['path', { d: `M${W(0.25, 0)}L${W(4, 0)}`, fill: 'none', stroke: 'currentColor', 'stroke-width': 2, 'stroke-linecap': 'round', class: 'wm-k' }],
    ['path', { d: setD(vane) + ell(16.25, 3.4, 2.75), 'fill-rule': 'evenodd', class: 'wm-k' }],
    ['path', { d: ell(16.25, 2, 1.5), class: 'wm-a' }],
  ]
}
