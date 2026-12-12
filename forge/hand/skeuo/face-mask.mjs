// skeuo / face-mask: a light-blue surgical mask: a soft fabric panel with curved cheek edges, three folded pleats with
// lit ridges, a darker hem along the top and a white elastic ear loop on each side. The generated red lump read as lips.
import { parsePath } from '../../kernel/geom.mjs'
import * as F from '../../styles/_skeuo-field.mjs'
import { Out, piece, castShadow, contact, farBand, litBand, v } from '../../styles/_skeuo-paint.mjs'

const R = 1.6
const shape = d => F.exact(F.region(parsePath(d).map(s => s.pts), R), R)
const rod = (d, w) => F.exact(F.strokes(parsePath(d), w, R), R)
const dot = (x, y, r) => F.exact(F.strokes([{ pts: [[x, y]] }], 2 * r, R), R)
const join = (...G) => G.reduce((a, b) => F.union(a, b), F.field(R))

const CLOTH = { c: '#9CCDEE', ink: '#2A6E9C', f: 'fabric' }
const LOOP = { c: '#F4F5F7', ink: '#46505C', f: 'ceramic' }
const PANEL = 'M5.1 6.6C9.4 5 14.6 5 18.9 6.6C19.5 6.8 19.8 7.3 19.8 7.9V15.4C19.8 16.1 19.5 16.6 18.9 17C14.6 20.2 9.4 20.2 5.1 17C4.5 16.6 4.2 16.1 4.2 15.4V7.9C4.2 7.3 4.5 6.8 5.1 6.6Z'
const LOOPS = ['M4.8 8.2C0.9 7.9 0.6 15.8 4.8 15.4', 'M19.2 8.2C23.1 7.9 23.4 15.8 19.2 15.4']
const PLEATS = ['M4.5 10C9.4 8.7 14.6 8.7 19.5 10', 'M4.5 12.6C9.4 11.4 14.6 11.4 19.5 12.6', 'M4.5 15.2C9.4 14.2 14.6 14.2 19.5 15.2']

export default function render() {
  const out = new Out()
  const panel = shape(PANEL)
  const loops = join(...LOOPS.map(d => rod(d, 1.15)))
  out.cls = 'wm-shadow'
  castShadow(out, join(F.copy(panel), F.copy(loops)), panel)
  out.cls = null
  piece(out, loops, 'c2', LOOP, { thin: true })
  contact(out, panel, loops, 0.5, 0.3)
  piece(out, panel, 'c1', CLOTH)
  // the stitched hem along the nose edge
  const hem = F.subtract(F.copy(panel), F.move(panel, 0, 1.3))
  out.fill(hem, v('c3', '#3A86C8'), 0.55)
  // pleats: a shadowed fold line with a lit ridge just above it
  const g = join(...PLEATS.map(d => rod(d, 0.55)))
  F.intersect(g, F.offset(F.copy(panel), 0.3))
  out.fill(g, v('c3', '#3A86C8'), 0.85)
  const ridge = F.subtract(F.move(g, -0.1, -0.45), g)
  F.intersect(ridge, F.offset(F.copy(panel), 0.3))
  out.fill(ridge, v('shine', '#FFFFFF'), 0.7)
  return out.nodes
}
