// forge/hand/pastel/hand-grab.mjs — the pastel grabbing fist seen from the front: four curled peach fingers split by
// ink seams with a knuckle crease, and the thumb wrapped across them on its own rim; the generated one was a blob.
import * as Prim from '../../styles/_pastel-prim.mjs'
import { entriesOf } from '../../styles/_pastel-compose.mjs'
import { HUES, paintEntries } from '../../styles/_pastel-paint.mjs'

const hx = h => [1, 3, 5].map(i => parseInt(h.slice(i, i + 2), 16))
const mix = (a, b, t) => '#' + hx(a).map((c, i) => Math.round(c + (hx(b)[i] - c) * t).toString(16).padStart(2, '0')).join('').toUpperCase()
const deeper = (names, t = 0.85) => Object.fromEntries(names.map(n => [n, { ...HUES[n], rim: mix(HUES[n].base, HUES[n].deep, t) }]))
const paint = (E, names) => { for (const e of E) if (e.mode !== 'ink' && e.mode !== 'shade' && e.hue !== 'paper') e.rim = 0.8; return paintEntries(E, { hues: deeper(names), glint: true }) }

export default function render(icon) {
  const { rr, bar, seg2, unite, circle } = Prim
  const F = [[4.75, 8.25, 6], [8.25, 11.75, 4.5], [11.75, 15.25, 4.75], [15.25, 18.75, 6.25]]
  const body = unite(rr(4.75, 9, 19.75, 21, [2, 2, 4.5, 5.5]), ...F.map(([a, b, t]) => rr(a, t, b, 13, 1.75)))
  const thumb = bar([[3.75, 17.5], [6.5, 14.5], [12.5, 14.25]], 3.5)
  const E = entriesOf([
    ['peach@K', body],
    ['ink', seg2(8.25, 6.25, 8.25, 11.5, 0.9), seg2(11.75, 5.5, 11.75, 11.5, 0.9), seg2(15.25, 6.25, 15.25, 11.5, 0.9)],
    ['cut', bar([[3.75, 17.5], [6.5, 14.5], [12.5, 14.25]], 5)],
    ['peach@K', thumb],
  ], icon)
  return paint(E, ['peach'])
}
