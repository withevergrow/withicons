// forge/hand/pastel/avatar-dino.mjs — the pastel dino avatar: a big face-forward mint head with a row of butter spikes
// on the crown, big ink eyes, blush cheeks, two nostril dots and a smile, over a mint bust with a paper belly; the
// generated one was a pink side-on blob with no readable head or body.
import * as Prim from '../../styles/_pastel-prim.mjs'
import { entriesOf } from '../../styles/_pastel-compose.mjs'
import { HUES, swatch, paintEntries } from '../../styles/_pastel-paint.mjs'

const hx = h => [1, 3, 5].map(i => parseInt(h.slice(i, i + 2), 16))
const mix = (a, b, t) => '#' + hx(a).map((c, i) => Math.round(c + (hx(b)[i] - c) * t).toString(16).padStart(2, '0')).join('').toUpperCase()
const deeper = (names, t = 0.85) => Object.fromEntries(names.map(n => [n, { ...HUES[n], rim: mix(HUES[n].base, HUES[n].deep, t) }]))
const hue = (base, deep, ink) => ({ base, deep, ink, rim: mix(base, deep, 0.9), light: mix(base, '#FFFFFF', 0.62) })

export default function render(icon) {
  const { circle, ellipse, poly, unite, stroke, path } = Prim
  const spike = (x, y, s) => poly([[x - s, y + s * 0.9], [x, y - s * 0.9], [x + s, y + s * 0.9]], [0.9, 1, 0.9])
  const head = unite(ellipse(12, 11.75, 7.75, 6.5))
  const body = path('M5 22.5 C5 18.9 8 17 12 17 C16 17 19 18.9 19 22.5 Z')
  const E = entriesOf([
    ['butter@K', spike(7.5, 5, 2.2), spike(12, 3.4, 2.6), spike(16.5, 5, 2.2)],
    ['mint@K', body],
    ['paper.flat@K', ellipse(12, 21.25, 2.75, 2.25)],
    ['mint@K', head],
    ['blush.flat@K', ellipse(7.1, 14.1, 1.25, 0.8), ellipse(16.9, 14.1, 1.25, 0.8)],
    ['ink@A', ellipse(9.25, 11.25, 1.25, 1.6), ellipse(14.75, 11.25, 1.25, 1.6)],
    ['ink@K', circle(11, 14.25, 0.45), circle(13, 14.25, 0.45)],
    ['ink@K', stroke('M9.6 15.6 C10.8 17.1 13.2 17.1 14.4 15.6', 1.1)],
  ], icon)
  for (const e of E) if (e.mode !== 'ink') e.rim = 0.8
  return paintEntries(E, { hues: deeper(['mint', 'butter', 'blush'], 0.9), glint: true })
}
