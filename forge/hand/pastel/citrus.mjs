// forge/hand/pastel/citrus.mjs — the pastel citrus: a whole peach orange with a mint leaf behind a big round slice (peach rind, paper pith, eight butter segments), so it reads as citrus, not a bowl.
import * as Prim from '../../styles/_pastel-prim.mjs'
import * as Kit from '../../styles/_pastel-kit.mjs'
import { entriesOf } from '../../styles/_pastel-compose.mjs'
import { HUES, paintEntries } from '../../styles/_pastel-paint.mjs'

const hx = h => [1, 3, 5].map(i => parseInt(h.slice(i, i + 2), 16))
const mix = (a, b, t) => '#' + hx(a).map((c, i) => Math.round(c + (hx(b)[i] - c) * t).toString(16).padStart(2, '0')).join('').toUpperCase()
const deeper = (names, t = 0.85) => Object.fromEntries(names.map(n => [n, { ...HUES[n], rim: mix(HUES[n].base, HUES[n].deep, t) }]))
const finish = (E, names) => { for (const e of E) if (e.mode !== 'ink') e.rim = 0.8; return paintEntries(E, { hues: deeper(names), glint: true }) }

export default function render(icon) {
  const { circle, sector, seg2, lens, join, cut } = Prim
  const c = [9.75, 14.25]
  const segs = []
  for (let i = 0; i < 8; i++) segs.push(sector(c[0], c[1], 5.1, i * 45 + 4, i * 45 + 41))
  const E = entriesOf([
    ['mint@A', lens(15.5, 4.25, 21, 2, 1.75)],
    ['peach@K', circle(16, 8.75, 5.25)],
    ['cut', circle(...c, 8.75)],
    ['peach@K', circle(...c, 7.5)],
    ['paper.flat@K', circle(...c, 6.1)],
    ['butter@A', cut(join(...segs), circle(...c, 1))],
  ], icon)
  return finish(E, ['peach', 'butter', 'mint'])
}
