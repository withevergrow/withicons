// forge/hand/pastel/stroller.mjs — the pastel pram: a deep lavender cradle basket, a blush hood (A) arched over its back half, a long lavender push handle rising from the front rim, and two equal sky wheels with ink hubs, each part its own soft field.
import * as Prim from '../../styles/_pastel-prim.mjs'
import { entriesOf } from '../../styles/_pastel-compose.mjs'
import { HUES, paintEntries } from '../../styles/_pastel-paint.mjs'

const hx = h => [1, 3, 5].map(i => parseInt(h.slice(i, i + 2), 16))
const mix = (a, b, t) => '#' + hx(a).map((c, i) => Math.round(c + (hx(b)[i] - c) * t).toString(16).padStart(2, '0')).join('').toUpperCase()
const deeper = (names, t = 0.85) => Object.fromEntries(names.map(n => [n, { ...HUES[n], rim: mix(HUES[n].base, HUES[n].deep, t) }]))
const finish = (E, names, glint = true) => { for (const e of E) if (e.mode !== 'ink' && e.mode !== 'shine' && e.mode !== 'shade') e.rim = 0.8; return paintEntries(E, { hues: deeper(names), glint }) }

export default function render(icon) {
  const { path, sector, circle, bar, seg2 } = Prim
  const basket = path('M2.5 10.25 H17.5 C17.5 14.1 14.1 16.75 10 16.75 C5.9 16.75 2.5 14.1 2.5 10.25 Z')
  const hood = sector(10, 9.25, 7, 180, 270)
  const handle = bar([[16.75, 10.25], [19, 4.75], [21.5, 4.75]], 2)
  const wheels = [circle(6, 19.5, 2.6), circle(14, 19.5, 2.6)]
  const E = entriesOf([
    ['lavender.flat@K', handle],
    ['lavender@K', basket],
    ['blush@A', hood],
    ['sky@K', wheels],
    ['ink@K', circle(6, 19.5, 0.85), circle(14, 19.5, 0.85)],
  ], icon)
  return finish(E, ['lavender', 'blush', 'sky'])
}
