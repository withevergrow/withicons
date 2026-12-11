// forge/hand/pastel/squirrel.mjs — the pastel squirrel: a big bushy peach tail curling up behind in its own moat, an upright butter body with a round head, pointed ear and dark eye, and a paw holding a lavender-capped acorn.
import * as Prim from '../../styles/_pastel-prim.mjs'
import * as Kit from '../../styles/_pastel-kit.mjs'
import { entriesOf } from '../../styles/_pastel-compose.mjs'
import { HUES, paintEntries, swatch } from '../../styles/_pastel-paint.mjs'

const hx = h => [1, 3, 5].map(i => parseInt(h.slice(i, i + 2), 16))
const mix = (a, b, t) => '#' + hx(a).map((c, i) => Math.round(c + (hx(b)[i] - c) * t).toString(16).padStart(2, '0')).join('').toUpperCase()
const deeper = (names, t = 0.85) => Object.fromEntries(names.map(n => [n, { ...HUES[n], rim: mix(HUES[n].base, HUES[n].deep, t) }]))
const finish = (E, names, glint = true, extra = {}) => { for (const e of E) if (e.mode !== 'ink' && e.mode !== 'shine' && e.mode !== 'shade') e.rim = 0.8; return paintEntries(E, { hues: { ...deeper(names), ...extra }, glint }) }


export default function render(icon) {
  const { circle, ellipse, poly, stroke, unite, pill, path, rr, seg2 } = Prim
  const tail = path('M11.5 20.75 C6 21 2 17.5 2.25 12.5 C2.5 8.5 3.25 6.75 3.25 5 C3.25 2.75 5.5 1.5 7.75 2 C10 2.5 11.25 4.75 10.25 7 C9.75 6 8.75 5.5 8 6 C7.25 6.5 7.75 8.5 8.5 10.5 C9.5 13 10 16 11.5 17.5 Z')
  const body = unite(ellipse(14, 15.75, 4, 5), circle(15.25, 8.5, 3.6), poly([[13.25, 6.5], [13.75, 1.75], [16.75, 5.25]], 0.8))
  const E = entriesOf([
    ['peach@K', tail],
    ['cut', ellipse(14, 15.75, 5.2, 6.2), circle(15.25, 8.5, 4.8)],
    ['peach@K', body],
    ['peach.flat@K', pill(11.5, 19, 17.25, 21.25)],
    ['ink@K', circle(16.4, 7.9, 0.9)],
    ['ink@K', stroke('M5 16.5 C4.25 13.5 5.25 10.5 5.75 8.25', 0.85)],
    ['blush.flat@K', circle(18.6, 9.4, 0.65)],
    ['cut', ellipse(19.25, 15.5, 3.1, 3.6)],
    ['butter.flat@K', ellipse(19.25, 15.75, 2.1, 2.6)],
    ['lavender.flat@K', rr(16.75, 12, 21.75, 14.5, [2.4, 2.4, 0.8, 0.8]), seg2(19.25, 12.25, 19.75, 10.75, 1)],
    ['peach.flat@K', pill(15, 15, 18, 16.75)],
  ], icon)
  return finish(E, ['peach', 'butter', 'lavender', 'blush'])
}
