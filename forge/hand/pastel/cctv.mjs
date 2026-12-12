// forge/hand/pastel/cctv.mjs — the pastel security camera: a sky box camera tilted down toward the viewer with a big
// paper lens ring and sky glass, a lavender sun hood, a blush recording dot, and a lavender arm to a wall plate; the
// generated one was a slanted tube that read as a megaphone.
import * as Prim from '../../styles/_pastel-prim.mjs'
import { entriesOf } from '../../styles/_pastel-compose.mjs'
import { HUES, swatch, paintEntries } from '../../styles/_pastel-paint.mjs'

const hx = h => [1, 3, 5].map(i => parseInt(h.slice(i, i + 2), 16))
const mix = (a, b, t) => '#' + hx(a).map((c, i) => Math.round(c + (hx(b)[i] - c) * t).toString(16).padStart(2, '0')).join('').toUpperCase()
const deeper = (names, t = 0.85) => Object.fromEntries(names.map(n => [n, { ...HUES[n], rim: mix(HUES[n].base, HUES[n].deep, t) }]))
const hue = (base, deep, ink) => ({ base, deep, ink, rim: mix(base, deep, 0.9), light: mix(base, '#FFFFFF', 0.62) })

export default function render(icon) {
  const { rr, circle, rot, bar, unite } = Prim
  const c = [11, 9]
  const R = s => rot(s, 18, ...c)
  const E = entriesOf([
    ['lavender.flat@K', bar([[15.5, 11], [17, 15.75], [20.25, 15.75]], 1.75)],
    ['lavender@K', rr(19.25, 11.75, 22, 19.75, 1.2)],
    ['sky@K', R(rr(3, 5, 18, 13, 2.25))],
    ['lavender.flat@K', R(rr(2.5, 3.5, 18.5, 5.5, [1.25, 1.25, 0.5, 0.5]))],
    ['paper.flat@K', R(circle(6.75, 9.25, 3))],
    ['sky.well@K', R(circle(6.75, 9.25, 1.85))],
    ['blush.flat@S', R(circle(15.25, 7.5, 1.05))],
  ], icon)
  for (const e of E) if (e.mode !== 'ink') e.rim = 0.8
  return paintEntries(E, { hues: { ...deeper(['sky', 'lavender', 'blush']), paper: { ...swatch('#FFFFFF', '#8FB6E6', '#3F70B2'), rim: '#8FB6E6' } }, roles: { sky: 'c1' }, glint: true })
}
