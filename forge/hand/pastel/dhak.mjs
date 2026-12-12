// forge/hand/pastel/dhak.mjs — the pastel dhak: a long butter barrel drum seen slightly from the left, its paper drumhead
// in a lavender hoop facing us and the far hoop curving round the right end, one light peach zigzag of lacing, and a single
// lavender stick resting on top (A); the generated drum drowned in crossed lacing and a tuft of sticks.
import * as Prim from '../../styles/_pastel-prim.mjs'
import { entriesOf } from '../../styles/_pastel-compose.mjs'
import { HUES, swatch, paintEntries } from '../../styles/_pastel-paint.mjs'

const hx = h => [1, 3, 5].map(i => parseInt(h.slice(i, i + 2), 16))
const mix = (a, b, t) => '#' + hx(a).map((c, i) => Math.round(c + (hx(b)[i] - c) * t).toString(16).padStart(2, '0')).join('').toUpperCase()
const deeper = (names, t = 0.85) => Object.fromEntries(names.map(n => [n, { ...HUES[n], rim: mix(HUES[n].base, HUES[n].deep, t) }]))

export default function render(icon) {
  const { ellipse, path, stroke, seg2, circle, unite } = Prim
  const body = path('M5 8.25 C10 7.25 15 7.5 19.25 8.75 C21.5 10.5 21.5 17.5 19.25 19.25 C15 20.5 10 20.75 5 19.75 Z')
  const E = entriesOf([
    ['butter@K', body],
    ['peach.flat@K', stroke('M8.25 8.9 L9.75 18.9 L11.25 8.75 L12.75 19 L14.25 8.8 L15.75 19 L17.25 9.1', 0.9)],
    ['lavender.flat@K', stroke('M19.25 8.75 C21.5 10.5 21.5 17.5 19.25 19.25', 1.6)],
    ['lavender@K', ellipse(5, 14, 3, 6)],
    ['paper.flat@K', ellipse(5, 14, 1.8, 4.6)],
    ['lavender.flat@A', unite(seg2(10, 6.5, 20.5, 2, 1.6), circle(10, 6.5, 1.45))],
  ], icon)
  for (const e of E) if (e.mode !== 'ink') e.rim = 0.8
  return paintEntries(E, { hues: { ...deeper(['butter', 'lavender', 'peach']), paper: { ...swatch('#FFFFFF', '#B9A8EC', '#6A55B8'), rim: '#B9A8EC' } }, roles: { butter: 'c1' }, glint: true })
}
