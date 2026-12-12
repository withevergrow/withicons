// forge/hand/gothic/gold-ingot.mjs — a stack of gilt ingots, two below and one on top: each a trapezoid bar with a bright
// gold-glass top face and a ruby stamp on its front, so it reads as gold bullion, not a grey slab with lumps.
import { G as g } from '../../styles/_gothic-kit.mjs'
import { paint } from '../../styles/_gothic-paint.mjs'

// far edge (a0..a1 @ yf), near edge (b0..b1 @ yn), bottom (c0..c1 @ yb)
function bar(a0, a1, yf, b0, b1, yn, c0, c1, yb, plate) {
  const body = g.poly([[a0, yf], [a1, yf], [b1, yn], [c1, yb], [c0, yb], [b0, yn]])
  const top = g.poly([[a0, yf], [a1, yf], [b1, yn], [b0, yn]])
  const mx = (c0 + c1) / 2, my = (yn + yb) / 2
  return { body, parts: [
    g.gilt(body, { plate }),
    g.glass(g.shrink(top, 0.35), 'c3', { plate, outline: 0.3, glow: 0.4, glint: false }),
    g.glass(g.rr(mx - 1.6, my - 0.95, mx + 1.6, my + 0.95, 0.5), 'c1', { plate, outline: 0.25, glint: false }),
  ] }
}

export default function render() {
  const L = bar(3.8, 9.8, 14.6, 2.8, 10.8, 16.8, 1.6, 12, 21.2, 'K')
  const R = bar(14.2, 20.2, 14.6, 13.2, 21.2, 16.8, 12, 22.4, 21.2, 'K')
  const T = bar(9, 15, 6.4, 8, 16, 8.6, 6.8, 17.2, 13, 'A')
  return paint([
    ...L.parts,
    g.cut(g.grow(R.body, 0.6)),
    ...R.parts,
    g.cut(g.grow(T.body, 0.6)),
    ...T.parts,
  ].flat(Infinity).filter(Boolean))
}
