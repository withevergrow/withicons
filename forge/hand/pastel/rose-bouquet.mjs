// forge/hand/pastel/rose-bouquet.mjs — the pastel rose bouquet: three side-on blush rose cups (a scalloped outer cup
// holding a deeper rose bud) over mint leaves, gathered in a lavender paper cone tied with a butter bow; the generated
// blooms were dark spirals that read as eyes.
import * as Prim from '../../styles/_pastel-prim.mjs'
import { entriesOf } from '../../styles/_pastel-compose.mjs'
import { HUES, paintEntries } from '../../styles/_pastel-paint.mjs'

const hx = h => [1, 3, 5].map(i => parseInt(h.slice(i, i + 2), 16))
const mix = (a, b, t) => '#' + hx(a).map((c, i) => Math.round(c + (hx(b)[i] - c) * t).toString(16).padStart(2, '0')).join('').toUpperCase()
const deeper = (names, t = 0.85) => Object.fromEntries(names.map(n => [n, { ...HUES[n], rim: mix(HUES[n].base, HUES[n].deep, t) }]))
const hue = (base, deep, ink) => ({ base, deep, ink, rim: mix(base, deep, 0.9), light: mix(base, '#FFFFFF', 0.62) })
const rose = hue('#FF9FBE', '#E56F96', '#A83A62')

export default function render(icon) {
  const { circle, unite, lens, poly, path, ehalf, ellipse } = Prim
  const cup = (x, y, r) => unite(ehalf(x, y, r, r * 1.05, 's'), circle(x - r * 0.52, y - r * 0.05, r * 0.5), circle(x + r * 0.52, y - r * 0.05, r * 0.5))
  const bud = (x, y, r) => ellipse(x, y - r * 0.12, r * 0.5, r * 0.42)
  const cone = poly([[4.5, 12.25], [19.5, 12.25], [13.25, 22], [10.75, 22]], [1.5, 1.5, 1, 1])
  const E = entriesOf([
    ['mint@A', lens(2.5, 12.5, 8, 9.25, 1.7), lens(21.5, 12.5, 16, 9.25, 1.7), lens(9.5, 3.25, 12, 7, 1.2), lens(14.5, 3.25, 12, 7, 1.2)],
    ['blush@A', cup(7.25, 8.75, 3.25), cup(16.75, 8.75, 3.25)],
    ['peach@A', bud(7.25, 8.75, 3.25), bud(16.75, 8.75, 3.25)],
    ['blush@A', cup(12, 6.75, 3.5)],
    ['peach@A', bud(12, 6.75, 3.5)],
    ['lavender@K', cone],
    ['butter.flat@K', path('M12 16.25 L8.75 14.25 L8.75 18.25 Z M12 16.25 L15.25 14.25 L15.25 18.25 Z'), circle(12, 16.25, 1.2)],
  ], icon)
  for (const e of E) if (e.mode !== 'ink') e.rim = 0.8
  return paintEntries(E, { hues: { ...deeper(['blush', 'mint', 'lavender', 'butter']), peach: rose }, roles: { blush: 'c1', mint: 'c2', lavender: 'c3', butter: 'c4', peach: 'accent' }, glint: true })
}
