// forge/hand/pastel/helicopter.mjs — the pastel helicopter in profile: a sky cockpit bubble with a paper window, a long tail boom ending in a small lavender tail rotor, a rotor mast with a long main rotor (A) and lavender skids.
import * as Prim from '../../styles/_pastel-prim.mjs'
import * as Kit from '../../styles/_pastel-kit.mjs'
import { entriesOf } from '../../styles/_pastel-compose.mjs'
import { HUES, paintEntries } from '../../styles/_pastel-paint.mjs'

const hx = h => [1, 3, 5].map(i => parseInt(h.slice(i, i + 2), 16))
const mix = (a, b, t) => '#' + hx(a).map((c, i) => Math.round(c + (hx(b)[i] - c) * t).toString(16).padStart(2, '0')).join('').toUpperCase()
const deeper = (names, t = 0.85) => Object.fromEntries(names.map(n => [n, { ...HUES[n], rim: mix(HUES[n].base, HUES[n].deep, t) }]))
const finish = (E, names) => { for (const e of E) if (e.mode !== 'ink') e.rim = 0.8; return paintEntries(E, { hues: deeper(names), glint: true }) }

export default function render(icon) {
  const { path, rr, circle, seg2, bar, join, unite, ellipse } = Prim
  const body = unite(ellipse(9.5, 13.5, 6.25, 4.5), path('M13 11 L21 9.5 L21 11.75 L14 14.75 Z'))
  const E = entriesOf([
    ['lavender.flat@K', seg2(6.5, 17.5, 5.75, 20, 1.3), seg2(12.5, 17.5, 13.25, 20, 1.3), bar([[3.25, 19], [4, 20], [15.5, 20]], 1.5)],
    ['lavender.flat@A', rr(8.6, 6.5, 10.4, 9.75, 0.6), circle(20.75, 9.75, 2.25)],
    ['sky@K', body],
    ['sky.well@K', path('M4 12.75 C4.25 10.75 5.75 9.75 7.75 9.6 C8.3 9.6 8.6 9.9 8.6 10.4 V12 C8.6 12.4 8.35 12.75 7.9 12.75 Z')],
    ['lavender.flat@A', rr(2, 5, 17, 6.75, 0.875)],
    ['ink@K', circle(20.75, 9.75, 0.7)],
  ], icon)
  return finish(E, ['sky', 'lavender'])
}
