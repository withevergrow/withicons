// skeuo / mithai-box: an open sweet box: a red lid propped up behind with a gold border, a red tray with a gold band,
// and a row of sweets sitting in it: three round orange laddoos and two silver kaju-katli diamonds. The generated
// purple box with grey lumps had no legible sweets.
import { parsePath } from '../../kernel/geom.mjs'
import * as F from '../../styles/_skeuo-field.mjs'
import { Out, piece, castShadow, contact, farBand, litBand, v } from '../../styles/_skeuo-paint.mjs'

const R = 1.6
const shape = d => F.exact(F.region(parsePath(d).map(s => s.pts), R), R)
const rod = (d, w) => F.exact(F.strokes(parsePath(d), w, R), R)
const dot = (x, y, r) => F.exact(F.strokes([{ pts: [[x, y]] }], 2 * r, R), R)
const join = (...G) => G.reduce((a, b) => F.union(a, b), F.field(R))

const BOX = { c: '#C62828', ink: '#631414', f: 'satin' }
const LIDIN = { c: '#F5D8D8', ink: '#7A3A3A', f: 'card' }
const GOLD = { c: '#FFC107', ink: '#7A5A06', f: 'gold' }
const LADDOO = { c: '#FF9800', ink: '#7A3A06', f: 'satin' }
const KAJU = { c: '#ECEFF1', ink: '#4E5864', f: 'metal', band: 0.6 }
const LID = 'M4.8 3.4H19.2C19.8 3.4 20.2 3.8 20.3 4.4L21.2 12H2.8L3.7 4.4C3.8 3.8 4.2 3.4 4.8 3.4Z'
const LIDPAPER = 'M5.5 4.8H18.5L19.1 11H4.9Z'
const TRAY = 'M2.4 12.8H21.6V19.8C21.6 20.8 20.9 21.5 19.9 21.5H4.1C3.1 21.5 2.4 20.8 2.4 19.8Z'
const BAND = 'M2.4 15.4H21.6V16.8H2.4Z'
const diamond = (x, y) => `M${x} ${y - 2.4}L${x + 1.9} ${y}L${x} ${y + 2.4}L${x - 1.9} ${y}Z`

export default function render() {
  const out = new Out()
  const lid = shape(LID), paper = shape(LIDPAPER), tray = shape(TRAY)
  const band = F.intersect(shape(BAND), F.copy(tray))
  const kaju = join(shape(diamond(8.9, 10.4)), shape(diamond(15.1, 10.4)))
  const laddoo = join(...[5.5, 12, 18.5].map(cx => join(dot(cx, 11.2, 2.25), ...Array.from({ length: 9 }, (_, k) => dot(+(cx + 2.05 * Math.cos(k * 0.698 + 0.3)).toFixed(2), +(11.2 + 2.05 * Math.sin(k * 0.698 + 0.3)).toFixed(2), 0.4)))))
  const all = join(F.copy(lid), F.copy(tray), F.copy(laddoo), F.copy(kaju))
  out.cls = 'wm-shadow'
  castShadow(out, all, all)
  out.cls = 'wm-k'
  piece(out, lid, 'c1', BOX)
  piece(out, paper, 'tint', LIDIN, { noSpec: true })
  out.cls = 'wm-a'
  piece(out, kaju, 'c3', KAJU, { thin: true })
  contact(out, laddoo, kaju, 0.5, 0.3)
  piece(out, laddoo, 'c2', LADDOO, { noHot: true })
  // laddoo texture: a few sugar beads catching the light
  const grains = [[-0.9, -0.9], [0.6, -1.2], [-1.4, 0.4], [0.2, 0.1], [1.3, 0.6], [-0.4, 1.3]]
  out.fill(join(...[5.5, 12, 18.5].flatMap(cx => grains.map(([x, y]) => dot(cx + x, 11.2 + y, 0.26)))), v('ink', LADDOO.ink), 0.32)
  out.fill(join(...[5.5, 12, 18.5].flatMap(cx => grains.slice(0, 3).map(([x, y]) => dot(cx + x - 0.15, 11.2 + y - 0.2, 0.16)))), v('shine', '#FFFFFF'), 0.7)
  out.cls = 'wm-k'
  contact(out, tray, join(F.copy(laddoo), F.copy(kaju)), 0.6, 0.3)
  piece(out, tray, 'c1', BOX)
  piece(out, band, 'c4', GOLD, { thin: true })
  return out.nodes
}
