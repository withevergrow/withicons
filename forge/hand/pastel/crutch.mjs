// forge/hand/pastel/crutch.mjs — an underarm crutch on a slant: a peach underarm pad, two lavender rails narrowing into one long shaft, a butter handgrip crossbar between the rails and a peach rubber tip; the generated T-shape read as plumbing.
import * as P from '../../styles/_pastel-prim.mjs'
import { entriesOf } from '../../styles/_pastel-compose.mjs'
import { HUES, paintEntries } from '../../styles/_pastel-paint.mjs'

const hx = h => [1, 3, 5].map(i => parseInt(h.slice(i, i + 2), 16))
const mix = (a, b, t) => '#' + hx(a).map((c, i) => Math.round(c + (hx(b)[i] - c) * t).toString(16).padStart(2, '0')).join('').toUpperCase()
const deeper = (names, t = 0.85) => Object.fromEntries(names.map(n => [n, { ...HUES[n], rim: mix(HUES[n].base, HUES[n].deep, t) }]))

export default function render(icon) {
  const r = s => P.rot(s, 28, 12, 12)
  const E = entriesOf([
    ['lavender@K', r(P.join(P.stroke('M9.25 4 C9.25 9.5 10.25 13.25 11 15.5', 2.25), P.stroke('M14.75 4 C14.75 9.5 13.75 13.25 13 15.5', 2.25), P.rr(10.75, 14.5, 13.25, 20.25, 0.75)))],
    ['butter.flat@K', r(P.pill(7.75, 9.75, 16.25, 12.25))],
    ['peach@K', r(P.pill(7, 1.25, 17, 4.75))],
    ['peach.flat@K', r(P.rr(10.25, 19.25, 13.75, 22.75, [0.75, 0.75, 1.6, 1.6]))],
  ], icon)
  for (const e of E) if (e.mode !== 'ink') e.rim = 0.8
  return paintEntries(E, { hues: deeper(['lavender', 'butter', 'peach']), glint: true })
}
