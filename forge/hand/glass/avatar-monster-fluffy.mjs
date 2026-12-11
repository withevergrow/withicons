// forge/hand/glass/avatar-monster-fluffy.mjs — a fluffy monster face: a smooth blobby glass body ringed by eight soft round
// fur scallops, two big frosted eyes with deep pupils (wm-a, they blink) and one wide mouth with a single row of white teeth,
// in the same recipe as the other avatar-monster faces.
import { softLayers, softPaint, V } from '../../styles/_glass-soft.mjs'
import { G } from '../../styles/_glass-core.mjs'
import { circle } from '../../kernel/geom.mjs'
import { setOf, unionSets } from '../../kernel/bool.mjs'

const f2 = v => +v.toFixed(2)
const X = v => f2(12 + (v - 12) * G.SCALE - 0.5)
const S = r => setOf([r])
const tf = d => d.replace(/([MLCZ])([^MLCZ]*)/g, (m, c, a) => c + (a.match(/-?\d*\.?\d+/g) || []).map(Number).map(X).join(' '))
const C = [12, 12.6]
// fur scallops: round tufts around the rim (angle in degrees, 0 = right, clockwise), all one size
const TUFTS = [-90, -45, 0, 45, 90, 135, 180, 225].map(a => a + 22.5)

export default function render() {
  const core = S(circle(C[0], C[1], 7.4, 0.1))
  const tufts = TUFTS.map(a => { const t = a * Math.PI / 180; return S(circle(C[0] + 7.1 * Math.cos(t), C[1] + 7.1 * Math.sin(t), 2.35, 0.1)) })
  const L = softLayers({ name: 'hand-avatar-monster-fluffy', paths: [], lines: [], fills: [{ set: unionSets([core, ...tufts]) }], cutouts: [], fillSet: [] })
  if (!L) return null
  const { defs, out } = softPaint(L, 'avatar-monster-fluffy')
  const face = []
  for (const x of [9.1, 14.9]) {
    face.push(['circle', { cx: X(x), cy: X(10.4), r: 2.25, fill: V.frost, 'fill-opacity': 0.95, stroke: 'currentColor', 'stroke-opacity': 0.3, 'stroke-width': 0.45, class: 'wm-a' }])
    face.push(['circle', { cx: X(x + (x < 12 ? 0.45 : -0.45)), cy: X(10.8), r: 1.15, fill: V.etch, class: 'wm-a' }])
    face.push(['circle', { cx: f2(X(x + (x < 12 ? 0.45 : -0.45)) - 0.4), cy: f2(X(10.8) - 0.45), r: 0.38, fill: V.shine, class: 'wm-a' }])
  }
  face.push(['path', { d: tf('M7.6 14.6 C10.4 15.4 13.6 15.4 16.4 14.6 C15.8 17.8 14.2 19.2 12 19.2 C9.8 19.2 8.2 17.8 7.6 14.6 Z'), fill: V.etch, 'fill-opacity': 0.9, stroke: 'currentColor', 'stroke-opacity': 0.2, 'stroke-width': 0.4, class: 'wm-k' }])
  face.push(['path', { d: tf('M8.5 15.1 L10.1 15.45 L9.6 16.7 Z M10.6 15.5 L12 15.6 L13.4 15.5 L12.7 16.9 L12 16.9 L11.3 16.9 Z M13.9 15.45 L15.5 15.1 L14.4 16.7 Z'), fill: V.frost, 'fill-opacity': 0.95, class: 'wm-k' }])
  const nodes = out.map(([t, a]) => [t, a.class ? a : { ...a, class: 'wm-k' }])
  const rim = nodes.findIndex(n => n[1].class === 'wm-shine')
  nodes.splice(rim >= 0 ? rim + 1 : nodes.length, 0, ...face)
  return [['defs', {}, defs], ...nodes]
}
