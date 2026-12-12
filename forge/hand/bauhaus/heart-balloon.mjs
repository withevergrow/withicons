// forge/hand/bauhaus/heart-balloon.mjs — heart balloon: a clean red heart with a cream highlight, a small knot at its tip and a long S-curved black string; replaces a lopsided heart whose string clipped into it.
import { lens, poly, stroke } from '../../styles/_bauhaus-prim.mjs'
import { heart } from '../../styles/_bauhaus-kit.mjs'
import { compose } from '../../styles/_bauhaus-compose.mjs'
const tag = (cls, layers) => compose(layers, null).map(n => { n[1].class = cls; return n })

export default function render() {
  const h = heart(12, 8.75, 0.82)
  return [
    ...tag('wm-k', [
      ['ink', stroke('M12 17.5C10.75 19.25 13.5 20.25 12 22.5', 1.5)],
      ['c1', h.all, poly([[12, 14.25], [13.75, 17.75], [10.25, 17.75]], 0)],
      ['tint', lens(6.25, 8.25, 8.5, 5, 0.75)],
    ]),
  ]
}
