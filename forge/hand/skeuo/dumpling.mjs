// skeuo / dumpling: a plump steamed jiaozi in cream dough: a half-moon crescent whose crest is crimped into six rounded
// pleats, each fold creased down into the dough, with a satin highlight. The generated purple lump read as a brain.
import { parsePath } from '../../kernel/geom.mjs'
import * as F from '../../styles/_skeuo-field.mjs'
import { Out, piece, castShadow, contact, farBand, litBand, v } from '../../styles/_skeuo-paint.mjs'

const R = 1.6
const shape = d => F.exact(F.region(parsePath(d).map(s => s.pts), R), R)
const rod = (d, w) => F.exact(F.strokes(parsePath(d), w, R), R)
const dot = (x, y, r) => F.exact(F.strokes([{ pts: [[x, y]] }], 2 * r, R), R)
const join = (...G) => G.reduce((a, b) => F.union(a, b), F.field(R))

const DOUGH = { c: '#F3E0B8', ink: '#8A6A3E', f: 'ceramic' }
const BODY = 'M2.4 15.4C2.8 10.2 7 6.6 12 6.6S21.2 10.2 21.6 15.4C21.7 16.4 21.1 17 20.2 17.3C17.8 18.9 15 19.8 12 19.8S6.2 18.9 3.8 17.3C2.9 17 2.3 16.4 2.4 15.4Z'
// the crimp: six lobes along the crest, and a crease between each pair running in toward the filling
const C = [12, 15.6]
const polar = (a, rx, ry) => [+(C[0] + rx * Math.cos(a)).toFixed(2), +(C[1] - ry * Math.sin(a)).toFixed(2)]
const LOBES = [0, 1, 2, 3, 4, 5].map(i => polar(Math.PI * (0.83 - 0.132 * i), 8.6, 8.2))
const CREASES = [0, 1, 2, 3, 4].map(i => {
  const a = Math.PI * (0.764 - 0.132 * i), [x0, y0] = polar(a, 9.2, 8.9), [x1, y1] = polar(a + 0.04, 7.9, 7.5), [x2, y2] = polar(a, 6.4, 5.9)
  return `M${x0} ${y0}Q${x1} ${y1} ${x2} ${y2}`
})

export default function render() {
  const out = new Out()
  const body = join(shape(BODY), ...LOBES.map(([x, y]) => dot(x, y, 1.55)))
  out.cls = 'wm-shadow'
  castShadow(out, body, body)
  out.cls = null
  piece(out, body, 'c1', DOUGH)
  // pleat creases: debossed folds with a lit lower lip
  const g = join(...CREASES.map(d => rod(d, 0.85)))
  F.intersect(g, F.offset(F.copy(body), 0.2))
  out.fill(g, v('ink', DOUGH.ink), 0.55)
  const lip = F.subtract(F.move(g, 0.1, 0.32), g)
  F.intersect(lip, F.copy(body))
  out.fill(lip, v('shine', '#FFFFFF'), 0.8)
  return out.nodes
}
