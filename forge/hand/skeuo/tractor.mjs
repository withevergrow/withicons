// skeuo / tractor: a red gloss farm tractor in profile: a cab with a glass window over a huge black rear wheel, a long
// engine hood with a steel exhaust stack, and a small front wheel. The generated ivory outline looked washed out.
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

const RED = { c: '#D8392B', ink: '#6E120B', f: 'gloss' }
const GLASS = { c: '#9BD3F5', ink: '#2A6E9C', f: 'glass' }
const TYRE = { c: '#3A3E45', ink: '#121418', f: 'rubber' }
const HUB = { c: '#F6B90F', ink: '#7A5600', f: 'gloss' }
const STEEL = { c: '#BFC7D0', ink: '#4E5864', f: 'metal' }

export default function render() {
  const out = new Out()
  const body = shape('M3.5 13V5A1.6 1.6 0 0 1 5.1 3.4H10.3A1.6 1.6 0 0 1 11.9 5V9.2H19.6A1.9 1.9 0 0 1 21.5 11.1V14.6A1.4 1.4 0 0 1 20.1 16H5Z')
  const win = shape(rr(5.3, 10.1, 5.2, 9.4, 0.8))
  const pipe = rod('M17.2 9V4.6', 1.5)
  const rear = dot(7, 16.4, 5.4)
  const front = dot(18.6, 18.6, 3.3)
  const rearHub = dot(7, 16.4, 2.2)
  const frontHub = dot(18.6, 18.6, 1.3)
  const all = join(F.copy(body), F.copy(pipe), F.copy(rear), F.copy(front))
  out.cls = 'wm-shadow'
  castShadow(out, all, all)
  out.cls = 'wm-k'
  piece(out, pipe, 'c3', STEEL, { thin: true })
  piece(out, body, 'c1', RED)
  contact(out, win, body, 0.4, 0.3)
  piece(out, win, 'tint', GLASS)
  // hood louvres: three debossed slots
  for (const x of [14.2, 15.6, 17]) out.fill(rod(`M${x} 11.2V13.6`, 0.5), v('ink', RED.ink), 0.45)
  for (const [w, h] of [[rear, rearHub], [front, frontHub]]) {
    contact(out, w, body, 0.6, 0.35)
    piece(out, w, 'c4', TYRE)
    contact(out, h, w, 0.35, 0.35)
    piece(out, h, 'accent', HUB, { thin: true })
  }
  // tread lugs on the rear tyre
  for (let i = 0; i < 12; i++) {
    const a = i * Math.PI / 6, c = Math.cos(a), s = Math.sin(a)
    const x0 = +(7 + c * 4.3).toFixed(2), y0 = +(16.4 + s * 4.3).toFixed(2), x1 = +(7 + c * 5.1).toFixed(2), y1 = +(16.4 + s * 5.1).toFixed(2)
    out.fill(rod(`M${x0} ${y0}L${x1} ${y1}`, 0.45), v('shine', '#FFFFFF'), 0.18)
  }
  return out.nodes
}
