// forge/hand/pastel/sky-lantern.mjs — the pastel sky lantern: a rounded peach paper balloon that narrows to a lavender
// base ring, a warm butter glow with a blush flame inside (A), three blush streamers below, and two butter sparkles in the night sky; the generated one was a
// cross-barred rectangle that read as a window grille.
import * as Prim from '../../styles/_pastel-prim.mjs'
import { entriesOf } from '../../styles/_pastel-compose.mjs'
import { HUES, paintEntries } from '../../styles/_pastel-paint.mjs'

const hx = h => [1, 3, 5].map(i => parseInt(h.slice(i, i + 2), 16))
const mix = (a, b, t) => '#' + hx(a).map((c, i) => Math.round(c + (hx(b)[i] - c) * t).toString(16).padStart(2, '0')).join('').toUpperCase()
const deeper = (names, t = 0.85) => Object.fromEntries(names.map(n => [n, { ...HUES[n], rim: mix(HUES[n].base, HUES[n].deep, t) }]))

export default function render(icon) {
  const { path, ellipse, drop, rr, stroke, poly, star } = Prim
  const body = path('M5 5.75 C5 1.75 19 1.75 19 5.75 L16.75 16.5 L7.25 16.5 Z')
  const E = entriesOf([
    ['blush.flat@K', stroke('M9.25 18 C8.5 19.5 9.75 20.5 9 22', 1.1), stroke('M12 18 V22.5', 1.1), stroke('M14.75 18 C15.5 19.5 14.25 20.5 15 22', 1.1)],
    ['peach@K', body],
    ['butter.flat@deco', poly(star(2.75, 11.5, 2.3, 0.75, 4), 0.9), poly(star(21.25, 8.5, 2, 0.7, 4), 0.9)],
    ['butter.flat@A', ellipse(12, 12.5, 3.25, 3.1)],
    ['blush.flat@A', drop(12, 13.6, 1.6, 12, 10, 0.5)],
    ['lavender.flat@K', rr(7, 16, 17, 18.25, 1.1)],
  ], icon)
  for (const e of E) if (e.mode !== 'ink') e.rim = 0.8
  return paintEntries(E, { hues: deeper(['peach', 'butter', 'blush', 'lavender']), roles: { peach: 'c1' }, glint: true })
}
