// skeuo / signal-zero: the four signal bars at signal-high's size and spacing, all dark: each one a pale debossed
// groove in the blue family's recess style. The generated four tiny dots vanished at 16px.
import { parsePath } from '../../kernel/geom.mjs'
import * as F from '../../styles/_skeuo-field.mjs'
import { Out, piece, castShadow, contact, farBand, litBand, v } from '../../styles/_skeuo-paint.mjs'

const R = 1.6
const shape = d => F.exact(F.region(parsePath(d).map(s => s.pts), R), R)
const rod = (d, w) => F.exact(F.strokes(parsePath(d), w, R), R)
const dot = (x, y, r) => F.exact(F.strokes([{ pts: [[x, y]] }], 2 * r, R), R)
const join = (...G) => G.reduce((a, b) => F.union(a, b), F.field(R))
const rr = (x0, x1, y0, y1, r) => `M${x0 + r} ${y0}H${x1 - r}A${r} ${r} 0 0 1 ${x1} ${y0 + r}V${y1 - r}A${r} ${r} 0 0 1 ${x1 - r} ${y1}` +
  `H${x0 + r}A${r} ${r} 0 0 1 ${x0} ${y1 - r}V${y0 + r}A${r} ${r} 0 0 1 ${x0 + r} ${y0}Z`
const gap = (P, G, k) => F.exact(F.subtract(P, F.offset(F.copy(G), -k)), R)

const W = 2.6
const BARS = ['M4.5 19.5V16.5', 'M9.5 19.5V12.5', 'M14.5 19.5V8.5', 'M19.5 19.5V4.5']

export default function render() {
  const out = new Out()
  const ghost = join(...BARS.map(d => rod(d, W)))
  out.cls = 'wm-deco'
  out.fill(ghost, v('c2', '#B7C4D6'), 0.78, { dp: 2, tol: 0.035, extra: { stroke: v('c2', '#8E9DB2'), 'stroke-width': 0.36, 'stroke-opacity': 0.7, 'stroke-linejoin': 'round' } })
  out.fill(litBand(ghost, 0.55), v('shadow', '#15110D'), 0.18)
  out.fill(farBand(ghost, 0.4), v('shine', '#FFFFFF'), 0.45)
  return out.nodes
}
