// forge/hand/pastel/face-mask.mjs — the pastel face mask: a soft sky rounded-rectangle mask with three pleat lines and two thin lavender ear loops standing clear of the body at each side.
import * as Prim from '../../styles/_pastel-prim.mjs'
import * as Kit from '../../styles/_pastel-kit.mjs'
import { entriesOf } from '../../styles/_pastel-compose.mjs'
import { HUES, paintEntries } from '../../styles/_pastel-paint.mjs'

const hx = h => [1, 3, 5].map(i => parseInt(h.slice(i, i + 2), 16))
const mix = (a, b, t) => '#' + hx(a).map((c, i) => Math.round(c + (hx(b)[i] - c) * t).toString(16).padStart(2, '0')).join('').toUpperCase()
const deeper = (names, t = 0.85) => Object.fromEntries(names.map(n => [n, { ...HUES[n], rim: mix(HUES[n].base, HUES[n].deep, t) }]))
const finish = (E, names) => { for (const e of E) if (e.mode !== 'ink') e.rim = 0.8; return paintEntries(E, { hues: deeper(names), glint: true }) }

export default function render(icon) {
  const { path, stroke } = Prim
  const body = path('M5.25 9 C5.25 7.6 6.3 6.9 7.75 7.2 C10.5 7.8 13.5 7.8 16.25 7.2 C17.7 6.9 18.75 7.6 18.75 9 V15 C18.75 16.4 17.8 17.2 16.25 17.6 C13.5 18.6 10.5 18.6 7.75 17.6 C6.2 17.2 5.25 16.4 5.25 15 Z')
  const E = entriesOf([
    ['lavender.flat@A', stroke('M5.5 9.25 C1.5 8.25 1.25 16 5.5 14.75', 1.5), stroke('M18.5 9.25 C22.5 8.25 22.75 16 18.5 14.75', 1.5)],
    ['sky@K', body],
    ['ink@K', Kit.lines(7.75, 16.25, [10.25, 12.75], 1.35), stroke('M8 15.25 C10.5 15.9 13.5 15.9 16 15.25', 1.35)],
  ], icon)
  return finish(E, ['sky', 'lavender'])
}
