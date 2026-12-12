// forge/hand/glass/beef.mjs — a ribeye steak in glass: a steak-shaped frosted slab with a white fat rim just inside its edge,
// a pink meat tint inside with two fine marbling streaks, and a round white bone ring, so it reads as a cut of beef.
import { softLayers, softPaint, V } from '../../styles/_glass-soft.mjs'
import { G } from '../../styles/_glass-core.mjs'
import { parsePath, circle, setD } from '../../kernel/geom.mjs'
import { setOf, differenceSets, erode } from '../../kernel/bool.mjs'

const f2 = v => +v.toFixed(2)
const S = r => setOf([r])
const X = v => f2(12 + (v - 12) * G.SCALE - 0.5)
const place = set => set.map(r => r.map(([x, y]) => [12 + (x - 12) * G.SCALE - 0.5, 12 + (y - 12) * G.SCALE - 0.5]))
const tf = d => d.replace(/([MLCZ])([^MLCZ]*)/g, (m, c, a) => c + (a.match(/-?\d*\.?\d+/g) || []).map(Number).map(X).join(' '))
const STEAK = 'M2.2 11.6 C2.2 6.4 6.6 3 12.2 3 C18.2 3 22 6.6 22 11.8 C22 17 18.4 20.8 13.6 20.8 C11.2 20.8 10.2 19.2 8.2 18.8 C4.6 18.2 2.2 15.6 2.2 11.6 Z'
const BONE = [7.4, 11.6]

export default function render() {
  const steak = setOf(parsePath(STEAK, 0.15).map(s => s.pts))
  const L = softLayers({ name: 'hand-beef', paths: [], lines: [], fills: [{ set: steak }], cutouts: [], fillSet: [] })
  if (!L) return null
  const { defs, out } = softPaint(L, 'beef')
  const meat = erode(steak, 1.5)
  // the fat: a white band right inside the edge, all the way round
  const fat = differenceSets(erode(steak, 0.3), meat)
  const bone = differenceSets(S(circle(BONE[0], BONE[1], 2.5, 0.1)), S(circle(BONE[0], BONE[1], 1.1, 0.1)))
  const meatD = setD(place(differenceSets(meat, S(circle(BONE[0], BONE[1], 3.0, 0.1)))), 0.03)
  const fine = { fill: 'none', 'stroke-linecap': 'round', class: 'wm-k' }
  const top = [
    ['path', { d: meatD, fill: V.accent, 'fill-opacity': 0.42, 'fill-rule': 'evenodd', class: 'wm-k' }],
    ['path', { d: setD(place(fat), 0.03), fill: V.frost, 'fill-opacity': 0.8, 'fill-rule': 'evenodd', class: 'wm-k' }],
    ['path', { d: tf('M11.8 7.8 C13.6 8.8 15 8.2 17.2 9.4') + tf('M12.4 14.6 C14.4 13.6 16 14.8 18.2 13.6'), ...fine, stroke: V.frost, 'stroke-opacity': 0.8, 'stroke-width': 0.6 }],
    ['path', { d: setD(place(bone), 0.03), fill: V.frost, 'fill-opacity': 0.92, 'fill-rule': 'evenodd', stroke: 'currentColor', 'stroke-opacity': 0.3, 'stroke-width': 0.45, class: 'wm-k' }],
  ]
  const nodes = out.map(([t, a]) => [t, a.class ? a : { ...a, class: 'wm-k' }])
  const rim = nodes.findIndex(n => n[1].class === 'wm-shine')
  nodes.splice(rim >= 0 ? rim : nodes.length, 0, ...top)
  return [['defs', {}, defs], ...nodes]
}
