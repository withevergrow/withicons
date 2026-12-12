// skeuo / reindeer: a reindeer's face, front on: a warm brown head with a cream muzzle, leaf ears out to the sides,
// two tan antlers each branching into three tines, bright eyes and a glossy red nose. The generated purple head had
// muddy features and antlers that read as a cross.
import { parsePath } from '../../kernel/geom.mjs'
import * as F from '../../styles/_skeuo-field.mjs'
import { Out, piece, castShadow, contact, farBand, litBand, v } from '../../styles/_skeuo-paint.mjs'

const R = 1.6
const shape = d => F.exact(F.region(parsePath(d).map(s => s.pts), R), R)
const rod = (d, w) => F.exact(F.strokes(parsePath(d), w, R), R)
const dot = (x, y, r) => F.exact(F.strokes([{ pts: [[x, y]] }], 2 * r, R), R)
const join = (...G) => G.reduce((a, b) => F.union(a, b), F.field(R))

const n = x => +x.toFixed(2)
const mirror = d => d.replace(/(-?\d+(?:\.\d+)?) (-?\d+(?:\.\d+)?)/g, (m, x, y) => `${n(24 - +x)} ${y}`)
const FUR = { c: '#8B5A2B', ink: '#3F2813', f: 'satin' }
const HORN = { c: '#D9B98A', ink: '#6E5030', f: 'satin' }
const NOSE = { c: '#E0262F', ink: '#6E0A0E', f: 'gloss' }
const MUZ = { c: '#F3E3C8', ink: '#7A6040', f: 'satin' }
const HEAD = 'M12 7.6C15.2 7.6 17 9.8 16.9 12.6C16.8 15.2 15.8 17.4 15.2 18.8C14.6 20.4 13.4 21.4 12 21.4S9.4 20.4 8.8 18.8C8.2 17.4 7.2 15.2 7.1 12.6C7 9.8 8.8 7.6 12 7.6Z'
const EAR = 'M7.6 10.4C6 9 3.6 8.8 2.2 9.8C3.2 11.6 5.6 12.6 7.6 12.2Z'
const ANTLER = 'M9.6 8.4C9 6 7.6 4.2 5.4 2.8M8.1 5.2C8.4 4 8.8 3.1 9.5 2.2M7.4 4.4C6.2 4.6 4.8 5.2 3.6 6.2'
const MUZZLE = 'M12 14.6C14 14.6 15.4 15.8 15.4 17.6C15.4 19.6 13.9 21 12 21S8.6 19.6 8.6 17.6C8.6 15.8 10 14.6 12 14.6Z'

export default function render() {
  const out = new Out()
  const head = shape(HEAD), ears = join(shape(EAR), shape(mirror(EAR))), muzzle = shape(MUZZLE)
  const antlers = join(rod(ANTLER, 1.35), rod(mirror(ANTLER), 1.35))
  const all = join(F.copy(head), F.copy(ears), F.copy(antlers))
  out.cls = 'wm-shadow'
  castShadow(out, all, all)
  out.cls = 'wm-k'
  piece(out, antlers, 'c2', HORN, { thin: true })
  piece(out, ears, 'c1', FUR, { thin: true })
  // ear linings
  out.fill(join(shape('M7 10.8C5.8 10 4.4 9.9 3.4 10.2C4.4 11.2 5.8 11.6 7 11.4Z'), shape(mirror('M7 10.8C5.8 10 4.4 9.9 3.4 10.2C4.4 11.2 5.8 11.6 7 11.4Z'))), v('c4', MUZ.c), 0.85)
  contact(out, head, join(F.copy(ears), F.copy(antlers)), 0.5, 0.35)
  piece(out, head, 'c1', FUR)
  piece(out, muzzle, 'c4', MUZ, { noHot: true })
  // eyes: dark glossy beads with a catch light
  for (const x of [9.9, 14.1]) {
    out.fill(dot(x, 12.2, 0.95), v('ink', '#2A1608'), 1)
    out.fill(dot(x - 0.3, 11.85, 0.32), v('shine', '#FFFFFF'), 0.95)
  }
  // mouth
  out.fill(rod('M10.9 19.6Q12 20.2 13.1 19.6', 0.4), v('ink', '#2A1608'), 0.55)
  out.cls = 'wm-s'
  const nose = shape('M12 15.4C13.5 15.4 14.4 16.2 14.4 17.3C14.4 18.4 13.4 19 12 19S9.6 18.4 9.6 17.3C9.6 16.2 10.5 15.4 12 15.4Z')
  castShadow(out, nose, nose, 0.5)
  piece(out, nose, 'c3', NOSE)
  return out.nodes
}
