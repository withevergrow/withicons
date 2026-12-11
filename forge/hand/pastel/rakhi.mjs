// forge/hand/pastel/rakhi.mjs — the pastel rakhi: a round flower ornament (peach petals, butter disc, blush gem S) on a blush thread whose two ends are tied off in knots with short tassels.
import * as Prim from '../../styles/_pastel-prim.mjs'
import * as Kit from '../../styles/_pastel-kit.mjs'
import { entriesOf } from '../../styles/_pastel-compose.mjs'
import { HUES, paintEntries } from '../../styles/_pastel-paint.mjs'

const hx = h => [1, 3, 5].map(i => parseInt(h.slice(i, i + 2), 16))
const mix = (a, b, t) => '#' + hx(a).map((c, i) => Math.round(c + (hx(b)[i] - c) * t).toString(16).padStart(2, '0')).join('').toUpperCase()
const deeper = (names, t = 0.85) => Object.fromEntries(names.map(n => [n, { ...HUES[n], rim: mix(HUES[n].base, HUES[n].deep, t) }]))
const finish = (E, names) => { for (const e of E) if (e.mode !== 'ink') e.rim = 0.8; return paintEntries(E, { hues: deeper(names), glint: true }) }

export default function render(icon) {
  const { lens, circle, rot, stroke } = Prim
  const petal = lens(12, 9, 12, 5.75, 2.3)
  const E = entriesOf([
    ['blush.flat@A', stroke('M12 12 C8 12.25 5 13 2.25 15', 1.75), stroke('M12 12 C16 12.25 19 13 21.75 15', 1.75)],
    ['butter.flat@A', circle(2.25, 15.25, 1.4), circle(21.75, 15.25, 1.4)],
    ['peach@K', ...Array.from({ length: 8 }, (_, i) => rot(petal, i * 45, 12, 12))],
    ['butter@K', circle(12, 12, 3.25)],
    ['blush@S', circle(12, 12, 1.75)],
  ], icon)
  return finish(E, ['peach', 'butter', 'blush'])
}
