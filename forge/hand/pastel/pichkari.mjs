// forge/hand/pastel/pichkari.mjs — the pastel pichkari: a Holi water gun aimed up-right, a sky barrel with blush colour inside, a lavender plunger with a T handle, a peach nozzle and a fan of coloured water drops (S).
import * as Prim from '../../styles/_pastel-prim.mjs'
import * as Kit from '../../styles/_pastel-kit.mjs'
import { entriesOf } from '../../styles/_pastel-compose.mjs'
import { HUES, paintEntries } from '../../styles/_pastel-paint.mjs'

const hx = h => [1, 3, 5].map(i => parseInt(h.slice(i, i + 2), 16))
const mix = (a, b, t) => '#' + hx(a).map((c, i) => Math.round(c + (hx(b)[i] - c) * t).toString(16).padStart(2, '0')).join('').toUpperCase()
const deeper = (names, t = 0.85) => Object.fromEntries(names.map(n => [n, { ...HUES[n], rim: mix(HUES[n].base, HUES[n].deep, t) }]))
const finish = (E, names) => { for (const e of E) if (e.mode !== 'ink') e.rim = 0.8; return paintEntries(E, { hues: deeper(names), glint: true }) }

export default function render(icon) {
  const { rr, circle, poly, seg2, rot, join } = Prim
  const R = s => rot(s, -40, 11.5, 13)
  const E = entriesOf([
    ['lavender.flat@K', R(seg2(2, 13, 7, 13, 1.7)), R(rr(0.25, 9.25, 2.4, 16.75, 1.05))],
    ['peach@K', R(poly([[16.5, 10.75], [22.25, 12.25], [22.25, 13.75], [16.5, 15.25]], 0.6))],
    ['sky@K', R(rr(5.75, 8.75, 17.5, 17.25, 2.25))],
    ['blush.flat@K', R(rr(10.25, 10.6, 15.75, 15.4, 1.1))],
    ['ink@K', R(join(seg2(8, 10.6, 8, 15.4, 1.2)))],
    ['blush@S', circle(20.25, 3.5, 1.6)],
    ['butter@S', circle(21.75, 7.25, 1.35)],
    ['mint@S', circle(16.75, 2, 1.3)],
  ], icon)
  return finish(E, ['sky', 'peach', 'blush', 'lavender', 'butter'])
}
