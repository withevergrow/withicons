// forge/hand/pastel/bat.mjs — the pastel bat: a plump lavender body and head with pointed ears, butter eyes and two paper fangs, its wings spread wide with ink finger bones running to scalloped tips.
import * as Prim from '../../styles/_pastel-prim.mjs'
import * as Kit from '../../styles/_pastel-kit.mjs'
import { entriesOf } from '../../styles/_pastel-compose.mjs'
import { HUES, paintEntries } from '../../styles/_pastel-paint.mjs'

const hx = h => [1, 3, 5].map(i => parseInt(h.slice(i, i + 2), 16))
const mix = (a, b, t) => '#' + hx(a).map((c, i) => Math.round(c + (hx(b)[i] - c) * t).toString(16).padStart(2, '0')).join('').toUpperCase()
const deeper = (names, t = 0.85) => Object.fromEntries(names.map(n => [n, { ...HUES[n], rim: mix(HUES[n].base, HUES[n].deep, t) }]))
const finish = (E, names) => { for (const e of E) if (e.mode !== 'ink') e.rim = 0.8; return paintEntries(E, { hues: deeper(names), glint: true }) }

export default function render(icon) {
  const { path, ellipse, circle, poly, stroke, flipX, unite, join } = Prim
  const wing = path('M9.75 10 C7.75 6.75 4.5 4.75 0.75 5 C1.75 7.75 2 10.75 1.5 14.25 C3 13 4.75 13 5.5 14.5 C6.25 13.25 8 13.25 9 15 L10 15.5 Z')
  const bones = join(stroke('M9.25 10.5 L1.9 13.5', 0.75), stroke('M9.25 10.75 L5.4 14', 0.75), stroke('M9.25 10.25 L3.25 6.5', 0.75))
  const body = unite(ellipse(12, 14.5, 3, 4.5), circle(12, 9.5, 3.25),
    poly([[9, 8.75], [9.25, 4.25], [11.5, 7]], 0.5), poly([[15, 8.75], [14.75, 4.25], [12.5, 7]], 0.5))
  const E = entriesOf([
    ['lavender@A', wing, flipX(wing)],
    ['ink@A', bones, flipX(bones)],
    ['lavender@K', body],
    ['butter.flat@K', circle(10.6, 9.1, 1.05), circle(13.4, 9.1, 1.05)],
    ['ink@K', circle(10.6, 9.2, 0.45), circle(13.4, 9.2, 0.45), stroke('M10.5 11.1 C11.5 11.7 12.5 11.7 13.5 11.1', 0.7)],
    ['paper.flat@K', poly([[10.75, 11.1], [11.75, 11.55], [11.1, 13.1]], 0.2), poly([[13.25, 11.1], [12.25, 11.55], [12.9, 13.1]], 0.2)],
  ], icon)
  return finish(E, ['lavender', 'butter'])
}
