// forge/hand/pastel/door-lock.mjs — a locked door: a peach frame on its sill around a lavender door panel with a butter knob, and a mint padlock (S body, A shackle) at the bottom right behind a moat of open page; the generated arch lump read as a cloud.
import * as P from '../../styles/_pastel-prim.mjs'
import { entriesOf } from '../../styles/_pastel-compose.mjs'
import { HUES, paintEntries } from '../../styles/_pastel-paint.mjs'

const hx = h => [1, 3, 5].map(i => parseInt(h.slice(i, i + 2), 16))
const mix = (a, b, t) => '#' + hx(a).map((c, i) => Math.round(c + (hx(b)[i] - c) * t).toString(16).padStart(2, '0')).join('').toUpperCase()
const deeper = (names, t = 0.85) => Object.fromEntries(names.map(n => [n, { ...HUES[n], rim: mix(HUES[n].base, HUES[n].deep, t) }]))

export default function render(icon) {
  const lockBody = P.rr(13.25, 15.25, 21.75, 21.75, 1.75)
  const shackle = P.stroke('M15.25 15.75 V13.75 A2.25 2.25 0 0 1 19.75 13.75 V15.75', 1.9)
  const lock = P.unite(lockBody, shackle)
  const E = entriesOf([
    ['peach@K', P.unite(P.rr(3.5, 2.25, 16.5, 20.5, [2.75, 2.75, 0, 0]), P.rr(2, 19, 13, 21.5, 1.25))],
    ['lavender@K', P.rr(5.75, 4.5, 14.25, 19.25, [1.5, 1.5, 0.5, 0.5])],
    ['butter.flat@K', P.circle(12, 11, 1.25)],
    ['cut', P.stroke(P.shapeD(lock), 2.6)],
    ['mint.flat@A', shackle],
    ['mint@S', lockBody],
    ['ink@S', P.circle(17.5, 17.9, 1), P.seg2(17.5, 18.4, 17.5, 19.9, 0.9)],
  ], icon)
  for (const e of E) if (e.mode !== 'ink') e.rim = 0.8
  return paintEntries(E, { hues: deeper(['peach', 'lavender', 'butter', 'mint']), glint: true })
}
