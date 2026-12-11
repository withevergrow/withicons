// forge/hand/pastel/rangoli-pattern.mjs — the pastel rangoli: a bold eight-petal flower (blush and peach petals round a butter heart) ringed by eight coloured dots (A) that twinkle.
import * as Prim from '../../styles/_pastel-prim.mjs'
import * as Kit from '../../styles/_pastel-kit.mjs'
import { entriesOf } from '../../styles/_pastel-compose.mjs'
import { HUES, paintEntries } from '../../styles/_pastel-paint.mjs'

const hx = h => [1, 3, 5].map(i => parseInt(h.slice(i, i + 2), 16))
const mix = (a, b, t) => '#' + hx(a).map((c, i) => Math.round(c + (hx(b)[i] - c) * t).toString(16).padStart(2, '0')).join('').toUpperCase()
const deeper = (names, t = 0.85) => Object.fromEntries(names.map(n => [n, { ...HUES[n], rim: mix(HUES[n].base, HUES[n].deep, t) }]))
const finish = (E, names) => { for (const e of E) if (e.mode !== 'ink') e.rim = 0.8; return paintEntries(E, { hues: deeper(names), glint: true }) }

export default function render(icon) {
  const { lens, circle, rot, join } = Prim
  const petal = lens(12, 9.5, 12, 2.25, 2.4)
  const pts = a => [12 + 10 * Math.cos(a * Math.PI / 180), 12 + 10 * Math.sin(a * Math.PI / 180)]
  const E = entriesOf([
    ['peach@K', ...[45, 135, 225, 315].map(a => rot(petal, a, 12, 12))],
    ['blush@K', ...[0, 90, 180, 270].map(a => rot(petal, a, 12, 12))],
    ['butter@K', circle(12, 12, 3)],
    ['ink@K', circle(12, 12, 1)],
    ['mint@A', ...[22.5, 112.5, 202.5, 292.5].map(a => circle(...pts(a), 1.3))],
    ['sky@A', ...[67.5, 157.5, 247.5, 337.5].map(a => circle(...pts(a), 1.3))],
  ], icon)
  return finish(E, ['blush', 'peach', 'butter', 'mint', 'sky'])
}
