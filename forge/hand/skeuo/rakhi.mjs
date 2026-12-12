// skeuo / rakhi: a big festive rakhi filling the canvas: a red scalloped rosette with a gold centre disc ringed in
// pearls and a ruby jewel, tied on an orange thread that ends in gold beads at both sides. The generated tiny purple
// pendant was lost on its grey thread.
import { parsePath } from '../../kernel/geom.mjs'
import * as F from '../../styles/_skeuo-field.mjs'
import { Out, piece, castShadow, contact, farBand, litBand, v } from '../../styles/_skeuo-paint.mjs'

const R = 1.6
const shape = d => F.exact(F.region(parsePath(d).map(s => s.pts), R), R)
const rod = (d, w) => F.exact(F.strokes(parsePath(d), w, R), R)
const dot = (x, y, r) => F.exact(F.strokes([{ pts: [[x, y]] }], 2 * r, R), R)
const join = (...G) => G.reduce((a, b) => F.union(a, b), F.field(R))

const n = x => +x.toFixed(2)
const PETAL = { c: '#D32F2F', ink: '#5A0A0A', f: 'satin' }
const GOLD = { c: '#FFC107', ink: '#7A5A06', f: 'gold' }
const JEWEL = { c: '#E91E63', ink: '#6E0A2E', f: 'gloss' }
const THREAD = { c: '#FF7043', ink: '#7A2412', f: 'satin' }
const PEARL = { c: '#FFF4D2', ink: '#7A6A40', f: 'ceramic' }
const ring = (r, k, a0 = 0) => Array.from({ length: k }, (_, i) => [n(12 + r * Math.cos(a0 + 2 * Math.PI * i / k)), n(12 + r * Math.sin(a0 + 2 * Math.PI * i / k))])

export default function render() {
  const out = new Out()
  const thread = rod('M2.4 13.4Q7 11.2 12 12Q17 12.8 21.6 10.6', 1.05)
  const beads = join(dot(2.1, 13.6, 1.25), dot(21.9, 10.4, 1.25))
  const rosette = join(dot(12, 12, 6), ...ring(6.3, 10).map(([x, y]) => dot(x, y, 1.75)))
  const disc = dot(12, 12, 4)
  const pearls = join(...ring(4.95, 8, Math.PI / 8).map(([x, y]) => dot(x, y, 0.5)))
  const jewel = dot(12, 12, 1.9)
  const all = join(F.copy(thread), F.copy(beads), F.copy(rosette))
  out.cls = 'wm-shadow'
  castShadow(out, all, all)
  out.cls = 'wm-k'
  piece(out, thread, 'c4', THREAD, { thin: true })
  piece(out, beads, 'c1', GOLD, { thin: true })
  piece(out, rosette, 'c2', PETAL)
  // petal creases toward the centre
  out.fill(F.intersect(join(...ring(6.1, 10, Math.PI / 10).map(([x, y]) => rod(`M${x} ${y}L${n(12 + (x - 12) * 1.25)} ${n(12 + (y - 12) * 1.25)}`, 0.35))), F.copy(rosette)), v('ink', PETAL.ink), 0.4)
  piece(out, pearls, 'tint', PEARL, { thin: true })
  contact(out, disc, rosette, 0.5, 0.35)
  piece(out, disc, 'c1', GOLD)
  out.cls = 'wm-s'
  contact(out, jewel, disc, 0.4, 0.35)
  piece(out, jewel, 'c3', JEWEL, { thin: false })
  return out.nodes
}
