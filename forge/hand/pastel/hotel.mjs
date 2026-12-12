// forge/hand/pastel/hotel.mjs — the pastel hotel: a tall lavender tower with a sky window grid and a butter door, under
// a wide blush roof sign carrying a little bed (headboard, pillow, mattress); the old drawing was a headboard-like slab.
import * as Prim from '../../styles/_pastel-prim.mjs'
import { entriesOf } from '../../styles/_pastel-compose.mjs'
import { HUES, swatch, paintEntries } from '../../styles/_pastel-paint.mjs'

const hx = h => [1, 3, 5].map(i => parseInt(h.slice(i, i + 2), 16))
const mix = (a, b, t) => '#' + hx(a).map((c, i) => Math.round(c + (hx(b)[i] - c) * t).toString(16).padStart(2, '0')).join('').toUpperCase()
const deeper = (names, t = 0.85) => Object.fromEntries(names.map(n => [n, { ...HUES[n], rim: mix(HUES[n].base, HUES[n].deep, t) }]))
const hue = (base, deep, ink) => ({ base, deep, ink, rim: mix(base, deep, 0.9), light: mix(base, '#FFFFFF', 0.62) })

export default function render(icon) {
  const { rr, stroke, circle } = Prim
  const win = []
  for (const y of [10.25, 13.25]) for (const x of [7.75, 11, 14.25]) win.push(rr(x, y, x + 2, y + 1.9, 0.6))
  const E = entriesOf([
    ['lavender@K', rr(5.5, 7, 18.5, 21.75, [1.5, 1.5, 1, 1])],
    ['sky.well@K', win],
    ['butter@A', rr(10, 16.75, 14, 21.75, [1.75, 1.75, 0, 0])],
    ['blush@K', rr(3.5, 1.5, 20.5, 7.75, 1.75)],
    ['ink@K', stroke('M7.25 3.4 V6.1 M7.25 5.15 H16.75 V6.1', 1)],
    ['ink@K', rr(10.25, 3.6, 16.75, 4.75, 0.6), circle(8.85, 4.2, 0.8)],
  ], icon)
  for (const e of E) if (e.mode !== 'ink') e.rim = 0.8
  return paintEntries(E, { hues: deeper(['lavender', 'blush', 'butter', 'sky'], 0.9), roles: { lavender: 'c1' }, glint: true })
}
