// forge/hand/pastel/pen-tool.mjs — the pastel vector pen: a big lavender nib pointing down-left with a see-through breather hole and an ink slit to its tip, a peach collar at its back, and the curve it is drawing running from the tip to a square peach anchor node.
import * as Prim from '../../styles/_pastel-prim.mjs'
import { entriesOf } from '../../styles/_pastel-compose.mjs'
import { HUES, paintEntries } from '../../styles/_pastel-paint.mjs'

const hx = h => [1, 3, 5].map(i => parseInt(h.slice(i, i + 2), 16))
const mix = (a, b, t) => '#' + hx(a).map((c, i) => Math.round(c + (hx(b)[i] - c) * t).toString(16).padStart(2, '0')).join('').toUpperCase()
const deeper = (names, t = 0.85) => Object.fromEntries(names.map(n => [n, { ...HUES[n], rim: mix(HUES[n].base, HUES[n].deep, t) }]))
const finish = (E, names, glint = true) => { for (const e of E) if (e.mode !== 'ink' && e.mode !== 'shine' && e.mode !== 'shade') e.rim = 0.8; return paintEntries(E, { hues: deeper(names), glint }) }

export default function render(icon) {
  const { rot, move, rr, path, circle, seg2, stroke } = Prim
  // upright nib, tip at (12, 20); turned 45 about (12, 12) and shifted so the tip lands at (6.5, 16.5)
  const T = s => move(rot(s, 45, 12, 12), 6.5 - (12 - 8 * Math.SQRT1_2), 16.5 - (12 + 8 * Math.SQRT1_2))
  const nib = path('M9 7 H15 L17.5 10.75 C17.5 13.75 15.25 16.5 12 20 C8.75 16.5 6.5 13.75 6.5 10.75 Z')
  const collar = rr(7.75, 3.25, 16.25, 7.75, 1.4)
  const E = entriesOf([
    ['ink@K', stroke('M6.5 16.5 C7.5 20.25 12 21.25 16.25 20.25', 1.4)],
    ['peach@K', T(collar)],
    ['lavender@K', T(nib)],
    ['ink@K', T(seg2(12, 13.25, 12, 19.25, 1.1))],
    ['cut', T(circle(12, 11.75, 1.6))],
    ['peach.flat@K', rr(16, 18, 20.5, 22.5, 1)],
  ], icon)
  return finish(E, ['lavender', 'peach'])
}
