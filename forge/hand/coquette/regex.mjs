// forge/hand/coquette/regex.mjs — the regex dot-star as one tight cluster on a blush tile: a red satin asterisk up
// right and a red dot down left, with a small bow on the tile's corner; replaces loose floating fragments.
import { KIT as k } from '../../styles/_coquette-render.mjs'
import { paint } from '../../styles/_coquette-paint.mjs'

export default function render() {
  const cx = 14.6, cy = 9.6, L = 3.6
  const arms = [90, 30, -30].map(d => { const a = d * Math.PI / 180; return k.seg(cx - L * Math.cos(a), cy - L * Math.sin(a), cx + L * Math.cos(a), cy + L * Math.sin(a), 2.1) })
  return paint([[
    k.body(k.rr(3, 3, 21, 21, 3.2)),
    k.satin(k.union(arms), { plate: 'K', ow: 0.4 }),
    k.satin(k.disc(8.4, 16, 1.9), { plate: 'A', ow: 0.4 }),
    k.bow(4.4, 4.6, 0.5, -20),
  ]].flat(Infinity).filter(Boolean))
}
