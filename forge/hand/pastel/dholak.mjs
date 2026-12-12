// forge/hand/pastel/dholak.mjs — the pastel dholak: a squat blush barrel drum with a big paper drumhead in a lavender hoop
// at each end (the near left head full, the far right head narrower), and three light lavender lacing strokes across
// the middle (A); the generated dholak was a pink pill with heavy hatch lacing and two identical ends.
import * as Prim from '../../styles/_pastel-prim.mjs'
import { entriesOf } from '../../styles/_pastel-compose.mjs'
import { HUES, swatch, paintEntries } from '../../styles/_pastel-paint.mjs'

const hx = h => [1, 3, 5].map(i => parseInt(h.slice(i, i + 2), 16))
const mix = (a, b, t) => '#' + hx(a).map((c, i) => Math.round(c + (hx(b)[i] - c) * t).toString(16).padStart(2, '0')).join('').toUpperCase()
const deeper = (names, t = 0.85) => Object.fromEntries(names.map(n => [n, { ...HUES[n], rim: mix(HUES[n].base, HUES[n].deep, t) }]))

export default function render(icon) {
  const { ellipse, path, stroke } = Prim
  const body = path('M5.5 5.75 C10 4.25 15 4.5 19 6 L19 18 C15 19.5 10 19.75 5.5 18.25 Z')
  const E = entriesOf([
    ['blush@K', body],
    ['lavender.flat@A', stroke('M9.5 6 L11.5 17.75 M13.25 5.75 L15.25 17.75', 1)],
    ['lavender.flat@K', ellipse(19, 12, 2.25, 5.75)],
    ['paper.flat@K', ellipse(19, 12, 1.15, 4.5)],
    ['lavender@K', ellipse(5.5, 12, 3.25, 6.5)],
    ['paper.flat@K', ellipse(5.5, 12, 2, 5.1)],
  ], icon)
  for (const e of E) if (e.mode !== 'ink') e.rim = 0.8
  return paintEntries(E, { hues: { ...deeper(['blush', 'lavender']), paper: { ...swatch('#FFFFFF', '#B9A8EC', '#6A55B8'), rim: '#B9A8EC' } }, roles: { blush: 'c1' }, glint: true })
}
