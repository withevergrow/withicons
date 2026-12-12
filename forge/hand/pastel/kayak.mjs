// forge/hand/pastel/kayak.mjs — a kayak from above on the diagonal: a long slim pointed blush hull with a lavender cockpit ring, and a sky double paddle (A) crossing it with a blade at each end; the generated leaf hull with big blades read as a rocket.
import * as P from '../../styles/_pastel-prim.mjs'
import { entriesOf } from '../../styles/_pastel-compose.mjs'
import { HUES, paintEntries } from '../../styles/_pastel-paint.mjs'

const hx = h => [1, 3, 5].map(i => parseInt(h.slice(i, i + 2), 16))
const mix = (a, b, t) => '#' + hx(a).map((c, i) => Math.round(c + (hx(b)[i] - c) * t).toString(16).padStart(2, '0')).join('').toUpperCase()
const deeper = (names, t = 0.85) => Object.fromEntries(names.map(n => [n, { ...HUES[n], rim: mix(HUES[n].base, HUES[n].deep, t) }]))

export default function render(icon) {
  const E = entriesOf([
    ['blush@K', P.lens(2.75, 21.25, 21.25, 2.75, 3)],
    ['lavender@K', P.rot(P.ellipse(12, 12, 3.25, 1.9), -45, 12, 12)],
    ['blush.well@K', P.rot(P.ellipse(12, 12, 2.1, 1), -45, 12, 12)],
    ['sky.flat@A', P.seg2(6.5, 6.5, 17.5, 17.5, 1.25)],
    ['sky@A', P.rot(P.ellipse(4.75, 4.75, 1.4, 2.75), -45, 4.75, 4.75), P.rot(P.ellipse(19.25, 19.25, 1.4, 2.75), -45, 19.25, 19.25)],
  ], icon)
  for (const e of E) if (e.mode !== 'ink' && e.hue !== 'paper') e.rim = 0.8
  return paintEntries(E, { hues: deeper(['blush', 'lavender', 'sky']), glint: true })
}
