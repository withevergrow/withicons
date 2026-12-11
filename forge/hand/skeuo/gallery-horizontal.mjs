// skeuo / gallery-horizontal: a carousel: a centred white photo card (sky, hills and sun) with the edges of its two
// neighbour cards showing at each side, all in the same enamel card. The generated card with two blue bars read as nothing.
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

const CARD = { c: '#F6F4EF', ink: '#3F3B34', f: 'ceramic' }
const SKY = { c: '#6FB4EA', ink: '#1F4F7A', f: 'satin' }

function photo(out, P, sun) {
  piece(out, P, 'c3', SKY, { noHot: true })
  const b = F.box(P)
  const hill = shape(`M${b.x0} ${b.y1}V${b.y1 - 4}C${b.x0 + 3} ${b.y1 - 6.2} ${b.x0 + 5} ${b.y1 - 3.4} ${b.x1} ${b.y1 - 5.4}V${b.y1}Z`)
  F.intersect(hill, P)
  out.fill(hill, v('c2', '#4CAF62'), 1)
  out.fill(farBand(hill, 0.6), v('shadow', '#15110D'), 0.18)
  if (sun) out.fill(dot(b.x1 - 2.4, b.y0 + 2.6, 1.3), v('accent', '#FFD45C'), 1)
}

export default function render() {
  const out = new Out()
  const mid = shape(rr(6, 18, 3, 21, 2))
  const midPic = shape(rr(7.5, 16.5, 4.5, 19.5, 1))
  const L = shape(rr(0.75, 4.75, 6, 18, 1.3)), Rt = shape(rr(19.25, 23.25, 6, 18, 1.3))
  const Lp = shape(rr(1.85, 3.65, 7.1, 16.9, 0.5)), Rp = shape(rr(20.35, 22.15, 7.1, 16.9, 0.5))
  const all = join(F.copy(mid), F.copy(L), F.copy(Rt))
  out.cls = 'wm-shadow'
  castShadow(out, all, all)
  out.cls = 'wm-a'
  for (const [c, p] of [[L, Lp], [Rt, Rp]]) {
    piece(out, c, 'c1', CARD, { thin: true })
    out.fill(p, v('c3', SKY.c), 0.85)
    out.fill(farBand(p, 0.5), v('shadow', '#15110D'), 0.2)
  }
  out.cls = 'wm-k'
  piece(out, mid, 'c1', CARD)
  photo(out, midPic, true)
  return out.nodes
}
