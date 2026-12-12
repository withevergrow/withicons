// forge/hand/pastel/tornado.mjs — the pastel tornado: a solid funnel of four stacked lavender bands, wide at the top and swinging down to a narrow tail (A), each band its own lit field with a soft gap, and two peach debris bits whirling at the side.
import * as Prim from '../../styles/_pastel-prim.mjs'
import { entriesOf } from '../../styles/_pastel-compose.mjs'
import { HUES, paintEntries } from '../../styles/_pastel-paint.mjs'

const hx = h => [1, 3, 5].map(i => parseInt(h.slice(i, i + 2), 16))
const mix = (a, b, t) => '#' + hx(a).map((c, i) => Math.round(c + (hx(b)[i] - c) * t).toString(16).padStart(2, '0')).join('').toUpperCase()
const deeper = (names, t = 0.85) => Object.fromEntries(names.map(n => [n, { ...HUES[n], rim: mix(HUES[n].base, HUES[n].deep, t) }]))
const finish = (E, names, glint = true) => { for (const e of E) if (e.mode !== 'ink' && e.mode !== 'shine' && e.mode !== 'shade') e.rim = 0.8; return paintEntries(E, { hues: deeper(names), glint }) }

const B = (x0, x1, y, h, t0, t1, b = 0.8) => `M${x0} ${y} Q${(x0 + x1) / 2} ${y + b} ${x1} ${y} L${x1 - t1} ${y + h} Q${(x0 + x1 + t0 - t1) / 2} ${y + h + b} ${x0 + t0} ${y + h} Z`
export default function render(icon) {
  const { path, circle, rr } = Prim
  const E = entriesOf([
    ['lavender@K', path(B(2, 22, 2.75, 3.75, 1.75, 1.25))],
    ['lavender@A', path(B(4.5, 20, 7.75, 3.5, 2, 1.25)), path(B(7.25, 18.5, 12.5, 3.25, 2, 1.5)), path(B(9.25, 16, 17, 2.5, 1.75, 1.5)), path(B(10.75, 13.5, 20.75, 1.25, 0.5, 0.5, 0.5))],
    ['peach.flat@deco', circle(3.75, 15.25, 1.2), rr(19.5, 18.75, 21.5, 20.75, 0.6)],
  ], icon)
  return finish(E, ['lavender', 'peach'])
}
