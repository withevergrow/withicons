// forge/hand/pastel/whale.mjs — the pastel whale: a sky body with an arched back and blunt head swimming left, a tail stock rising to a clear fluke on the right, a paper belly with ink grooves, a dark eye and a sky spout (S) above.
import * as Prim from '../../styles/_pastel-prim.mjs'
import * as Kit from '../../styles/_pastel-kit.mjs'
import { entriesOf } from '../../styles/_pastel-compose.mjs'
import { HUES, paintEntries, swatch } from '../../styles/_pastel-paint.mjs'

const hx = h => [1, 3, 5].map(i => parseInt(h.slice(i, i + 2), 16))
const mix = (a, b, t) => '#' + hx(a).map((c, i) => Math.round(c + (hx(b)[i] - c) * t).toString(16).padStart(2, '0')).join('').toUpperCase()
const deeper = (names, t = 0.85) => Object.fromEntries(names.map(n => [n, { ...HUES[n], rim: mix(HUES[n].base, HUES[n].deep, t) }]))
const finish = (E, names, glint = true, extra = {}) => { for (const e of E) if (e.mode !== 'ink' && e.mode !== 'shine' && e.mode !== 'shade') e.rim = 0.8; return paintEntries(E, { hues: { ...deeper(names), ...extra }, glint }) }


export default function render(icon) {
  const { ellipse, circle, path, stroke, clip, unite, join, seg2, flipX } = Prim
  const shell = unite(
    path('M2.25 14.5 C2.25 10.25 5.5 8 9.75 8 C13.5 8 15.5 10.25 17 12.75 C17.75 14 18.25 14.25 19.25 12.75 L19.75 11.75 L21.25 12.5 L20.25 14.75 C19.25 17 17 19.25 12.5 19.25 L7 19.25 C4.25 19.25 2.25 17.5 2.25 14.5 Z'),
    path('M19.75 12.75 C18.5 11.25 17.25 9.75 16.75 7.75 C18.5 8 19.5 9 20.25 10.25 C20.75 8.75 21.75 7.75 23 7.5 C22.75 9.75 21.75 11.5 20.25 12.75 Z'),
  )
  const belly = clip(ellipse(9, 19.25, 7.5, 3.25), shell)
  const spoutLeaf = stroke('M8.5 6.25 C8 4.25 6.75 3.25 5.25 3.25', 1.4)
  const E = entriesOf([
    ['sky@K', shell],
    ['paper.flat@K', belly],
    ['ink@K', join(seg2(5.5, 17.5, 9, 18, 0.75), seg2(10.25, 18.1, 14, 17.9, 0.75))],
    ['ink@K', circle(6, 13, 1)],
    ['sky.flat@S', seg2(8.75, 7, 8.75, 4.75, 1.4), spoutLeaf, flipX(spoutLeaf, 8.75)],
  ], icon)
  return finish(E, ['sky'])
}
