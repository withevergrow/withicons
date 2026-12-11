// forge/hand/pastel/cable.mjs — a looping lavender cord with a peach USB-style plug at the top left (paper metal tip
// with two ink contacts) and a peach round-nosed connector at the bottom right (paper tip, ink pin slot); the plugs are
// A so they pulse as they connect. The generated drawing was a tube with two stubs that read as a worm.
import * as P from '../../styles/_pastel-prim.mjs'
import { entriesOf } from '../../styles/_pastel-compose.mjs'
import { HUES, paintEntries } from '../../styles/_pastel-paint.mjs'

const hx = h => [1, 3, 5].map(i => parseInt(h.slice(i, i + 2), 16))
const mix = (a, b, t) => '#' + hx(a).map((c, i) => Math.round(c + (hx(b)[i] - c) * t).toString(16).padStart(2, '0')).join('').toUpperCase()
const deeper = (n, t = 0.85) => ({ ...HUES[n], rim: mix(HUES[n].base, HUES[n].deep, t) })

export default function render(icon) {
  const cord = P.stroke('M6 11 V15.5 C6 19.75 12 19.75 12 15.5 V8.5 C12 4.25 18 4.25 18 8.5 V13', 2.5)
  const E = entriesOf([
    ['lavender@K', cord],
    // USB-style plug: metal tip over a grip
    ['paper@A', P.rr(3.75, 1.75, 8.25, 5.75, 0.75)],
    ['peach@A', P.rr(3, 5, 9, 11.5, 1.75)],
    ['ink@A', P.rr(4.75, 2.75, 5.75, 3.75, 0.25), P.rr(6.25, 2.75, 7.25, 3.75, 0.25)],
    // the other end: a round-nosed connector
    ['paper@A', P.rr(16.25, 18.5, 19.75, 22, [0.75, 0.75, 1.5, 1.5])],
    ['peach@A', P.rr(15, 12.25, 21, 19, 1.75)],
    ['ink@A', P.seg2(18, 20, 18, 20.75, 1.1)],
    ['ink@A', P.seg2(16.75, 15, 19.25, 15, 1.1)],
  ], icon)
  for (const e of E) if (e.mode !== 'ink') e.rim = 0.8
  return paintEntries(E, { hues: { lavender: deeper('lavender'), peach: deeper('peach') }, glint: true })
}
