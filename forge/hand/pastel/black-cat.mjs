// forge/hand/pastel/black-cat.mjs — a sitting "black" cat in a mid-tone dusk lavender with a lighter edge, so it reads
// dark on white and still glows on dark: a full round body, a round head with two pointed ears (blush insides), butter
// eyes with slit pupils and a curled tail (A) at the left; the old drawing was a heavy plum arch on spindly legs.
import * as P from '../../styles/_pastel-prim.mjs'
import { entriesOf } from '../../styles/_pastel-compose.mjs'
import { HUES, swatch, paintEntries } from '../../styles/_pastel-paint.mjs'

const hx = h => [1, 3, 5].map(i => parseInt(h.slice(i, i + 2), 16))
const mix = (a, b, t) => '#' + hx(a).map((c, i) => Math.round(c + (hx(b)[i] - c) * t).toString(16).padStart(2, '0')).join('').toUpperCase()
const deeper = (n, t = 0.85) => ({ ...HUES[n], rim: mix(HUES[n].base, HUES[n].deep, t) })

export default function render(icon) {
  const body = P.path('M7.25 21.5 C6 21.5 5.5 20.5 5.9 19.25 C6.6 16 8.25 13 11.25 12 L16.25 12 C19 13 20.4 16 20.9 19.25 C21.1 20.6 20.5 21.5 19.25 21.5 Z')
  const head = P.unite(
    P.ellipse(13.75, 9, 5, 4.4),
    P.poly([[8.8, 9], [8.6, 1.75], [13.25, 5]], [0.7, 0.7, 0.7]),
    P.poly([[14.25, 5], [18.9, 1.75], [18.7, 9]], [0.7, 0.7, 0.7]),
  )
  const cat = P.unite(body, head)
  const tail = P.stroke('M8 20.5 C3.5 20.5 2.75 17 3.5 14.5 C4 12.75 5.75 12.25 6.25 13.5', 2.5)
  const E = entriesOf([
    ['lavender@A', tail],
    ['lavender@K', cat],
    ['blush.flat@K', P.poly([[9.9, 6.6], [9.75, 3.75], [12, 5.4]], 0.4), P.poly([[15.5, 5.4], [17.75, 3.75], [17.6, 6.6]], 0.4)],
    ['butter.flat@K', P.ellipse(11.75, 9.25, 1.35, 1.6), P.ellipse(15.75, 9.25, 1.35, 1.6)],
    ['ink@K', P.ellipse(11.75, 9.25, 0.4, 1.15), P.ellipse(15.75, 9.25, 0.4, 1.15)],
    ['blush.flat@K', P.poly([[13, 11.1], [14.5, 11.1], [13.75, 11.9]], 0.3)],
    ['lavender.flat@K', P.ellipse(11.6, 20.6, 1.9, 1.3), P.ellipse(15.6, 20.6, 1.9, 1.3)],
  ], icon)
  for (const e of E) if (e.mode !== 'ink') e.rim = 0.8
  return paintEntries(E, {
    // mid-tone dusk lavender: dark enough to say "black cat" on white, a lighter lavender rim to hold the shape on dark
    hues: { lavender: { ...swatch('#A897DA', '#7865BC', '#3E3277'), rim: '#C6B8F0', light: '#CFC4F2' }, blush: deeper('blush'), butter: deeper('butter') },
    roles: { lavender: 'c1', butter: 'c2', blush: 'accent' },
    glint: true,
  })
}
