// forge/hand/pastel/hand-metal.mjs — the pastel rock-on hand: index and pinky raised as clean rounded fingers, the two
// middle fingers folded as knuckle bumps and the thumb clamped over them on its own rim; the generated one was lumpy.
import * as Prim from '../../styles/_pastel-prim.mjs'
import { entriesOf } from '../../styles/_pastel-compose.mjs'
import { HUES, paintEntries } from '../../styles/_pastel-paint.mjs'

const hx = h => [1, 3, 5].map(i => parseInt(h.slice(i, i + 2), 16))
const mix = (a, b, t) => '#' + hx(a).map((c, i) => Math.round(c + (hx(b)[i] - c) * t).toString(16).padStart(2, '0')).join('').toUpperCase()
const deeper = (names, t = 0.85) => Object.fromEntries(names.map(n => [n, { ...HUES[n], rim: mix(HUES[n].base, HUES[n].deep, t) }]))
const paint = (E, names) => { for (const e of E) if (e.mode !== 'ink' && e.mode !== 'shade' && e.hue !== 'paper') e.rim = 0.8; return paintEntries(E, { hues: deeper(names), glint: true }) }

export default function render(icon) {
  const { rr, seg2, bar, unite } = Prim
  const body = unite(
    rr(4.75, 11, 19, 21.5, [2, 2, 4.5, 5.5]),
    seg2(6.5, 4, 6.5, 13, 3.25), seg2(17.25, 5.25, 17.25, 13, 3.25),
    rr(8.25, 9.5, 11.75, 13.5, 1.6), rr(11.75, 9.5, 15.5, 13.5, 1.6),
  )
  const thumb = bar([[4, 18.25], [7, 15.25], [13.5, 14.75]], 3.5)
  const E = entriesOf([
    ['peach@K', body],
    ['cut', bar([[4, 18.25], [7, 15.25], [13.5, 14.75]], 5)],
    ['peach@K', thumb],
  ], icon)
  return paint(E, ['peach'])
}
