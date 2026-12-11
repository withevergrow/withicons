// skeuo / thandai: a tall clear tumbler of pale rose milk with a thick glass rim, an orange-striped straw, and slivered
// almonds and a rose petal floating on top. The generated purple cup with a leaf straw did not read as a milk drink.
import { parsePath } from '../../kernel/geom.mjs'
import * as F from '../../styles/_skeuo-field.mjs'
import { Out, piece, castShadow, contact, farBand, litBand, v } from '../../styles/_skeuo-paint.mjs'

const R = 1.6
const shape = d => F.exact(F.region(parsePath(d).map(s => s.pts), R), R)
const rod = (d, w) => F.exact(F.strokes(parsePath(d), w, R), R)
const dot = (x, y, r) => F.exact(F.strokes([{ pts: [[x, y]] }], 2 * r, R), R)
const join = (...G) => G.reduce((a, b) => F.union(a, b), F.field(R))

const GLASS = { c: '#EEF4F7', ink: '#5A6A75', f: 'glass' }
const MILK = { c: '#F7D3DC', ink: '#8A4A5A', f: 'satin' }
const STRAW = { c: '#E65100', ink: '#6E2400', f: 'gloss' }
const ALMOND = { c: '#C9966A', ink: '#5A3518', f: 'satin' }
const PETAL = { c: '#E0457A', ink: '#6E1438', f: 'gloss' }
const PISTA = { c: '#7CB342', ink: '#2E4A10', f: 'satin' }
const GLASSD = 'M5.6 5.4H18.4L16.9 20.2C16.8 21 16.1 21.6 15.3 21.6H8.7C7.9 21.6 7.2 21 7.1 20.2Z'
const MILKD = 'M6.6 8.6H17.4L16.1 19.8C16 20.3 15.6 20.6 15.1 20.6H8.9C8.4 20.6 8 20.3 7.9 19.8Z'
const FOAM = 'M6.6 8.6H17.4L17.25 9.9H6.75Z'

export default function render() {
  const out = new Out()
  const glass = shape(GLASSD), milk = shape(MILKD), foam = shape(FOAM)
  const straw = rod('M13.4 13L16.6 2.2', 1.3)
  out.cls = 'wm-shadow'
  castShadow(out, glass, glass)
  out.cls = 'wm-k'
  piece(out, glass, 'tint', GLASS, { noHot: true })
  // the straw stands in the milk: the part below the surface shows dimmed through it
  piece(out, straw, 'c3', STRAW, { thin: true })
  piece(out, milk, 'c1', MILK, { noHot: true })
  out.fill(foam, v('shine', '#FFFFFF'), 0.45)
  const above = F.copy(straw)
  F.halfPlane(above, 0, 1, 8.7)
  piece(out, above, 'c3', STRAW, { thin: true })
  out.fill(F.intersect(rod('M13.2 4.6L14.6 5.4M13.9 2.6L15.4 3.4', 0.45), F.copy(above)), v('shine', '#FFFFFF'), 0.8)
  // the glass: a thick rim, and a tall streak of light down the left wall
  out.fill(F.subtract(F.copy(glass), F.offset(F.copy(glass), 0.55)), v('shine', '#FFFFFF'), 0.35)
  out.fill(rod('M7.4 10.4L8.3 19', 0.55), v('shine', '#FFFFFF'), 0.75, { shine: true })
  out.cls = 'wm-a'
  const almonds = join(shape('M7.8 8.5C8.4 7.4 9.9 7.2 10.8 7.9C10.1 8.9 8.8 9.2 7.8 8.5Z'), shape('M14.6 8.1C15.2 7.2 16.5 7.1 17 7.7C16.4 8.6 15.4 8.8 14.6 8.1Z'))
  piece(out, almonds, 'c4', ALMOND, { thin: true })
  piece(out, shape('M10.6 8.4C10.9 7.2 12.3 6.8 13.1 7.6C12.9 8.7 11.6 9.2 10.6 8.4Z'), 'accent', PETAL, { thin: true })
  piece(out, join(dot(9.9, 9, 0.42), dot(14.1, 9.1, 0.42)), 'c2', PISTA, { thin: true })
  return out.nodes
}
