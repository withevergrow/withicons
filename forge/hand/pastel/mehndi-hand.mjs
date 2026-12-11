// forge/hand/pastel/mehndi-hand.mjs — an open peach palm facing us: four even rounded fingers and a thumb angled out to
// the left, decorated with a symmetrical henna motif in the palm's own ink (A): a mandala ring with a centre dot and
// petal dots, and a henna cap on each fingertip; the generated drawing had stubby uneven fingers and read as a paw.
import * as P from '../../styles/_pastel-prim.mjs'
import { entriesOf } from '../../styles/_pastel-compose.mjs'
import { HUES, paintEntries } from '../../styles/_pastel-paint.mjs'

const hx = h => [1, 3, 5].map(i => parseInt(h.slice(i, i + 2), 16))
const mix = (a, b, t) => '#' + hx(a).map((c, i) => Math.round(c + (hx(b)[i] - c) * t).toString(16).padStart(2, '0')).join('').toUpperCase()
const deeper = (n, t = 0.85) => ({ ...HUES[n], rim: mix(HUES[n].base, HUES[n].deep, t) })

export default function render(icon) {
  const w = 2.75, h = w / 2
  // finger centres and fingertip tops (index next to the thumb, pinky at the right)
  const F = [[7, 3.75], [11, 2.25], [15, 3], [19, 5.25]]
  const palm = P.unite(
    P.rr(5.5, 11, 20.5, 21.75, [2, 2, 4, 5]),
    ...F.map(([x, t]) => P.seg2(x, t + h, x, 13, w)),
    P.seg2(7.5, 18, 3, 11.75, 3.25),
  )
  const cx = 13, cy = 15.75
  const petals = [0, 45, 90, 135, 180, 225, 270, 315].map(a => P.circle(+(cx + 3.6 * Math.cos(a * Math.PI / 180)).toFixed(2), +(cy + 3.6 * Math.sin(a * Math.PI / 180)).toFixed(2), 0.55))
  const tips = F.map(([x, t]) => P.clip(P.seg2(x, t + h, x, 13, w - 1.1), P.rr(x - 2, t, x + 2, t + 2, 0)))
  const E = entriesOf([
    ['peach@K', palm],
    ['ink@A', P.ring(cx, cy, 2.5, 1.5), P.circle(cx, cy, 0.85), ...petals, ...tips,
      P.clip(P.seg2(3, 11.75, 7.5, 18, 2.1), P.circle(3, 11.75, 1.6))],
  ], icon)
  for (const e of E) if (e.mode !== 'ink') e.rim = 0.8
  return paintEntries(E, { hues: { peach: deeper('peach') }, glint: true })
}
