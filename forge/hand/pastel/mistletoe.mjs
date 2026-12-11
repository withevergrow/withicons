// forge/hand/pastel/mistletoe.mjs — the pastel mistletoe: a blush ribbon bow (A) at the top, a short mint stem, two pairs of long mint leaves hanging down and out, and a bunch of white berries (S) at their heart.
import * as Prim from '../../styles/_pastel-prim.mjs'
import { entriesOf } from '../../styles/_pastel-compose.mjs'
import { HUES, paintEntries } from '../../styles/_pastel-paint.mjs'

const hx = h => [1, 3, 5].map(i => parseInt(h.slice(i, i + 2), 16))
const mix = (a, b, t) => '#' + hx(a).map((c, i) => Math.round(c + (hx(b)[i] - c) * t).toString(16).padStart(2, '0')).join('').toUpperCase()
const deeper = (names, t = 0.85) => Object.fromEntries(names.map(n => [n, { ...HUES[n], rim: mix(HUES[n].base, HUES[n].deep, t) }]))
const finish = (E, names, glint = true) => { for (const e of E) if (e.mode !== 'ink' && e.mode !== 'shine' && e.mode !== 'shade') e.rim = 0.8; return paintEntries(E, { hues: deeper(names), glint }) }

export default function render(icon) {
  const { lens, circle, seg2 } = Prim
  const bow = [lens(12, 3.75, 7.75, 1.5, 1.7), lens(12, 3.75, 16.25, 1.5, 1.7), seg2(11.5, 4.25, 9.75, 7.25, 1.3), seg2(12.5, 4.25, 14.25, 7.25, 1.3)]
  const E = entriesOf([
    ['mint.flat@K', seg2(12, 5, 12, 10, 1.5)],
    ['mint@K', lens(12, 9.5, 3, 12.5, 2.3), lens(12, 9.5, 21, 12.5, 2.3), lens(12, 11, 6.25, 20.5, 2.3), lens(12, 11, 17.75, 20.5, 2.3)],
    ['ink@K', seg2(10, 10.25, 5, 12, 0.8), seg2(14, 10.25, 19, 12, 0.8), seg2(10.5, 13.5, 7.25, 18.75, 0.8), seg2(13.5, 13.5, 16.75, 18.75, 0.8)],
    ['cut', circle(10.4, 11.25, 2.25), circle(13.6, 11.25, 2.25), circle(12, 13.9, 2.25)],
    ['paper@S', circle(10.4, 11.25, 1.6), circle(13.6, 11.25, 1.6), circle(12, 13.9, 1.6)],
    ['blush@A', bow],
    ['blush.flat@A', circle(12, 3.75, 1.3)],
  ], icon)
  return finish(E, ['mint', 'blush'])
}
