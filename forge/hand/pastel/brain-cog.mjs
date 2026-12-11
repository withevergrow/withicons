// forge/hand/pastel/brain-cog.mjs — the family blush brain (two lobes, ink folds; the left folds are A) set up-left,
// with a small sky gear (S, spinning on its own axle) at the lower right behind a clear moat; the generated drawing
// sat the cog on a bumpy brain mass and the two merged into one blob at 24px.
import * as P from '../../styles/_pastel-prim.mjs'
import * as K from '../../styles/_pastel-kit.mjs'
import { entriesOf } from '../../styles/_pastel-compose.mjs'
import { HUES, paintEntries } from '../../styles/_pastel-paint.mjs'

const hx = h => [1, 3, 5].map(i => parseInt(h.slice(i, i + 2), 16))
const mix = (a, b, t) => '#' + hx(a).map((c, i) => Math.round(c + (hx(b)[i] - c) * t).toString(16).padStart(2, '0')).join('').toUpperCase()
const deeper = (n, t = 0.85) => ({ ...HUES[n], rim: mix(HUES[n].base, HUES[n].deep, t) })

export default function render(icon) {
  const T = s => P.move(P.scale(s, 0.92, 12, 12), -1.25, -0.75)
  const brain = T(P.join(P.circle(8.5, 8, 5), P.circle(15.5, 8, 5), P.circle(6.75, 13.75, 5), P.circle(17.25, 13.75, 5), P.rr(6.5, 9, 17.5, 20.5, 4.5)))
  const gx = 17.5, gy = 16.5
  const E = entriesOf([
    ['blush@K', P.unite(brain)],
    ['ink@K', T(P.seg2(12, 5, 12, 19.25, 1.6)), T(P.stroke('M15.75 5.75 C15.75 7 15 8 14 8.25', 1.4)), T(P.stroke('M18.5 11 C16.5 10.75 15.25 12 15.25 14', 1.4))],
    ['ink@A', T(P.stroke('M5.5 11 C7.5 10.75 8.75 12 8.75 14', 1.4)), T(P.stroke('M8.25 5.75 C8.25 7 9 8 10 8.25', 1.4))],
    ['cut', P.circle(gx, gy, 6.6)],
    ['sky@S', K.gear(gx, gy, 5.4, 3.9, 8, 2.3)],
    ['cut', P.circle(gx, gy, 1.5)],
  ], icon)
  for (const e of E) if (e.mode !== 'ink') e.rim = 0.8
  return paintEntries(E, { hues: { blush: deeper('blush'), sky: deeper('sky') }, glint: true })
}
