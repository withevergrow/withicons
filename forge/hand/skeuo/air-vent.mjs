// skeuo / air-vent: a brushed-aluminium vent unit with a dark louvred opening (three raised steel slats) and three blue
// airflow ribbons streaming down from it. The generated drawing was a wood slab on curved legs, read as a stool.
import { parsePath } from '../../kernel/geom.mjs'
import * as F from '../../styles/_skeuo-field.mjs'
import { Out, piece, castShadow, contact, farBand, litBand, v } from '../../styles/_skeuo-paint.mjs'

const R = 1.6
const shape = d => F.exact(F.region(parsePath(d).map(s => s.pts), R), R)
const rod = (d, w) => F.exact(F.strokes(parsePath(d), w, R), R)
const dot = (x, y, r) => F.exact(F.strokes([{ pts: [[x, y]] }], 2 * r, R), R)
const join = (...G) => G.reduce((a, b) => F.union(a, b), F.field(R))

const ALU = { c: '#D6DBE1', ink: '#3A424D', f: 'metal', band: 0.8 }
const STEEL = { c: '#AEB7C2', ink: '#4E5864', f: 'satin' }
const SKY = { c: '#5DB4EE', ink: '#13537E', f: 'gloss' }
const UNIT = 'M4 3.5H20A2 2 0 0 1 22 5.5V10.5A2 2 0 0 1 20 12.5H4A2 2 0 0 1 2 10.5V5.5A2 2 0 0 1 4 3.5Z'
const OPEN = 'M4.2 5H19.8A0.7 0.7 0 0 1 20.5 5.7V10.3A0.7 0.7 0 0 1 19.8 11H4.2A0.7 0.7 0 0 1 3.5 10.3V5.7A0.7 0.7 0 0 1 4.2 5Z'
const SLATS = [5.45, 7.35, 9.25].map(y => `M4 ${y}H20L19.6 ${+(y + 1.3).toFixed(2)}H4.4Z`)
const AIR = ['M7 14.5C5.9 15.9 8.1 17.1 7 18.6', 'M12 14.5C10.9 16.1 13.1 17.6 12 19.6C11.5 20.4 11.6 20.9 12 21.4', 'M17 14.5C15.9 15.9 18.1 17.1 17 18.6']

export default function render() {
  const out = new Out()
  const unit = shape(UNIT)
  const open = shape(OPEN)
  const air = join(...AIR.map(d => rod(d, 1.6)))
  out.cls = 'wm-shadow'
  castShadow(out, unit, unit)
  out.cls = 'wm-k'
  piece(out, unit, 'c1', ALU)
  // the opening: a dark recess with shadow under its top lip and a lit bottom lip
  out.fill(open, v('ink', '#1F262E'), 0.92, { dp: 2, tol: 0.035 })
  out.fill(farBand(open, 0.3), v('shine', '#FFFFFF'), 0.55)
  for (const d of SLATS) {
    const s = shape(d)
    contact(out, s, open, 0.35, 0.5)
    piece(out, s, 'c3', STEEL, { noHot: true, noSpec: true })
  }
  out.cls = 'wm-a'
  castShadow(out, air, air, 0.6)
  piece(out, air, 'c2', SKY, { noHot: true })
  return out.nodes
}
