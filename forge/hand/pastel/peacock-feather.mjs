// forge/hand/pastel/peacock-feather.mjs — the pastel peacock feather: a long mint vane on a peach quill sweeping up to the right, ink barbs fanning off its rachis, and a large eye (A) of a butter ring round a sky ring and a lavender heart.
import * as Prim from '../../styles/_pastel-prim.mjs'
import { entriesOf } from '../../styles/_pastel-compose.mjs'
import { HUES, paintEntries } from '../../styles/_pastel-paint.mjs'

const hx = h => [1, 3, 5].map(i => parseInt(h.slice(i, i + 2), 16))
const mix = (a, b, t) => '#' + hx(a).map((c, i) => Math.round(c + (hx(b)[i] - c) * t).toString(16).padStart(2, '0')).join('').toUpperCase()
const deeper = (names, t = 0.85) => Object.fromEntries(names.map(n => [n, { ...HUES[n], rim: mix(HUES[n].base, HUES[n].deep, t) }]))
const finish = (E, names, glint = true) => { for (const e of E) if (e.mode !== 'ink' && e.mode !== 'shine' && e.mode !== 'shade') e.rim = 0.8; return paintEntries(E, { hues: deeper(names), glint }) }

export default function render(icon) {
  const { rot, path, ellipse, seg2, join, unite } = Prim
  const T = s => rot(s, 45, 12, 12)
  const vane = path('M12 18.5 C7.5 14.5 6.75 9 6.75 5 C6.75 1 9.25 -2 12 -2 C14.75 -2 17.25 1 17.25 5 C17.25 9 16.5 14.5 12 18.5 Z')
  const barbs = join(
    seg2(12, 15.5, 9.25, 12.75, 0.7), seg2(12, 15.5, 14.75, 12.75, 0.7),
    seg2(12, 12.5, 8.75, 9.5, 0.7), seg2(12, 12.5, 15.25, 9.5, 0.7),
    seg2(12, 17, 12, 9.5, 0.9),
  )
  const E = entriesOf([
    ['peach.flat@K', T(seg2(12, 17, 12, 25.5, 1.75))],
    ['mint@K', T(vane)],
    ['ink@K', T(barbs)],
    ['butter@A', T(ellipse(12, 4.5, 3.75, 4.4))],
    ['sky.flat@A', T(ellipse(12, 4.75, 2.4, 2.9))],
    ['lavender.flat@A', T(ellipse(12, 5, 1.15, 1.4))],
  ], icon)
  return finish(E, ['mint', 'butter', 'sky', 'lavender'])
}
