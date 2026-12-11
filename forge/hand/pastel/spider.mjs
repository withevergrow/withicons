// forge/hand/pastel/spider.mjs — the pastel spider: a big lavender abdomen and round head hanging on an ink thread (S), two paper eyes, and four short thick ink legs a side (A), bent once at the knee, splayed evenly so they never tangle.
import * as Prim from '../../styles/_pastel-prim.mjs'
import { entriesOf } from '../../styles/_pastel-compose.mjs'
import { HUES, paintEntries } from '../../styles/_pastel-paint.mjs'

const hx = h => [1, 3, 5].map(i => parseInt(h.slice(i, i + 2), 16))
const mix = (a, b, t) => '#' + hx(a).map((c, i) => Math.round(c + (hx(b)[i] - c) * t).toString(16).padStart(2, '0')).join('').toUpperCase()
const deeper = (names, t = 0.85) => Object.fromEntries(names.map(n => [n, { ...HUES[n], rim: mix(HUES[n].base, HUES[n].deep, t) }]))
const finish = (E, names, glint = true) => { for (const e of E) if (e.mode !== 'ink' && e.mode !== 'shine' && e.mode !== 'shade') e.rim = 0.8; return paintEntries(E, { hues: deeper(names), glint }) }

export default function render(icon) {
  const { ellipse, circle, bar, seg2, flipX, join, unite } = Prim
  const legs = join(
    bar([[9.5, 11], [6.25, 7.5], [4, 9]], 1.75),
    bar([[9, 13.25], [4.5, 11.75], [2.5, 14]], 1.75),
    bar([[9, 15.5], [4.5, 16.5], [3, 19.25]], 1.75),
    bar([[9.75, 17.5], [7, 20.25], [6.5, 22.25]], 1.75),
  )
  const E = entriesOf([
    ['ink@S', seg2(12, 1, 12, 7, 1)],
    ['ink@A', legs, flipX(legs)],
    ['lavender@K', unite(ellipse(12, 15.75, 4.5, 5), circle(12, 9.5, 3))],
    ['cut', ellipse(12, 12.4, 3.5, 0.55)],
    ['paper.flat@K', circle(10.75, 9.25, 1.05), circle(13.25, 9.25, 1.05)],
    ['ink@K', circle(10.85, 9.4, 0.5), circle(13.15, 9.4, 0.5)],
  ], icon)
  return finish(E, ['lavender'])
}
