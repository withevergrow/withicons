// forge/hand/pastel/circle-dashed.mjs — the pastel dashed circle: six bold round-capped lavender dashes on the same ring as the pastel circle (centre r 7.75, wall 3.5), so it matches its siblings' weight and holds at 16px.
import * as Prim from '../../styles/_pastel-prim.mjs'
import { entriesOf } from '../../styles/_pastel-compose.mjs'
import { HUES, paintEntries } from '../../styles/_pastel-paint.mjs'

const hx = h => [1, 3, 5].map(i => parseInt(h.slice(i, i + 2), 16))
const mix = (a, b, t) => '#' + hx(a).map((c, i) => Math.round(c + (hx(b)[i] - c) * t).toString(16).padStart(2, '0')).join('').toUpperCase()
const deeper = (names, t = 0.85) => Object.fromEntries(names.map(n => [n, { ...HUES[n], rim: mix(HUES[n].base, HUES[n].deep, t) }]))
const finish = (E, names, glint = true) => { for (const e of E) if (e.mode !== 'ink' && e.mode !== 'shine' && e.mode !== 'shade') e.rim = 0.8; return paintEntries(E, { hues: deeper(names), glint }) }

export default function render(icon) {
  const { arc } = Prim
  const dashes = Array.from({ length: 6 }, (_, i) => arc(12, 12, 7.75, -90 + 30 + i * 60 - 9, -90 + 30 + i * 60 + 9, 3.5))
  const E = entriesOf([['lavender@K', dashes]], icon)
  return finish(E, ['lavender'])
}
