// forge/hand/coquette/dumpling.mjs — a cream half-moon dumpling on a flat bottom with a crimped seam of five pleats
// along its curved top, short pleat folds under each crimp, on a rose dish; replaces a smooth loaf that read as bread.
import { KIT as k } from '../../styles/_coquette-render.mjs'
import { paint } from '../../styles/_coquette-paint.mjs'

export default function render() {
  const bodyF = k.grow(k.inset(k.path('M2.8 18.2 C3 12 6.6 8.4 12 8.4 C17.4 8.4 21 12 21.2 18.2 Z'), 1), 1)
  // five crimps along the top seam
  const crimps = [[6.2, 10.6, -38], [9, 8.4, -18], [12, 7.6, 0], [15, 8.4, 18], [17.8, 10.6, 38]]
  const seam = k.union(crimps.map(([x, y, r]) => k.ellipse(x, y, 1.75, 1.45, r)))
  return paint([[
    k.rose(k.ellipse(12, 19.3, 10.4, 2.1), { plate: 'K', ow: 0.5 }),
    k.cream(k.union(bodyF, seam)),
    k.ink('M7.6 12 Q8.4 13.2 8.4 14.4 M10.5 10.4 Q10.9 11.6 10.9 12.8 M13.5 10.4 Q13.1 11.6 13.1 12.8 M16.4 12 Q15.6 13.2 15.6 14.4', 0.85),
  ]].flat(Infinity).filter(Boolean))
}
