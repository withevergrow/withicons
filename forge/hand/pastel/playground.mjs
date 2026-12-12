// forge/hand/pastel/playground.mjs — the pastel playground slide: a peach platform deck carried on a lavender ladder (two rails with handrail posts and two rungs, all one weight) on the left, and a wide sky slide curving down from its right edge to a flat run-out.
import * as Prim from '../../styles/_pastel-prim.mjs'
import { entriesOf } from '../../styles/_pastel-compose.mjs'
import { HUES, paintEntries } from '../../styles/_pastel-paint.mjs'

const hx = h => [1, 3, 5].map(i => parseInt(h.slice(i, i + 2), 16))
const mix = (a, b, t) => '#' + hx(a).map((c, i) => Math.round(c + (hx(b)[i] - c) * t).toString(16).padStart(2, '0')).join('').toUpperCase()
const deeper = (names, t = 0.85) => Object.fromEntries(names.map(n => [n, { ...HUES[n], rim: mix(HUES[n].base, HUES[n].deep, t) }]))
const finish = (E, names, glint = true) => { for (const e of E) if (e.mode !== 'ink' && e.mode !== 'shine' && e.mode !== 'shade') e.rim = 0.8; return paintEntries(E, { hues: deeper(names), glint }) }

export default function render(icon) {
  const { seg2, rr, stroke } = Prim
  const W = 2.25
  const ladder = [
    seg2(3.75, 21, 3.75, 5, W), seg2(9.25, 21, 9.25, 5, W),
    seg2(3.75, 13.5, 9.25, 13.5, W), seg2(3.75, 17.75, 9.25, 17.75, W),
  ]
  const E = entriesOf([
    ['sky@K', stroke('M12 9.5 C15.5 9.5 16 13 17 16 C17.9 18.75 19 20 21.5 20', 3.25)],
    ['lavender@K', ladder],
    ['peach@K', rr(2.25, 8.25, 13.25, 10.75, 1.25)],
  ], icon)
  return finish(E, ['sky', 'lavender', 'peach'])
}
