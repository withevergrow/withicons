// skeuo / mosque: a cream stone prayer hall under a pointed onion dome with a gold crescent finial, a green arched door,
// and a tall slim minaret beside it with a balcony and a green spire. The generated drawing melted dome and minaret
// into one muddy shape.
import { parsePath } from '../../kernel/geom.mjs'
import * as F from '../../styles/_skeuo-field.mjs'
import { Out, piece, castShadow, contact, farBand, litBand, v } from '../../styles/_skeuo-paint.mjs'

const R = 1.6
const shape = d => F.exact(F.region(parsePath(d).map(s => s.pts), R), R)
const rod = (d, w) => F.exact(F.strokes(parsePath(d), w, R), R)
const dot = (x, y, r) => F.exact(F.strokes([{ pts: [[x, y]] }], 2 * r, R), R)
const join = (...G) => G.reduce((a, b) => F.union(a, b), F.field(R))

const STONE = { c: '#F1E6D0', ink: '#6A5A40', f: 'card' }
const DOME = { c: '#F6EEDD', ink: '#6A5A40', f: 'ceramic' }
const GOLD = { c: '#E7B33F', ink: '#7C5610', f: 'gold' }
const GREEN = { c: '#2E9E6B', ink: '#0E4A30', f: 'gloss' }
const HALL = 'M3.5 13.4H16.5A0.6 0.6 0 0 1 17.1 14V21.5H2.9V14A0.6 0.6 0 0 1 3.5 13.4Z'
const DOMED = 'M4.1 13.9C3.9 10.7 6.4 8.3 8.6 7.3C9.3 7 9.8 6.6 10 5.9C10.2 6.6 10.7 7 11.4 7.3C13.6 8.3 16.1 10.7 15.9 13.9Z'
const DOOR = 'M8.4 21.5V18.4C8.4 17.2 9.1 16.3 10 15.9C10.9 16.3 11.6 17.2 11.6 18.4V21.5Z'
const SHAFT = 'M18.6 9.6H21V21.5H18.6Z'
const BALCONY = 'M18 12.2H21.6A0.5 0.5 0 0 1 21.6 13.4H18A0.5 0.5 0 0 1 18 12.2Z'
const SPIRE = 'M18.4 9.8L19.8 5.2L21.2 9.8Z'

export default function render() {
  const out = new Out()
  const hall = shape(HALL), dome = shape(DOMED), door = shape(DOOR)
  const shaft = shape(SHAFT), balcony = shape(BALCONY), spire = F.exact(F.strokes(parsePath(SPIRE), 0.5, R, shape(SPIRE)), R)
  const finial = rod('M10 6.2V4.6', 0.7)
  // the crescent: a gold disc with a second disc bitten out of its upper right
  const crescent = F.exact(F.subtract(dot(9.8, 3.1, 1.55), dot(10.55, 2.55, 1.3)), R)
  const tip = rod('M19.8 5.3V3.9', 0.6)
  const all = join(F.copy(hall), F.copy(dome), F.copy(shaft), F.copy(balcony), F.copy(spire), F.copy(finial), F.copy(crescent), F.copy(tip))
  out.cls = 'wm-shadow'
  castShadow(out, all, all)
  out.cls = 'wm-k'
  piece(out, shaft, 'c2', STONE)
  piece(out, balcony, 'c2', STONE, { thin: true })
  piece(out, spire, 'c4', GREEN, { noHot: true })
  piece(out, tip, 'c3', GOLD, { thin: true })
  piece(out, hall, 'c2', STONE)
  contact(out, dome, hall, 0.5, 0.3)
  piece(out, dome, 'c1', DOME)
  // the door: a green lacquered arch set into the wall, shadow under its lintel
  out.fill(door, v('c4', GREEN.c), 1, { dp: 2, tol: 0.035 })
  out.fill(litBand(door, 0.5), v('shadow', '#15110D'), 0.4)
  out.fill(farBand(door, 0.3), v('shine', '#FFFFFF'), 0.35)
  piece(out, finial, 'c3', GOLD, { thin: true })
  out.cls = 'wm-s'
  piece(out, crescent, 'c3', GOLD, { thin: true })
  return out.nodes
}
