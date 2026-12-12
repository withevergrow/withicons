// forge/hand/pastel/cricket.mjs — the pastel cricket bat and ball: a butter willow blade with a lavender taped handle
// running diagonally up to the top right, and a red-pink ball with a paper seam bouncing beside it (A); the generated
// bat carried a clock-like ring and read as a thermometer.
import * as Prim from '../../styles/_pastel-prim.mjs'
import { entriesOf } from '../../styles/_pastel-compose.mjs'
import { HUES, swatch, paintEntries } from '../../styles/_pastel-paint.mjs'

const hx = h => [1, 3, 5].map(i => parseInt(h.slice(i, i + 2), 16))
const mix = (a, b, t) => '#' + hx(a).map((c, i) => Math.round(c + (hx(b)[i] - c) * t).toString(16).padStart(2, '0')).join('').toUpperCase()
const deeper = (names, t = 0.85) => Object.fromEntries(names.map(n => [n, { ...HUES[n], rim: mix(HUES[n].base, HUES[n].deep, t) }]))
const hue = (base, deep, ink) => ({ base, deep, ink, rim: mix(base, deep, 0.9), light: mix(base, '#FFFFFF', 0.62) })

const red = hue('#FF9FAE', '#E56F84', '#A8394F')

export default function render(icon) {
  const { rr, rot, circle, stroke, unite, poly } = Prim
  const R = s => rot(s, -45, 11, 12)
  const blade = poly([[1.75, 9.5], [13.5, 9.5], [15.25, 10.75], [15.25, 13.25], [13.5, 14.5], [1.75, 14.5]], [2, 0.9, 0.9, 0.9, 0.9, 2])
  const E = entriesOf([
    ['lavender@K', R(rr(14.75, 11, 22.75, 13, 1))],
    ['ink@K', R(stroke('M17 11.1 V12.9 M19.25 11.1 V12.9', 0.7))],
    ['butter@K', R(blade)],
    ['ink@K', R(stroke('M4.5 12 H11.5', 0.7))],
    ['blush@A', circle(17.75, 18.25, 3.25)],
    ['paper.flat@A', stroke('M15.9 15.9 C17.4 17 17.9 18.9 17.4 21.1', 0.8)],
  ], icon)
  for (const e of E) if (e.mode !== 'ink') e.rim = 0.8
  return paintEntries(E, { hues: { ...deeper(['butter', 'lavender']), blush: red }, roles: { butter: 'c1' }, glint: true })
}
