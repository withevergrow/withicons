// forge/hand/pastel/hot-dog.mjs — a hot dog on a slant: a toasted back bun lobe, a rosy sausage (A) poking out at both ends with a butter mustard zigzag, and a lighter front bun lobe wrapping it; the generated pill read as candy.
import * as P from '../../styles/_pastel-prim.mjs'
import { entriesOf } from '../../styles/_pastel-compose.mjs'
import { HUES, paintEntries } from '../../styles/_pastel-paint.mjs'

const hx = h => [1, 3, 5].map(i => parseInt(h.slice(i, i + 2), 16))
const mix = (a, b, t) => '#' + hx(a).map((c, i) => Math.round(c + (hx(b)[i] - c) * t).toString(16).padStart(2, '0')).join('').toUpperCase()
const deeper = (names, t = 0.85) => Object.fromEntries(names.map(n => [n, { ...HUES[n], rim: mix(HUES[n].base, HUES[n].deep, t) }]))

const bunB = { base: '#F6C58E', deep: '#D99454', ink: '#9A5A22' }
const bunF = { base: '#FFDDB0', deep: '#E8A867', ink: '#A0622A' }
const dog = { base: '#FF9FA6', deep: '#E26B78', ink: '#A83A4A' }
const sw = h => ({ ...h, rim: mix(h.base, h.deep, 0.85), light: mix(h.base, '#FFFFFF', 0.62) })

export default function render(icon) {
  const A = -28, r = s => P.rot(s, A, 12, 12)
  const E = entriesOf([
    ['peach@K', r(P.pill(3.75, 5.75, 20.25, 11.25))],
    ['blush@A', r(P.pill(1.25, 8.5, 22.75, 13.5))],
    ['butter.flat@A', r(P.stroke('M5.5 11.25 L7 10 L8.5 11.25 L10 10 L11.5 11.25 L13 10 L14.5 11.25 L16 10 L17.5 11.25 L19 10', 1))],
    ['mint@K', r(P.path('M3.75 12.25 H20.25 C20.25 15.75 18.5 17.75 15.5 17.75 H8.5 C5.5 17.75 3.75 15.75 3.75 12.25 Z'))],
  ], icon)
  for (const e of E) if (e.mode !== 'ink') e.rim = 0.8
  return paintEntries(E, {
    hues: { peach: sw(bunB), mint: sw(bunF), blush: sw(dog), butter: { ...HUES.butter, base: '#FFD95A', rim: '#E0AE2A' } },
    roles: { mint: 'c1', peach: 'c2', blush: 'c3', butter: 'c4' }, glint: true,
  })
}
