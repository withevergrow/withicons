// forge/hand/pastel/rat.mjs — the pastel rat in side view: a lavender body with a rounded haunch tapering to a pointed snout with a blush nose, a big round blush-lined ear, a dark eye and whisker dot, little feet and a long blush tail curling behind.
import * as Prim from '../../styles/_pastel-prim.mjs'
import * as Kit from '../../styles/_pastel-kit.mjs'
import { entriesOf } from '../../styles/_pastel-compose.mjs'
import { HUES, paintEntries, swatch } from '../../styles/_pastel-paint.mjs'

const hx = h => [1, 3, 5].map(i => parseInt(h.slice(i, i + 2), 16))
const mix = (a, b, t) => '#' + hx(a).map((c, i) => Math.round(c + (hx(b)[i] - c) * t).toString(16).padStart(2, '0')).join('').toUpperCase()
const deeper = (names, t = 0.85) => Object.fromEntries(names.map(n => [n, { ...HUES[n], rim: mix(HUES[n].base, HUES[n].deep, t) }]))
const finish = (E, names, glint = true, extra = {}) => { for (const e of E) if (e.mode !== 'ink' && e.mode !== 'shine' && e.mode !== 'shade') e.rim = 0.8; return paintEntries(E, { hues: { ...deeper(names), ...extra }, glint }) }


export default function render(icon) {
  const { circle, stroke, path, pill, join } = Prim
  const body = path('M3.5 17.75 C3.25 12.75 6.5 10 10.75 10 C14 10 16 11.75 18 13.5 L20.75 15.4 C21.4 15.85 21.15 16.75 20.4 16.8 C17.5 17 15.5 18.5 11.5 18.75 L5 18.75 C4.15 18.75 3.55 18.4 3.5 17.75 Z')
  const E = entriesOf([
    ['blush.flat@K', stroke('M4.25 17.5 C1.75 17.75 1.25 20.75 3.75 21.25 C6.5 21.75 10 20.25 13.5 21.25', 1.3)],
    ['lavender.flat@K', pill(6.25, 17.5, 9, 20.25), pill(13.25, 17, 16, 20)],
    ['lavender@K', body],
    ['lavender.flat@K', circle(13, 9.25, 2.75)],
    ['blush.flat@K', circle(13, 9.4, 1.45)],
    ['ink@K', stroke('M6.75 17.25 C6.25 14.75 7.5 12.75 9.75 12.5', 0.85)],
    ['ink@K', circle(16.5, 13.25, 0.95), circle(18.25, 15.5, 0.45)],
    ['blush.flat@K', circle(20.6, 15.95, 0.9)],
  ], icon)
  return finish(E, ['lavender', 'blush'])
}
