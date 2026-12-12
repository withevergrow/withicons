// forge/hand/pastel/bug-off.mjs — the pastel bug off: a clear mint beetle (lavender head, antennae, six legs, wing seam) left whole, crossed by a thin blush strike set just off its centre.
import * as Prim from '../../styles/_pastel-prim.mjs'
import * as Kit from '../../styles/_pastel-kit.mjs'
import { entriesOf } from '../../styles/_pastel-compose.mjs'
import { HUES, paintEntries } from '../../styles/_pastel-paint.mjs'

const hx = h => [1, 3, 5].map(i => parseInt(h.slice(i, i + 2), 16))
const mix = (a, b, t) => '#' + hx(a).map((c, i) => Math.round(c + (hx(b)[i] - c) * t).toString(16).padStart(2, '0')).join('').toUpperCase()
const deeper = (names, t = 0.85) => Object.fromEntries(names.map(n => [n, { ...HUES[n], rim: mix(HUES[n].base, HUES[n].deep, t) }]))
const finish = (E, names) => { for (const e of E) if (e.mode !== 'ink') e.rim = 0.8; return paintEntries(E, { hues: deeper(names), glint: true }) }

export default function render(icon) {
  const { ellipse, circle, stroke, seg2, join, flipX } = Prim
  const legs = join(stroke('M7.5 11.5 L4.5 10.25', 1.4), stroke('M7 14.75 L3.75 14.75', 1.4), stroke('M7.5 18 L4.75 19.75', 1.4))
  const ant = stroke('M10.75 5.75 C10.25 4 9.25 3.25 8 3', 1.3)
  const E = entriesOf([
    ['lavender.flat@K', legs, flipX(legs), ant, flipX(ant)],
    ['lavender@K', ellipse(12, 7.5, 2.75, 2.25)],
    ['mint@K', ellipse(12, 14.5, 5, 6.25)],
    ['ink@K', seg2(12, 10, 12, 19.75, 1.35), circle(9.75, 13.75, 0.85), circle(14.5, 16.5, 0.85)],
    ['cut', seg2(3, 3, 21, 21, 2.9)],
    ['blush.flat@S', seg2(3.5, 3.5, 20.5, 20.5, 1.5)],
  ], icon)
  return finish(E, ['mint', 'lavender', 'blush'])
}
