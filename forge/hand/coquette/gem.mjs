// forge/hand/coquette/gem.mjs — a cut gem with flat facets that catch the light one by one
import * as k from '../../styles/_coquette-kit.mjs'
import { paint } from '../../styles/_coquette-paint.mjs'

const out = k.poly([[6.4, 3.2], [17.6, 3.2], [22.4, 9.4], [12, 21.8], [1.6, 9.4]], 0.7), In = k.inset(out, 0.62)
const f = (pts, role, op = 1) => k.fill(k.inter(k.poly(pts, 0), In), role, { op })

export default function render() {
  return paint([
    k.fill(out, 'ink', { noShadow: false }), k.fill(In, 'c1'),
    f([[1, 9.4], [6, 3], [8, 9.4]], 'tint'), f([[6, 3], [12, 3], [8, 9.4]], 'edge'), f([[12, 3], [16, 9.4], [8, 9.4]], 'c4'), f([[12, 3], [18, 3], [16, 9.4]], 'tint'), f([[18, 3], [23, 9.4], [16, 9.4]], 'c1'),
    f([[1, 9.4], [8, 9.4], [12, 22.4]], 'tint'), f([[8, 9.4], [16, 9.4], [12, 22.4]], 'c1'), f([[16, 9.4], [23, 9.4], [12, 22.4]], 'c2'),
    k.ink('M2.2 9.4 H21.8 M6.6 3.8 L8 9.4 L12 3.8 L16 9.4 L17.4 3.8 M8 9.4 L12 21 L16 9.4', 0.7),
    k.fill(k.tube('M5.2 11 L8.4 14.8', 0.9), 'edge'),
    k.sparkle(20.8, 3.6, 1.9),
  ].flat(Infinity).filter(Boolean))
}
