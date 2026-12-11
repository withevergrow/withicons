// forge/hand/coquette/snowboard.mjs — a blush snowboard on the diagonal with rounded tips marked by wine tip curves, a rose graphic stripe with a heart between two ribbon-red bindings with cream straps; replaces a slab with two holes and a bow that read as a pill or a ramp.
import { KIT as k } from '../../styles/_coquette-render.mjs'
import { paint } from '../../styles/_coquette-paint.mjs'

const D = Math.SQRT1_2
// a rectangle centred on (cx,cy): a along the board axis (-45deg), b across it
const box = (cx, cy, a, b, r) => k.poly([[-a, -b], [a, -b], [a, b], [-a, b]].map(([u, v]) => [cx + u * D + v * D, cy - u * D + v * D]), r)

export default function render() {
  const board = k.seg(5.4, 18.6, 18.6, 5.4, 6.4)
  return paint([[
    k.body(board),
    k.fill(k.inter(box(12, 12, 1.4, 4, 0), k.inset(board, 0.55)), 'c2'),
    k.heart(12, 12.1, 2.4, -45, { plate: 'K', ow: 0.35 }),
    k.ink('M4.6 15.6 A3 3 0 0 0 8.4 19.4 M15.6 4.6 A3 3 0 0 1 19.4 8.4', 0.5),
    k.satin(k.union(box(8.4, 15.6, 1, 2.6, 0.5), box(15.6, 8.4, 1, 2.6, 0.5)), { plate: 'A', ow: 0.4 }),
    k.fill(k.union(box(8.4, 15.6, 0.3, 2.1, 0), box(15.6, 8.4, 0.3, 2.1, 0)), 'c4', { plate: 'A' }),
  ]].flat(Infinity).filter(Boolean))
}
