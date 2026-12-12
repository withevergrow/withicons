// forge/hand/pastel/crystal-ball.mjs — the pastel crystal ball: a lavender orb with a soft mist swirl, a butter star (S) glowing inside and a glass highlight, held by a curved peach cradle on a flared foot.
import * as Prim from '../../styles/_pastel-prim.mjs'
import { entriesOf } from '../../styles/_pastel-compose.mjs'
import { HUES, paintEntries } from '../../styles/_pastel-paint.mjs'

const hx = h => [1, 3, 5].map(i => parseInt(h.slice(i, i + 2), 16))
const mix = (a, b, t) => '#' + hx(a).map((c, i) => Math.round(c + (hx(b)[i] - c) * t).toString(16).padStart(2, '0')).join('').toUpperCase()
const deeper = (names, t = 0.85) => Object.fromEntries(names.map(n => [n, { ...HUES[n], rim: mix(HUES[n].base, HUES[n].deep, t) }]))
const finish = (E, names, glint = true) => { for (const e of E) if (e.mode !== 'ink' && e.mode !== 'shine' && e.mode !== 'shade') e.rim = 0.8; return paintEntries(E, { hues: deeper(names), glint }) }

export default function render(icon) {
  const { circle, poly, stroke, arc, unite, star } = Prim
  const stand = unite(arc(12, 9.25, 9.4, 32, 148, 2), poly([[8.25, 16.25], [15.75, 16.25], [18.5, 22], [5.5, 22]], 1.1))
  const E = entriesOf([
    ['peach@K', stand],
    ['cut', circle(12, 9.25, 8.35)],
    ['lavender@K', circle(12, 9.25, 7.25)],
    ['paper.flat@K', stroke('M6.75 11.5 C8.5 14.5 14.25 14.5 16 10.5 C14.5 12.5 10.25 12.75 8.75 10.5', 1.4)],
    ['butter@S', poly(star(12.25, 7.75, 3.6, 1.3, 4, -90), 0.9)],
    ['shine', arc(12, 9.5, 5.1, 195, 245, 1.3)],
  ], icon)
  return finish(E, ['lavender', 'peach', 'butter'], false)
}
