// forge/hand/pastel/person-dancing.mjs — the pastel dancer in a disco pose: one arm flung up, the other bent out, the
// hip kicked over and one knee lifted; a peach head and legs with a lavender torso and arms, the same chunky limbs (w 3)
// and head as person-walking; the generated stick figure read as someone falling.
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
    ['peach@K', circle(10.25, 4, 2.5),
      bar([[12.5, 14], [10.25, 17.5], [10, 21]], 3), bar([[12.5, 14], [16.25, 15.25], [17.5, 19.25]], 3)],
    ['lavender@K', bar([[11.25, 8.75], [12.5, 14]], 3.25),
      bar([[11.75, 9.25], [15, 8.25], [16.75, 4]], 2.75), bar([[11.25, 9.25], [8, 11], [6.5, 14]], 2.75)],
  ], icon)
  return paint(E, ['peach', 'lavender'])
}
