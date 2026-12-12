// forge/hand/pastel/trumpet.mjs — the pastel trumpet: a butter brass lead pipe with its tuning loop below, a flared
// bell at the right, a mouthpiece at the left and three upright valves with lavender finger buttons (A); the
// generated one was a horizontal blob with tooth-like valves.
import * as Prim from '../../styles/_pastel-prim.mjs'
import { entriesOf } from '../../styles/_pastel-compose.mjs'
import { HUES, paintEntries } from '../../styles/_pastel-paint.mjs'

const hx = h => [1, 3, 5].map(i => parseInt(h.slice(i, i + 2), 16))
const mix = (a, b, t) => '#' + hx(a).map((c, i) => Math.round(c + (hx(b)[i] - c) * t).toString(16).padStart(2, '0')).join('').toUpperCase()
const deeper = (names, t = 0.85) => Object.fromEntries(names.map(n => [n, { ...HUES[n], rim: mix(HUES[n].base, HUES[n].deep, t) }]))
const paint = (E, names) => { for (const e of E) if (e.mode !== 'ink' && e.mode !== 'shade' && e.hue !== 'paper') e.rim = 0.8; return paintEntries(E, { hues: deeper(names), glint: true }) }

export default function render(icon) {
  const { path, seg2, stroke, circle, rr, join } = Prim
  const E = entriesOf([
    ['butter@K', stroke('M8 10.75 V13.5 A1.75 1.75 0 0 0 9.75 15.25 H15', 2.25)],
    ['butter@K', path('M14 9.5 C17 9.5 19.5 7.5 21.75 4.75 V18.25 C19.5 15.5 17 13.5 14 13.5 Z'), seg2(3.5, 11, 15, 11, 2.5)],
    ['butter.flat@K', rr(1.75, 8.75, 3.5, 13.25, 0.9)],
    ['butter.flat@A', seg2(7.5, 6.5, 7.5, 10, 2.25), seg2(10.5, 6.5, 10.5, 10, 2.25), seg2(13.5, 6.5, 13.5, 10, 2.25)],
    ['lavender.flat@A', rr(6.25, 3.5, 8.75, 5.75, 1), rr(9.25, 3.5, 11.75, 5.75, 1), rr(12.25, 3.5, 14.75, 5.75, 1)],
  ], icon)
  return paint(E, ['butter', 'lavender'])
}
