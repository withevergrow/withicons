// forge/hand/glass/spider.mjs — a spider hanging on its thread: a round glass abdomen with a smaller head, eight thin bent
// legs of one weight (their own glass layer, wm-a, so they wiggle), and a single accent spot on the back (wm-s) in place
// of the oversized stripe, so it stays clean at 24px.
import { softLayers, softPaint, V } from '../../styles/_glass-soft.mjs'
import { G } from '../../styles/_glass-core.mjs'
import { circle } from '../../kernel/geom.mjs'
import { setOf, unionSets, roundStrokeSet } from '../../kernel/bool.mjs'

const f2 = v => +v.toFixed(2)
const X = v => f2(12 + (v - 12) * G.SCALE - 0.5)
const S = r => setOf([r])
const ellipse = (cx, cy, rx, ry) => circle(0, 0, 1, 0.05).map(([x, y]) => [cx + x * rx, cy + y * ry])
// left legs: hip, knee, foot (the right ones mirror them)
const LEGS = [
  [[10.4, 9.2], [7.4, 5.4], [4.6, 6.8]],
  [[10.1, 10.6], [5.4, 9.4], [2.8, 12.4]],
  [[10.2, 12], [5.6, 14], [3.6, 17.8]],
  [[10.7, 13.2], [7.4, 17.8], [6.6, 21.4]],
]
const paint = (set, name, shift) => {
  const L = softLayers({ name: 'hand-spider', paths: [], lines: [], fills: [{ set }], cutouts: [], fillSet: [] })
  if (!L) return { defs: [], out: [] }
  const { defs, out } = softPaint(L, name)
  if (!shift) return { defs, out }
  // the legs' gradients get their own numbers so both layers share one defs node
  const ren = s => s.replace(/wg-glass-spider-(\d+)/g, (m, n) => `wg-glass-spider-${+n + shift}`)
  return { defs: defs.map(([t, a, k]) => [t, { ...a, id: ren(a.id) }, k]), out: out.map(([t, a]) => [t, Object.fromEntries(Object.entries(a).map(([k, v]) => [k, typeof v === 'string' ? ren(v) : v]))]) }
}

export default function render() {
  const legs = unionSets(LEGS.flatMap(l => [roundStrokeSet(l, 1.45), roundStrokeSet(l.map(([x, y]) => [24 - x, y]), 1.45)]))
  const body = unionSets([S(ellipse(12, 15.5, 4.1, 4.5)), S(circle(12, 8.7, 2.45, 0.1))])
  const A = paint(legs, 'spider', 10)
  const B = paint(body, 'spider', 0)
  const thread = ['path', { d: `M${X(12)} ${X(0.8)}L${X(12)} ${X(6.4)}`, fill: 'none', stroke: 'currentColor', 'stroke-opacity': 0.45, 'stroke-width': 0.6, 'stroke-linecap': 'round', class: 'wm-k' }]
  const spot = [
    ['ellipse', { cx: X(12), cy: X(15.2), rx: 1.55, ry: 1.75, fill: V.accent, stroke: 'currentColor', 'stroke-opacity': 0.12, 'stroke-width': 0.4, class: 'wm-s' }],
    ['circle', { cx: f2(X(12) - 0.55), cy: f2(X(15.2) - 0.65), r: 0.45, fill: V.shine, 'fill-opacity': 0.85, class: 'wm-s' }],
  ]
  const legNodes = A.out.map(([t, a]) => [t, a.class === 'wm-shadow' ? a : { ...a, class: 'wm-a' }])
  const bodyNodes = B.out.map(([t, a]) => [t, a.class ? a : { ...a, class: 'wm-k' }])
  return [['defs', {}, [...B.defs, ...A.defs]], thread, ...legNodes, ...bodyNodes, ...spot]
}
