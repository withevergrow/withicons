// skeuo / candy-corn: one glossy candy-corn kernel: a rounded triangle in three stacked bands (yellow base, orange
// middle, white tip) under one shared gloss, so it reads as a single sugar piece. The generated blue cone read as a hat.
import { parsePath } from '../../kernel/geom.mjs'
import * as F from '../../styles/_skeuo-field.mjs'
import { Out, piece, castShadow, contact, farBand, litBand, v } from '../../styles/_skeuo-paint.mjs'

const R = 1.6
const shape = d => F.exact(F.region(parsePath(d).map(s => s.pts), R), R)
const rod = (d, w) => F.exact(F.strokes(parsePath(d), w, R), R)
const dot = (x, y, r) => F.exact(F.strokes([{ pts: [[x, y]] }], 2 * r, R), R)
const join = (...G) => G.reduce((a, b) => F.union(a, b), F.field(R))
import { FINISH } from '../../styles/_skeuo-mat.mjs'

const YELLOW = '#F7C531', ORANGE = '#F28A2E', WHITE = '#FBF6EA'
const KERNEL = 'M12 2.5C13.5 2.5 14.3 3.8 15.4 6.4L20.6 18.1C21.4 20.1 20.1 21.5 17.9 21.5H6.1C3.9 21.5 2.6 20.1 3.4 18.1L8.6 6.4C9.7 3.8 10.5 2.5 12 2.5Z'

const band = (P, y0, y1) => {
  const G = F.copy(P)
  if (y0 != null) F.halfPlane(G, 0, -1, -y0)
  if (y1 != null) F.halfPlane(G, 0, 1, y1)
  return G
}

export default function render() {
  const out = new Out()
  const P = shape(KERNEL)
  const shadow = v('shadow', '#15110D'), shine = v('shine', '#FFFFFF')
  out.cls = 'wm-shadow'
  castShadow(out, P, P)
  out.cls = null
  // the three sugar bands, edge to edge, under one printed-shadow outline (the pale tip must hold on white)
  out.fill(P, v('c1', YELLOW), 1, { dp: 2, tol: 0.035, extra: { stroke: v('shadow', '#15110D'), 'stroke-width': 0.8, 'stroke-opacity': 0.46, 'stroke-linejoin': 'round' } })
  out.fill(band(P, null, 14), v('c2', ORANGE), 1, { dp: 2, tol: 0.035 })
  out.fill(band(P, null, 8.3), v('c3', WHITE), 1, { dp: 2, tol: 0.035 })
  // one gloss over the whole kernel: far-edge roll, an inset highlight, a glint and the lit rim
  const fin = FINISH.gloss
  for (const [k, op] of fin.shade) out.fill(farBand(P, k), shadow, op, { tol: k > 1 ? 0.08 : 0.05 })
  const spec = F.offset(F.copy(P), 0.8)
  F.halfPlane(spec, 0.18, 1, 2.5 + 0.5 * 19 + 0.18 * 12)
  out.fill(spec, shine, 0.26, { shine: true })
  const glint = litBand(F.offset(F.copy(P), 0.85), 0.45)
  F.halfPlane(glint, 0, 1, 15)
  F.halfPlane(glint, -1, 0, -6)
  F.halfPlane(glint, 1, 0, 12)
  out.fill(glint, shine, 0.85, { min: 0.12, shine: true })
  out.fill(litBand(P, fin.hi[0]), shine, fin.hi[1])
  return out.nodes
}
