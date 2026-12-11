// forge/hand/pastel/drone.mjs — the pastel quadcopter seen from above: a lavender body with a sky camera lens, four arms and four sky rotor discs (A) each with a blade line and hub.
import * as Prim from '../../styles/_pastel-prim.mjs'
import * as Kit from '../../styles/_pastel-kit.mjs'
import { entriesOf } from '../../styles/_pastel-compose.mjs'
import { HUES, paintEntries } from '../../styles/_pastel-paint.mjs'

const hx = h => [1, 3, 5].map(i => parseInt(h.slice(i, i + 2), 16))
const mix = (a, b, t) => '#' + hx(a).map((c, i) => Math.round(c + (hx(b)[i] - c) * t).toString(16).padStart(2, '0')).join('').toUpperCase()
const deeper = (names, t = 0.85) => Object.fromEntries(names.map(n => [n, { ...HUES[n], rim: mix(HUES[n].base, HUES[n].deep, t) }]))
const finish = (E, names) => { for (const e of E) if (e.mode !== 'ink') e.rim = 0.8; return paintEntries(E, { hues: deeper(names), glint: true }) }

export default function render(icon) {
  const { rr, circle, seg2, join } = Prim
  const P = [[5.5, 5.5], [18.5, 5.5], [5.5, 18.5], [18.5, 18.5]]
  const E = entriesOf([
    ['lavender.flat@K', seg2(6, 6, 18, 18, 2.25), seg2(18, 6, 6, 18, 2.25)],
    ['sky.well@A', ...P.map(p => circle(p[0], p[1], 4))],
    ['ink@A', ...P.map(([x, y]) => seg2(x - 3, y + 1, x + 3, y - 1, 1.3))],
    ['lavender.flat@A', ...P.map(p => circle(p[0], p[1], 1.2))],
    ['cut', rr(7.8, 7.8, 16.2, 16.2, 3.4)],
    ['lavender@K', rr(8.75, 8.75, 15.25, 15.25, 2.5)],
    ['sky@K', circle(12, 12, 2)],
    ['ink@K', circle(12, 12, 0.8)],
  ], icon)
  return finish(E, ['lavender', 'sky'])
}
