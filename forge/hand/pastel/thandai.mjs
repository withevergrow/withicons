// forge/hand/pastel/thandai.mjs — a tall glass of thandai: a sky tumbler filled with cream milk, a lavender straw,
// and a garnish (A) of blush rose petals and a peach almond floating on top; the generated green tapered cup with a
// leaf read as a bucket.
import * as P from '../../styles/_pastel-prim.mjs'
import { entriesOf } from '../../styles/_pastel-compose.mjs'
import { HUES, swatch, paintEntries } from '../../styles/_pastel-paint.mjs'

const hx = h => [1, 3, 5].map(i => parseInt(h.slice(i, i + 2), 16))
const mix = (a, b, t) => '#' + hx(a).map((c, i) => Math.round(c + (hx(b)[i] - c) * t).toString(16).padStart(2, '0')).join('').toUpperCase()
const deeper = (n, t = 0.85) => ({ ...HUES[n], rim: mix(HUES[n].base, HUES[n].deep, t) })

export default function render(icon) {
  const glass = P.poly([[6, 4], [18, 4], [16.5, 21.5], [7.5, 21.5]], [1, 1, 1.5, 1.5])
  const milk = P.clip(P.poly([[6.5, 8.5], [17.5, 8.5], [16.1, 20.75], [7.9, 20.75]], [0, 0, 1, 1]), glass)
  const E = entriesOf([
    ['sky.flat@K', glass],
    ['lavender.flat@K', P.bar([[13, 14], [15.5, 3.5], [18.75, 1.75]], 1.5)],
    ['paper@K', milk],
    ['blush.flat@A', P.lens(8.25, 8.25, 11, 7.5, 1.15), P.lens(12.5, 7.25, 10.75, 9.25, 1)],
    ['peach.flat@A', P.lens(13.25, 8.75, 16.25, 7.75, 1.1)],
  ], icon)
  for (const e of E) if (e.mode !== 'ink' && e.hue !== 'paper') e.rim = 0.8
  return paintEntries(E, {
    hues: { sky: deeper('sky'), lavender: deeper('lavender'), blush: deeper('blush'), peach: { ...swatch('#F2C49E', '#C98B5C', '#8A5228'), rim: '#D19A6E' }, paper: { ...swatch('#FFF6E4', '#E8BE8A', '#9A6A2C'), rim: '#E9C79E' } },
    glint: true,
  })
}
