// skeuo / snowboard: a glossy red snowboard in profile, tilted up to the right, with upturned nose and tail, a yellow
// graphic stripe along its deck and two charcoal bindings standing on it. The generated drawing was a flat orange pill
// with two holes that read as a bandage.
import * as F from '../../styles/_skeuo-field.mjs'
import { Out, piece, castShadow, contact, v } from '../../styles/_skeuo-paint.mjs'

const R = 1.6
// board space: u along the board, w up off the deck; turned -30 degrees about (12, 13.8)
const CX = 12, CY = 13.8, CO = Math.cos(-Math.PI / 6), SI = Math.sin(-Math.PI / 6)
const P = (u, w) => [CX + u * CO + w * SI, CY + u * SI - w * CO]
const lift = u => { const a = Math.abs(u); return a < 6 ? 0 : 1.9 * ((a - 6) / 4) ** 2 }
const line = (u0, u1, off = 0, n = 40) => Array.from({ length: n + 1 }, (_, i) => { const u = u0 + (u1 - u0) * i / n; return P(u, lift(u) + off) })
const tube = (pts, w) => F.exact(F.strokes([{ pts }], w, R), R)

const BOARD = { c: '#E5483A', ink: '#6E140C', f: 'gloss' }
const STRIPE = { c: '#F7C531', ink: '#7A5A06', f: 'gloss' }
const BIND = { c: '#3B414C', ink: '#121418', f: 'gloss' }

export default function render() {
  const out = new Out()
  const board = tube(line(-10, 10), 3.1)
  // each binding: a base plate on the deck and a high-back rising at its heel
  const binds = [-3.6, 3.4].map(c => F.union(tube([P(c - 1.3, 2.15), P(c + 1.3, 2.15)], 1.3), tube([P(c - 1.05, 2.2), P(c - 0.75, 4.9)], 1.4)))
  const bindAll = F.union(F.copy(binds[0]), binds[1])
  const all = F.union(F.copy(board), bindAll)
  out.cls = 'wm-shadow'
  castShadow(out, all, all)
  out.cls = 'wm-k'
  piece(out, board, 'c1', BOARD)
  // the graphic stripe along the deck
  const stripe = tube(line(-8.4, 8.4, 0.05), 0.7)
  out.fill(stripe, v('c3', STRIPE.c), 1)
  out.fill(tube(line(-8.4, 8.4, 0.35), 0.18), v('shine', '#FFFFFF'), 0.5)
  // bindings: high-backs on the deck, each with a pale strap across it
  out.cls = 'wm-a'
  contact(out, bindAll, board, 0.5, 0.35)
  piece(out, bindAll, 'c2', BIND)
  for (const c of [-3.6, 3.4]) out.fill(tube([P(c - 0.5, 3.5), P(c + 1.25, 2.45)], 0.6), v('c3', STRIPE.c), 0.95)
  return out.nodes
}
