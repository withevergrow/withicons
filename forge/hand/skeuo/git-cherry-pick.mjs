// skeuo / git-cherry-pick: the git family's purple lacquer: a vertical main branch with two commits, and a red
// cherry commit lifted off to the right whose curved arrow drops it onto the branch. The generated pile-up was unclear.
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

const PUR = { c: '#8457E6', ink: '#3A1E8A', f: 'gloss' }
const RED = { c: '#E0483A', ink: '#6E120B', f: 'gloss' }

export default function render() {
  const out = new Out()
  const line = rod('M6.5 3V21', 2.1)
  const n1 = dot(6.5, 5.5, 2.8)
  const n2 = dot(6.5, 18.5, 2.8)
  const pick = dot(17.5, 5.5, 2.8)
  const arrow = join(rod('M17.5 9.4C17.5 14.6 15.8 18.5 13 18.5', 2.1), shape('M10.9 18.5L14.1 15.5V21.5Z'))
  const all = join(F.copy(line), F.copy(n1), F.copy(n2), F.copy(pick), F.copy(arrow))
  out.cls = 'wm-shadow'
  castShadow(out, all, all)
  out.cls = 'wm-k'
  piece(out, line, 'c1', PUR, { thin: true })
  for (const n of [n1]) { contact(out, n, line, 0.5, 0.3); piece(out, n, 'c1', PUR) }
  contact(out, n2, line, 0.5, 0.3)
  piece(out, n2, 'c2', RED)
  out.cls = 'wm-s'
  piece(out, arrow, 'c2', RED, { thin: true })
  out.cls = 'wm-a'
  piece(out, pick, 'c2', RED)
  return out.nodes
}
