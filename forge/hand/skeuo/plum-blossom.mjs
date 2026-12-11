// skeuo / plum-blossom: a pink five-petal plum blossom with a deep pink heart and gold-tipped stamens, on a brown
// twig that rises from the bottom left with a side shoot and a bud. The generated blue flower on a grey twig read as a key.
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

const PINK = { c: '#F48FB1', ink: '#8C2350', f: 'satin' }
const HEART = { c: '#C2185B', ink: '#5C0A2A', f: 'gloss' }
const WOOD = { c: '#8A5A3A', ink: '#3E2414', f: 'wood' }
const CX = 14.75, CY = 9

export default function render() {
  const out = new Out()
  const twig = rod('M2.75 21.5C5.2 19.2 7.3 17 9 15C10.2 13.6 11.2 12.5 12.2 11.6', 1.7)
  const shoot = rod('M7.7 16.5C6.8 15.5 5.8 14.7 4.6 14.2', 1.1)
  const bud = dot(4, 13.6, 1.55)
  const petals = [0, 1, 2, 3, 4].map(k => {
    const a = -Math.PI / 2 + k * 2 * Math.PI / 5
    return dot(+(CX + 3.55 * Math.cos(a)).toFixed(2), +(CY + 3.55 * Math.sin(a)).toFixed(2), 2.95)
  })
  const flower = join(...petals.map(F.copy))
  const all = join(F.copy(twig), F.copy(shoot), F.copy(bud), F.copy(flower))
  out.cls = 'wm-shadow'
  castShadow(out, all, all)
  out.cls = 'wm-a'
  piece(out, shoot, 'c2', WOOD, { thin: true })
  piece(out, twig, 'c2', WOOD, { thin: true })
  piece(out, bud, 'c1', PINK, { thin: true })
  out.cls = 'wm-k'
  // back petals first so each lies over the one behind it
  for (const k of [3, 2, 4, 1, 0]) piece(out, petals[k], 'c1', PINK)
  out.cls = 'wm-s'
  const heart = dot(CX, CY, 1.6)
  piece(out, heart, 'c3', HEART, { thin: true })
  for (let k = 0; k < 7; k++) {
    const a = -Math.PI / 2 + 0.45 + k * 2 * Math.PI / 7
    const x = +(CX + 2.75 * Math.cos(a)).toFixed(2), y = +(CY + 2.75 * Math.sin(a)).toFixed(2)
    out.fill(rod(`M${+(CX + 1.3 * Math.cos(a)).toFixed(2)} ${+(CY + 1.3 * Math.sin(a)).toFixed(2)}L${x} ${y}`, 0.32), v('ink', HEART.ink), 0.75)
    out.fill(dot(x, y, 0.5), v('accent', '#F6C445'), 1)
  }
  return out.nodes
}
