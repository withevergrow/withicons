// forge/hand/pastel/christmas-candle.mjs — one blush pillar candle on a lavender saucer, a clear butter flame (A) with a
// peach heart over an ink wick, and a small holly sprig (two mint leaves, blush berries) at its foot; the generated
// drawing crowded the candle with holly and orange leaves and the flame was tiny.
import * as P from '../../styles/_pastel-prim.mjs'
import { entriesOf } from '../../styles/_pastel-compose.mjs'
import { HUES, paintEntries } from '../../styles/_pastel-paint.mjs'

const hx = h => [1, 3, 5].map(i => parseInt(h.slice(i, i + 2), 16))
const mix = (a, b, t) => '#' + hx(a).map((c, i) => Math.round(c + (hx(b)[i] - c) * t).toString(16).padStart(2, '0')).join('').toUpperCase()
const deeper = (n, t = 0.85) => ({ ...HUES[n], rim: mix(HUES[n].base, HUES[n].deep, t) })

export default function render(icon) {
  const E = entriesOf([
    ['blush@K', P.rr(8.25, 9.75, 15.75, 19.5, [1.75, 1.75, 0.5, 0.5])],
    ['lavender@K', P.rr(3.5, 18.75, 20.5, 21.75, 1.5)],
    ['ink@K', P.seg2(12, 8.75, 12, 10.25, 1.2)],
    ['butter@A', P.drop(12, 5.75, 2.75, 12, 0.75, 0.5)],
    ['peach.flat@A', P.drop(12, 6.6, 1.25, 12, 4.1, 0.3)],
    ['mint@K', P.lens(9.5, 18, 3.5, 15.25, 1.9), P.lens(9.75, 17.5, 6.25, 12.25, 1.7)],
    ['blush.flat@K', P.circle(9.4, 18.1, 1.15), P.circle(11.3, 18.1, 1.15), P.circle(10.35, 16.6, 1.15)],
  ], icon)
  for (const e of E) if (e.mode !== 'ink') e.rim = 0.8
  return paintEntries(E, { hues: { blush: deeper('blush'), lavender: deeper('lavender'), butter: deeper('butter'), peach: deeper('peach'), mint: deeper('mint') }, glint: true })
}
