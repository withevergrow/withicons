// forge/hand/pastel/plumbob.mjs — the pastel plumbob: a tall slim faceted gem (a taller upper pyramid on a short lower one) seen slightly turned, a lit lime left facet and deep green right facet split by a centre ridge, a girdle where the halves meet, a white highlight edge and a twinkle.
import * as Prim from '../../styles/_pastel-prim.mjs'
import * as Kit from '../../styles/_pastel-kit.mjs'
import { entriesOf } from '../../styles/_pastel-compose.mjs'
import { HUES, paintEntries, swatch } from '../../styles/_pastel-paint.mjs'

const hx = h => [1, 3, 5].map(i => parseInt(h.slice(i, i + 2), 16))
const mix = (a, b, t) => '#' + hx(a).map((c, i) => Math.round(c + (hx(b)[i] - c) * t).toString(16).padStart(2, '0')).join('').toUpperCase()
const deeper = (names, t = 0.85) => Object.fromEntries(names.map(n => [n, { ...HUES[n], rim: mix(HUES[n].base, HUES[n].deep, t) }]))
const finish = (E, names, glint = true, extra = {}) => { for (const e of E) if (e.mode !== 'ink' && e.mode !== 'shine' && e.mode !== 'shade') e.rim = 0.8; return paintEntries(E, { hues: { ...deeper(names), ...extra }, glint }) }


// green swatches ride on the c1..c3 roles (mint = mid green body, butter = lime light facet, sky = deep green shadow facet)
const GREEN = {
  mint: swatch('#5CD07A', '#239A4E', '#17623A'),
  butter: swatch('#C8F27A', '#78C23C', '#3F7A1C'),
  sky: swatch('#2DA35A', '#167A3C', '#0E4F27'),
}
for (const h of Object.values(GREEN)) h.rim = mix(h.base, h.deep, 0.9)

export default function render(icon) {
  const { poly, seg2 } = Prim
  const T = [12, 1.75], L = [5.25, 13.75], C = [10.75, 14.75], R = [18.75, 13.5], B = [12, 22.25]
  const E = entriesOf([
    ['mint.flat@K', poly([T, C, R], [0.4, 0.3, 0.6])],
    ['sky.flat@K', poly([C, R, B], [0.3, 0.6, 0.6])],
    ['butter.flat@K', poly([T, L, C], [0.4, 0.6, 0.3])],
    ['mint.flat@K', poly([L, C, B], [0.6, 0.3, 0.6])],
    ['shine', seg2(11.35, 4.25, 7, 12.6, 0.9)],
    ['shine', seg2(7.6, 14.9, 10.4, 19.6, 0.7)],
    ['butter.flat@deco', Kit.sparkle(19.25, 5, 2.4)],
  ], icon)
  for (const e of E) if (e.mode !== 'ink' && e.mode !== 'shine') e.rim = 0.7
  return paintEntries(E, { hues: GREEN, glint: false })
}
