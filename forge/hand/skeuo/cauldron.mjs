// skeuo / cauldron: a round-bellied black iron cauldron on three stubby legs, with a thick rolled rim, a ring handle on
// each side, a green brew glowing in its mouth and green bubbles rising. The generated blue tub had no pot silhouette.
import { parsePath } from '../../kernel/geom.mjs'
import * as F from '../../styles/_skeuo-field.mjs'
import { Out, piece, castShadow, contact, farBand, litBand, v } from '../../styles/_skeuo-paint.mjs'

const R = 1.6
const shape = d => F.exact(F.region(parsePath(d).map(s => s.pts), R), R)
const rod = (d, w) => F.exact(F.strokes(parsePath(d), w, R), R)
const dot = (x, y, r) => F.exact(F.strokes([{ pts: [[x, y]] }], 2 * r, R), R)
const join = (...G) => G.reduce((a, b) => F.union(a, b), F.field(R))

const IRON = { c: '#3B3F47', ink: '#0E0F12', f: 'satin' }
const RIM = { c: '#4A4F58', ink: '#0E0F12', f: 'metal', band: 0.5 }
const BREW = { c: '#6BCB3A', ink: '#1F4A10', f: 'gloss' }
const BUBBLE = { c: '#A6E86A', ink: '#1F4A10', f: 'gloss' }
const BELLY = 'M4.2 10.4H19.8C21 15.4 18 19.6 12 19.6S3 15.4 4.2 10.4Z'
const RIMD = 'M3.9 8.4H20.1A1.4 1.4 0 0 1 20.1 11.2H3.9A1.4 1.4 0 0 1 3.9 8.4Z'
const MOUTH = 'M5 9.1H19A0.6 0.6 0 0 1 19 10.3H5A0.6 0.6 0 0 1 5 9.1Z'

export default function render() {
  const out = new Out()
  const belly = shape(BELLY)
  const rim = shape(RIMD)
  const legs = join(rod('M6.8 18L6.2 21', 1.7), rod('M17.2 18L17.8 21', 1.7), rod('M12 19.5V21.4', 1.7))
  const ears = join(rod('M4.3 12.2C2 12.2 2 15.6 4.4 15.4', 1.1), rod('M19.7 12.2C22 12.2 22 15.6 19.6 15.4', 1.1))
  const mouth = shape(MOUTH)
  const bubbles = join(dot(9.6, 6.6, 1.25), dot(13.9, 5.2, 1.55), dot(11.4, 2.9, 0.9))
  const pot = join(F.copy(belly), F.copy(rim), F.copy(legs), F.copy(ears))
  out.cls = 'wm-shadow'
  castShadow(out, pot, pot)
  out.cls = 'wm-k'
  piece(out, legs, 'c2', IRON, { thin: true })
  piece(out, ears, 'c2', RIM, { thin: true })
  contact(out, belly, join(F.copy(legs), F.copy(ears)), 0.6, 0.35)
  piece(out, belly, 'c1', IRON)
  contact(out, rim, belly, 0.6, 0.4)
  piece(out, rim, 'c2', RIM)
  // the brew in the mouth of the pot, lit from within
  out.fill(mouth, v('c3', BREW.c), 1, { dp: 2, tol: 0.035 })
  out.fill(litBand(mouth, 0.3), v('shadow', '#15110D'), 0.35)
  out.cls = 'wm-s'
  castShadow(out, bubbles, bubbles, 0.5)
  piece(out, bubbles, 'c4', BUBBLE, { noHot: true })
  return out.nodes
}
