// forge/hand/pastel/ant.mjs — the pastel ant in side view: three distinct peach segments (a big abdomen, a small thorax and a round head) with six ink legs from the thorax, a dark eye and two bent antennae (A) twitching at the front.
import * as Prim from '../../styles/_pastel-prim.mjs'
import * as Kit from '../../styles/_pastel-kit.mjs'
import { entriesOf } from '../../styles/_pastel-compose.mjs'
import { HUES, paintEntries, swatch } from '../../styles/_pastel-paint.mjs'

const hx = h => [1, 3, 5].map(i => parseInt(h.slice(i, i + 2), 16))
const mix = (a, b, t) => '#' + hx(a).map((c, i) => Math.round(c + (hx(b)[i] - c) * t).toString(16).padStart(2, '0')).join('').toUpperCase()
const deeper = (names, t = 0.85) => Object.fromEntries(names.map(n => [n, { ...HUES[n], rim: mix(HUES[n].base, HUES[n].deep, t) }]))
const finish = (E, names, glint = true, extra = {}) => { for (const e of E) if (e.mode !== 'ink' && e.mode !== 'shine' && e.mode !== 'shade') e.rim = 0.8; return paintEntries(E, { hues: { ...deeper(names), ...extra }, glint }) }


export default function render(icon) {
  const { ellipse, circle, bar } = Prim
  const W = 1
  const legs = [
    bar([[11.25, 13], [8.5, 14.75], [3.5, 18.25]], W),
    bar([[11.5, 13.5], [9.5, 16.5], [6.75, 20.25]], W),
    bar([[12.25, 13.5], [11.25, 17], [10.25, 20.75]], W),
    bar([[12.75, 13.5], [14, 17], [14, 20.75]], W),
    bar([[13.25, 13.25], [16.25, 16], [17.75, 20.25]], W),
    bar([[13.5, 12.75], [17.75, 14.5], [21, 17.5]], W),
  ]
  const E = entriesOf([
    ['ink@K', legs],
    ['peach@K', ellipse(6.25, 11.5, 4.5, 3.6)],
    ['cut', ellipse(12.4, 11.75, 2.85, 2.35)],
    ['peach@K', ellipse(12.4, 11.75, 2.2, 1.7)],
    ['cut', circle(17.25, 10.75, 3.4)],
    ['peach@K', circle(17.25, 10.75, 2.75)],
    ['ink@A', bar([[17.75, 8.5], [18.75, 5], [21.75, 3.75]], 1.1), bar([[16.5, 8.5], [16, 4.75], [13.75, 3]], 1.1)],
    ['ink@K', circle(18.25, 10.25, 0.75)],
  ], icon)
  return finish(E, ['peach'])
}
