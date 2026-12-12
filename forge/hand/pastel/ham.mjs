// forge/hand/pastel/ham.mjs — a pastel ham leg: a rosy teardrop of meat with a cream fat rim and a pale cut-slice face round a cream bone dot, tapering into a cream bone (A) with a double knob at the top right; the generated blue blob read as a fruit or a bomb.
import * as P from '../../styles/_pastel-prim.mjs'
import { entriesOf } from '../../styles/_pastel-compose.mjs'
import { HUES, paintEntries } from '../../styles/_pastel-paint.mjs'

const hx = h => [1, 3, 5].map(i => parseInt(h.slice(i, i + 2), 16))
const mix = (a, b, t) => '#' + hx(a).map((c, i) => Math.round(c + (hx(b)[i] - c) * t).toString(16).padStart(2, '0')).join('').toUpperCase()
const deeper = (names, t = 0.85) => Object.fromEntries(names.map(n => [n, { ...HUES[n], rim: mix(HUES[n].base, HUES[n].deep, t) }]))

const meat = { base: '#FFB3BE', deep: '#E77A8D', ink: '#A83A52' }
const fat = { base: '#FFF0E4', deep: '#E9B79F', ink: '#B4613D' }
const slice = { base: '#FFD3DA', deep: '#F09AAA', ink: '#B54A62' }
const sw = h => ({ ...h, rim: mix(h.base, h.deep, 0.9), light: mix(h.base, '#FFFFFF', 0.62) })

export default function render(icon) {
  const leg = P.path('M4.5 19.5 C1.75 16.75 2.25 11.75 5.75 8.25 C8.5 5.5 12 5 14.5 6.5 L17.5 9.5 C19 12 18 15.75 15.25 18.25 C12 21.25 7.25 22.25 4.5 19.5 Z')
  const face = P.rot(P.ellipse(7.5, 16.5, 3.6, 4.9), 45, 7.5, 16.5)
  const E = entriesOf([
    ['peach@A', P.unite(P.seg2(14.75, 9.25, 18.5, 5.5, 2.6), P.circle(18, 3.75, 1.7), P.circle(20.25, 6, 1.7))],
    ['blush@K', leg],
    ['peach.flat@K', face],
    ['lavender@K', P.rot(P.ellipse(7.5, 16.5, 2.5, 3.7), 45, 7.5, 16.5)],
    ['peach.flat@K', P.circle(7.6, 16.4, 1.05)],
  ], icon)
  for (const e of E) if (e.mode !== 'ink') e.rim = 0.8
  return paintEntries(E, { hues: { blush: sw(meat), peach: sw(fat), lavender: sw(slice) }, roles: { blush: 'c1', peach: 'c2', lavender: 'c3' }, glint: true })
}
