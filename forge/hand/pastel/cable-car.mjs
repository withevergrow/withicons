// forge/hand/pastel/cable-car.mjs — the pastel cable car: a thin straight lavender cable with a grip, a slim hanger and
// a peach cabin with two sky windows and a lavender roof hanging below it; the generated thick cable crossed the hanger.
import * as Prim from '../../styles/_pastel-prim.mjs'
import { entriesOf } from '../../styles/_pastel-compose.mjs'
import { HUES, paintEntries } from '../../styles/_pastel-paint.mjs'

const hx = h => [1, 3, 5].map(i => parseInt(h.slice(i, i + 2), 16))
const mix = (a, b, t) => '#' + hx(a).map((c, i) => Math.round(c + (hx(b)[i] - c) * t).toString(16).padStart(2, '0')).join('').toUpperCase()
const deeper = (names, t = 0.85) => Object.fromEntries(names.map(n => [n, { ...HUES[n], rim: mix(HUES[n].base, HUES[n].deep, t) }]))
const paint = (E, names) => { for (const e of E) if (e.mode !== 'ink' && e.mode !== 'shade' && e.hue !== 'paper') e.rim = 0.8; return paintEntries(E, { hues: deeper(names), glint: true }) }

export default function render(icon) {
  const { rr, seg2, circle } = Prim
  const E = entriesOf([
    ['lavender.flat', seg2(1.75, 5, 22.25, 2.5, 1.1), seg2(12, 4, 12, 8, 1.5)],
    ['lavender.flat', circle(12, 3.75, 1.4)],
    ['peach@K', rr(4.75, 8.5, 19.25, 21, 2.75)],
    ['lavender.flat@K', rr(6.25, 7.25, 17.75, 9.25, 1)],
    ['sky.well@K', rr(6.75, 11, 11.25, 15.5, 1.25), rr(12.75, 11, 17.25, 15.5, 1.25)],
  ], icon)
  return paint(E, ['peach', 'sky', 'lavender'])
}
