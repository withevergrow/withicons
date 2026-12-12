// skeuo / rectangle-ellipsis: a brushed aluminium field frame with a recessed white well holding three glossy black
// dots (a masked password). The generated flat grey pill with tiny dots had no contrast.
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

const ALU = { c: '#D6DBE1', ink: '#3A424D', f: 'metal', band: 0.8 }
const WELL = { c: '#FBFBF9', ink: '#46505C', f: 'ceramic' }
const DOT = { c: '#2B2F36', ink: '#0E1013', f: 'gloss' }

export default function render() {
  const out = new Out()
  const shadow = v('shadow', '#15110D'), shine = v('shine', '#FFFFFF')
  const frame = shape(rr(1.25, 22.75, 5.25, 18.75, 3.2))
  const well = shape(rr(3.2, 20.8, 7.2, 16.8, 1.8))
  const dots = [7.2, 12, 16.8].map(x => dot(x, 12, 1.75))
  out.cls = 'wm-shadow'
  castShadow(out, frame, frame)
  out.cls = 'wm-k'
  piece(out, frame, 'c2', ALU)
  // the recessed well: white, its lit-side lip in shade, its far lip catching the light
  out.fill(well, v('c1', WELL.c), 1, { dp: 2, tol: 0.035, extra: { stroke: v('edge', '#46505C'), 'stroke-width': 0.36, 'stroke-opacity': 0.42 } })
  out.fill(litBand(well, 0.9), shadow, 0.16)
  out.fill(litBand(well, 0.4), shadow, 0.22)
  out.fill(farBand(well, 0.35), shine, 0.8)
  out.cls = 'wm-a'
  for (const d of dots) { contact(out, d, well, 0.45, 0.25); piece(out, d, 'c4', DOT) }
  return out.nodes
}
