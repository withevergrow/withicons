// skeuo / jalebi: one glossy saffron-orange jalebi filling the canvas: a thick hand-piped tube wound in three wobbly coils
// from the centre out, its end looping back over the top of the coils, with syrup gloss along every coil. The generated small purple
// spiral read as a snail shell.
import { parsePath } from '../../kernel/geom.mjs'
import * as F from '../../styles/_skeuo-field.mjs'
import { Out, piece, castShadow, contact, farBand, litBand, v } from '../../styles/_skeuo-paint.mjs'

const R = 1.6
const shape = d => F.exact(F.region(parsePath(d).map(s => s.pts), R), R)
const rod = (d, w) => F.exact(F.strokes(parsePath(d), w, R), R)
const dot = (x, y, r) => F.exact(F.strokes([{ pts: [[x, y]] }], 2 * r, R), R)
const join = (...G) => G.reduce((a, b) => F.union(a, b), F.field(R))

const n = x => +x.toFixed(2)
const SYRUP = { c: '#F08A1C', ink: '#7A3A06', f: 'gloss' }
// an Archimedean spiral from the centre outward
const spiral = () => {
  const pts = []
  for (let t = 0.6; t <= 6 * Math.PI + 0.01; t += 0.2) {
    const r = 0.5 + t * 3.1 / (2 * Math.PI) + 0.22 * Math.sin(2.5 * t)
    pts.push([n(12 + r * Math.cos(t + Math.PI)), n(12 + r * Math.sin(t + Math.PI) + 0.2)])
  }
  return pts
}

export default function render() {
  const out = new Out()
  const coil = F.exact(F.strokes([{ pts: spiral() }], 2.35, R), R)
  const tail = rod('M2.4 12.6C2.2 7.4 6.6 3.6 11.4 4.2C13.4 4.4 14.6 5.4 15 6.6', 2.35)
  const all = join(F.copy(coil), F.copy(tail))
  out.cls = 'wm-shadow'
  castShadow(out, all, all)
  out.cls = 'wm-k'
  piece(out, coil, 'c1', SYRUP, { noHot: true })
  contact(out, tail, coil, 0.5, 0.4)
  piece(out, tail, 'c1', SYRUP, { thin: true })
  out.fill(litBand(F.offset(F.copy(tail), 0.35), 0.35), v('shine', '#FFFFFF'), 0.75, { shine: true })
  // syrup: a bright wet streak along the lit side of each coil
  out.fill(litBand(F.offset(F.copy(coil), 0.35), 0.35), v('shine', '#FFFFFF'), 0.75, { shine: true })
  return out.nodes
}
