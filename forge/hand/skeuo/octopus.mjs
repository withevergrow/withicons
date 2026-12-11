// skeuo / octopus: a coral-pink gloss octopus: a round mantle with two big glossy eyes and six thick curling
// tentacles with pale suction dots. The generated green dome with skinny legs read as a jellyfish.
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

const PINK = { c: '#F2766B', ink: '#7A2018', f: 'gloss' }
const ARM = { c: '#E0604F', ink: '#7A2018', f: 'gloss' }
const T = [
  'M7.6 12.4C5.6 14.4 3 14.6 2.8 17.2C2.7 19.2 4.8 19.8 5.6 18.6',
  'M8.8 13.6C8.2 16.2 6.2 17 6.4 19.4C6.5 21 8.2 21.2 8.3 20',
  'M10.9 14.2C10.9 17 9.8 18.2 10.4 21',
  'M13.1 14.2C13.1 17 14.2 18.2 13.6 21',
  'M16.4 12.4C18.4 14.4 21 14.6 21.2 17.2C21.3 19.2 19.2 19.8 18.4 18.6',
  'M15.2 13.6C15.8 16.2 17.8 17 17.6 19.4C17.5 21 15.8 21.2 15.7 20',
]
const SUCK = [[3.7, 16.6], [3.9, 18.4], [6.7, 18.4], [7.4, 20.6], [20.3, 16.6], [20.1, 18.4], [17.3, 18.4], [16.6, 20.6]]

export default function render() {
  const out = new Out()
  const mantle = shape('M4.8 10.6C4.8 5.6 7.9 2.4 12 2.4C16.1 2.4 19.2 5.6 19.2 10.6C19.2 13.2 16.6 14.4 12 14.4C7.4 14.4 4.8 13.2 4.8 10.6Z')
  const arms = join(...T.map(d => rod(d, 2)))
  const all = join(F.copy(mantle), F.copy(arms))
  out.cls = 'wm-shadow'
  castShadow(out, all, all)
  out.cls = 'wm-a'
  piece(out, arms, 'c2', ARM, { thin: true })
  out.fill(join(...SUCK.map(([x, y]) => dot(x, y, 0.42))), v('tint', '#FFD3C8'), 0.9)
  out.cls = 'wm-k'
  contact(out, mantle, arms, 0.6, 0.35)
  piece(out, mantle, 'c1', PINK)
  for (const x of [9.3, 14.7]) {
    out.fill(dot(x, 10, 1.9), v('shine', '#FFFFFF'), 1, { extra: { stroke: v('edge', '#7A2018'), 'stroke-width': 0.3, 'stroke-opacity': 0.5 } })
    out.fill(dot(x + 0.25, 10.3, 1.1), v('ink', '#22160F'), 1)
    out.fill(dot(x - 0.15, 9.8, 0.38), v('shine', '#FFFFFF'), 1)
  }
  return out.nodes
}
