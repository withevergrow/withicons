// forge/hand/pastel/sleigh.mjs — Santa's sleigh in side view: a curved blush seat with a high scrolled front and a
// butter curl, a gift in the seat, and a lavender runner that curls up at the nose on two struts; the generated blue
// blob with a flat runner had no clear sleigh shape.
import * as P from '../../styles/_pastel-prim.mjs'
import { entriesOf } from '../../styles/_pastel-compose.mjs'
import { HUES, swatch, paintEntries } from '../../styles/_pastel-paint.mjs'

const hx = h => [1, 3, 5].map(i => parseInt(h.slice(i, i + 2), 16))
const mix = (a, b, t) => '#' + hx(a).map((c, i) => Math.round(c + (hx(b)[i] - c) * t).toString(16).padStart(2, '0')).join('').toUpperCase()
const deeper = (n, t = 0.85) => ({ ...HUES[n], rim: mix(HUES[n].base, HUES[n].deep, t) })

export default function render(icon) {
  const body = P.path('M4.5 7.5 H5.75 C6.6 7.5 7.25 8.15 7.25 9 V12 H13.75 C15.5 12 16.25 10.75 16.5 9 C16.85 6.5 18.25 4.75 20.25 4.75 C21.75 4.75 22.75 5.75 22.75 7.25 C22.75 8.75 21.5 9.5 20.5 9.25 C19.75 12.5 18.5 16.25 14.5 16.25 H5.5 C3.85 16.25 3 15.25 3 13.75 V9 C3 8.15 3.65 7.5 4.5 7.5 Z')
  const E = entriesOf([
    ['butter@K', P.rr(8.75, 6, 14, 12.5, 1)],
    ['blush.flat@K', P.rr(10.75, 6, 12, 12.5, 0), P.ellipse(10.25, 5.5, 1.5, 0.95), P.ellipse(12.5, 5.5, 1.5, 0.95)],
    ['lavender.flat@K', P.seg2(6.5, 15.5, 6.5, 19.5, 1.4), P.seg2(14.25, 15.5, 14.25, 19.5, 1.4)],
    ['lavender.flat@K', P.bar([[2.25, 19.75], [17.5, 19.75]], 1.75), P.arc(17.5, 17, 2.75, -90, 90, 1.75)],
    ['blush@K', body],
    ['butter.flat@K', P.circle(20.25, 7.1, 1.05), P.rr(4.5, 13, 15, 14, 0.5)],
  ], icon)
  for (const e of E) if (e.mode !== 'ink' && e.hue !== 'paper') e.rim = 0.8
  return paintEntries(E, { hues: { blush: { ...swatch('#FF9AA6', '#E25F72', '#A8344A'), rim: '#EC7787' }, butter: deeper('butter'), lavender: deeper('lavender') }, glint: true })
}
