// forge/hand/pastel/motorcycle.mjs — a side-view motorbike: two big lavender wheels with thick tyres and paper hubs,
// a peach tank-and-tail body with a lavender saddle on it, a butter engine block, a raked fork with handlebars and a
// headlight; replaces a thin frame whose tank, bars and wheels merged at 24px.
import * as P from '../../styles/_pastel-prim.mjs'
import { entriesOf } from '../../styles/_pastel-compose.mjs'
import { HUES, swatch, paintEntries } from '../../styles/_pastel-paint.mjs'

const hx = h => [1, 3, 5].map(i => parseInt(h.slice(i, i + 2), 16))
const mix = (a, b, t) => '#' + hx(a).map((c, i) => Math.round(c + (hx(b)[i] - c) * t).toString(16).padStart(2, '0')).join('').toUpperCase()
const deeper = (n, t = 0.85) => ({ ...HUES[n], rim: mix(HUES[n].base, HUES[n].deep, t) })

export default function render(icon) {
  const wl = [5.25, 17], wr = [18.75, 17]
  const E = entriesOf([
    ['peach.flat@K', P.bar([[...wr], [16.25, 8.75]], 2)],
    ['lavender.flat@K', P.bar([[16.25, 8.75], [14.75, 6.5], [13, 6.5]], 1.75)],
    ['butter.flat@K', P.rr(9.5, 12.5, 14.25, 16.25, 1)],
    ['peach@K', P.path('M3 11.75 C3 11.05 3.55 10.5 4.25 10.5 H9.25 C9.75 9 11.25 8 13 8 C15 8 16.25 9.25 16.25 11 C16.25 12.5 15.25 13.5 13.75 13.5 H4.75 C3.8 13.5 3 12.7 3 11.75 Z')],
    ['lavender@K', P.pill(3.75, 8.75, 10.25, 11)],
    ['butter.flat@K', P.circle(17.75, 10, 1.1)],
    ['cut', P.circle(...wl, 4.6), P.circle(...wr, 4.6)],
    ['lavender@K', P.circle(...wl, 3.85), P.circle(...wr, 3.85)],
    ['paper.flat@K', P.circle(...wl, 1.6), P.circle(...wr, 1.6)],
  ], icon)
  for (const e of E) if (e.mode !== 'ink' && e.hue !== 'paper') e.rim = 0.8
  return paintEntries(E, { hues: { lavender: deeper('lavender'), peach: deeper('peach'), butter: deeper('butter') }, glint: true })
}
