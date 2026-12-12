// skeuo / sky-lantern: a warm orange paper sky lantern, wide at the top and narrowing to an open mouth, glowing gold
// from the flame burning in the wire cross at its mouth. The generated blue lattice on legs read as a kite.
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

const PAPER = { c: '#F28A2A', ink: '#7A3A08', f: 'satin' }
const FLAME = { c: '#FFB627', ink: '#8A4A00', f: 'gloss' }

export default function render() {
  const out = new Out()
  const shine = v('shine', '#FFFFFF')
  const body = shape('M5.1 6.2C5.1 3.4 8.1 1.6 12 1.6C15.9 1.6 18.9 3.4 18.9 6.2L16.4 16.4C16.2 17.5 14.3 18.1 12 18.1C9.7 18.1 7.8 17.5 7.6 16.4Z')
  const flame = shape('M12 17.2C13.3 18.6 13.8 19.6 13.8 20.5C13.8 21.6 13 22.4 12 22.4C11 22.4 10.2 21.6 10.2 20.5C10.2 19.6 10.7 18.6 12 17.2Z')
  const all = join(F.copy(body), F.copy(flame))
  out.cls = 'wm-shadow'
  castShadow(out, all, all)
  out.cls = 'wm-k'
  piece(out, body, 'c1', PAPER)
  // the glow: the paper brightens toward the flame at the mouth
  for (const [r, cy, op] of [[6.2, 15.6, 0.45], [4.4, 16.4, 0.5], [2.8, 17, 0.55]]) {
    const g = dot(12, cy, r); F.intersect(g, F.offset(F.copy(body), 0.25))
    out.fill(g, v('tint', '#FFD166'), op)
  }
  // paper panels: three seams
  for (const d of ['M9.4 2.1C8.9 7 9.4 12.6 9.9 17.6', 'M14.6 2.1C15.1 7 14.6 12.6 14.1 17.6'])
    out.fill(rod(d, 0.35), v('ink', PAPER.ink), 0.28)
  // the bamboo hoop round the mouth
  out.fill(rod('M7.7 16.5C8.4 17.6 15.6 17.6 16.3 16.5', 0.7), v('c3', '#8A5A2A'), 0.9)
  out.cls = 'wm-a'
  // wire cross at the mouth holding the burner
  out.fill(rod('M8.3 17.2L12 19.2L15.7 17.2', 0.45), v('ink', '#3A2A1A'), 0.8)
  piece(out, flame, 'c2', FLAME, { thin: true })
  out.fill(shape('M12 19.2C12.6 19.9 12.9 20.4 12.9 20.9C12.9 21.4 12.5 21.8 12 21.8C11.5 21.8 11.1 21.4 11.1 20.9C11.1 20.4 11.4 19.9 12 19.2Z'), v('accent', '#FFF4C2'), 1)
  // two rising sparks
  out.cls = 'wm-deco'
  out.fill(dot(19.6, 13.2, 0.55), v('accent', '#FFD166'), 0.9)
  out.fill(dot(4.6, 15.2, 0.45), v('accent', '#FFD166'), 0.8)
  return out.nodes
}
