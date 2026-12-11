// forge/hand/pastel/person-walking.mjs — the pastel walker with chunky rounded limbs (w 3) in a clear open stride: a
// peach head and legs with a lavender torso and arms swinging fore and aft (like person-running); the generated stick
// figure went muddy at 24px.
import * as Prim from '../../styles/_pastel-prim.mjs'
import { entriesOf } from '../../styles/_pastel-compose.mjs'
import { HUES, paintEntries } from '../../styles/_pastel-paint.mjs'

const hx = h => [1, 3, 5].map(i => parseInt(h.slice(i, i + 2), 16))
const mix = (a, b, t) => '#' + hx(a).map((c, i) => Math.round(c + (hx(b)[i] - c) * t).toString(16).padStart(2, '0')).join('').toUpperCase()
const deeper = (names, t = 0.85) => Object.fromEntries(names.map(n => [n, { ...HUES[n], rim: mix(HUES[n].base, HUES[n].deep, t) }]))
const paint = (E, names) => { for (const e of E) if (e.mode !== 'ink' && e.mode !== 'shade' && e.hue !== 'paper') e.rim = 0.8; return paintEntries(E, { hues: deeper(names), glint: true }) }

export default function render(icon) {
  const { bar, circle } = Prim
  const E = entriesOf([
    ['peach@K', circle(14, 3.75, 2.5),
      bar([[11.5, 14], [14, 17.25], [15.25, 21]], 3), bar([[11.5, 14], [9.25, 17.5], [6.75, 20.75]], 3)],
    ['lavender@K', bar([[13, 8.75], [11.5, 14]], 3.25),
      bar([[12.75, 9.25], [9.25, 10.5], [7.25, 12.75]], 2.75), bar([[12.75, 9.25], [15.25, 12], [17.75, 12.25]], 2.75)],
  ], icon)
  return paint(E, ['peach', 'lavender'])
}
