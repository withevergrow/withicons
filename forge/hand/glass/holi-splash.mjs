// forge/hand/glass/holi-splash.mjs — a Holi colour burst: a frosted glass splash of six rounded, uneven petals around a round
// core, a vivid accent burst of gulal echoing it inside (wm-a, it spins) and three clean accent dots flung off (wm-s), so it
// reads as thrown colour, not an ink blot.
import { softLayers, softPaint, V } from '../../styles/_glass-soft.mjs'
import { G } from '../../styles/_glass-core.mjs'
import { circle, setD } from '../../kernel/geom.mjs'
import { setOf, unionSets } from '../../kernel/bool.mjs'

const f2 = v => +v.toFixed(2)
const S = r => setOf([r])
const C = [11.6, 12.2]
// petals: angle (deg), reach of the round tip, tip radius
const PETALS = [[-95, 7.6, 2.2], [-35, 7.2, 1.9], [20, 8.0, 2.3], [80, 7.0, 1.9], [140, 7.9, 2.2], [200, 6.9, 1.8]]
// one petal: a round tip joined to the core by a tapering neck
function petal([deg, reach, r], k = 1, at = C) {
  const t = deg * Math.PI / 180, ux = Math.cos(t), uy = Math.sin(t), px = -uy, py = ux
  const tx = at[0] + ux * reach * k, ty = at[1] + uy * reach * k, rk = r * k, w0 = 2.4 * k
  const neck = [[at[0] + px * w0, at[1] + py * w0], [tx + px * rk * 0.8, ty + py * rk * 0.8], [tx - px * rk * 0.8, ty - py * rk * 0.8], [at[0] - px * w0, at[1] - py * w0]]
  return unionSets([S(neck), S(circle(tx, ty, rk, 0.12))])
}
const splash = (k, at) => unionSets([S(circle(at[0], at[1], 4.6 * k, 0.12)), ...PETALS.map(p => petal(p, k, at))])
const place = set => set.map(r => r.map(([x, y]) => [12 + (x - 12) * G.SCALE - 0.5, 12 + (y - 12) * G.SCALE - 0.5]))
const DOTS = [[21.2, 4.6, 1.15], [3.2, 4.4, 0.95], [20.6, 20.4, 0.85]]

export default function render() {
  const L = softLayers({ name: 'hand-holi-splash', paths: [], lines: [], fills: [{ set: splash(1, C) }], cutouts: [], fillSet: [] })
  if (!L) return null
  const { defs, out } = softPaint(L, 'holi-splash')
  const inner = setD(place(splash(0.58, [C[0] + 0.1, C[1] + 0.1])), 0.03)
  const burst = [
    ['path', { d: inner, fill: V.accent, stroke: 'currentColor', 'stroke-opacity': 0.12, 'stroke-width': 0.4, class: 'wm-a' }],
    ['circle', { cx: f2(12 + (C[0] - 12) * G.SCALE - 1.6), cy: f2(12 + (C[1] - 12) * G.SCALE - 1.7), r: 0.75, fill: V.shine, 'fill-opacity': 0.8, class: 'wm-a' }],
  ]
  const dots = DOTS.flatMap(([x, y, r]) => {
    const cx = f2(12 + (x - 12) * G.SCALE - 0.5), cy = f2(12 + (y - 12) * G.SCALE - 0.5)
    return [
      ['circle', { cx, cy, r, fill: V.accent, stroke: 'currentColor', 'stroke-opacity': 0.12, 'stroke-width': 0.4, class: 'wm-s' }],
      ['circle', { cx: f2(cx - r * 0.35), cy: f2(cy - r * 0.35), r: f2(r * 0.32), fill: V.shine, 'fill-opacity': 0.85, class: 'wm-s' }],
    ]
  })
  const nodes = out.map(([t, a]) => [t, a.class ? a : { ...a, class: 'wm-k' }])
  const rim = nodes.findIndex(n => n[1].class === 'wm-shine')
  nodes.splice(rim >= 0 ? rim + 1 : nodes.length, 0, ...burst)
  return [['defs', {}, defs], ...nodes, ...dots]
}
