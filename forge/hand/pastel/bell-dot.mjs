// forge/hand/pastel/bell-dot.mjs — the pastel bell with a notification dot: the family bell build shifted left and a blush badge dot (S) tucked close at the top right, its moat biting the dome so it reads as one badge.
import * as Prim from '../../styles/_pastel-prim.mjs'
import * as Kit from '../../styles/_pastel-kit.mjs'
import { entriesOf } from '../../styles/_pastel-compose.mjs'
import { HUES, paintEntries } from '../../styles/_pastel-paint.mjs'

const hx = h => [1, 3, 5].map(i => parseInt(h.slice(i, i + 2), 16))
const mix = (a, b, t) => '#' + hx(a).map((c, i) => Math.round(c + (hx(b)[i] - c) * t).toString(16).padStart(2, '0')).join('').toUpperCase()
const deeper = (names, t = 0.85) => Object.fromEntries(names.map(n => [n, { ...HUES[n], rim: mix(HUES[n].base, HUES[n].deep, t) }]))
const finish = (E, names) => { for (const e of E) if (e.mode !== 'ink') e.rim = 0.8; return paintEntries(E, { hues: deeper(names), glint: true }) }

export default function render(icon) {
  const { path, rr, circle, cut } = Prim
  const E = entriesOf([
    ['butter@K', path('M4.25 17.5 C5.25 16.5 5.25 15.5 5.25 14 V12.25 A5.75 5.75 0 0 1 16.75 12.25 V14 C16.75 15.5 16.75 16.5 17.75 17.5 Z')],
    ['peach@K', circle(11, 5, 1.6), rr(3, 16.5, 19, 19.5, 1.5)],
    ['peach@A', cut(circle(11, 20.4, 2.25), rr(2, 15.5, 20, 20.25, 2))],
    ['cut', circle(17.75, 6.25, 4.6)],
    ['blush@S', circle(17.75, 6.25, 3.4)],
  ], icon)
  return finish(E, ['butter', 'peach', 'blush'])
}
