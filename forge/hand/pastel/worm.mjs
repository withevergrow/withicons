// forge/hand/pastel/worm.mjs — the pastel earthworm: a plump blush body wriggling in an S from the tail up to a big round head on the right, ink ring lines along the body, a dark eye and a little smile.
import * as Prim from '../../styles/_pastel-prim.mjs'
import * as Kit from '../../styles/_pastel-kit.mjs'
import { entriesOf } from '../../styles/_pastel-compose.mjs'
import { HUES, paintEntries, swatch } from '../../styles/_pastel-paint.mjs'

const hx = h => [1, 3, 5].map(i => parseInt(h.slice(i, i + 2), 16))
const mix = (a, b, t) => '#' + hx(a).map((c, i) => Math.round(c + (hx(b)[i] - c) * t).toString(16).padStart(2, '0')).join('').toUpperCase()
const deeper = (names, t = 0.85) => Object.fromEntries(names.map(n => [n, { ...HUES[n], rim: mix(HUES[n].base, HUES[n].deep, t) }]))
const finish = (E, names, glint = true, extra = {}) => { for (const e of E) if (e.mode !== 'ink' && e.mode !== 'shine' && e.mode !== 'shade') e.rim = 0.8; return paintEntries(E, { hues: { ...deeper(names), ...extra }, glint }) }


const r2 = v => Math.round(v * 100) / 100
// a point and its unit normal on the cubic bezier p0..p3 at t
function onCubic(P, t) {
  const u = 1 - t
  const x = u * u * u * P[0][0] + 3 * u * u * t * P[1][0] + 3 * u * t * t * P[2][0] + t * t * t * P[3][0]
  const y = u * u * u * P[0][1] + 3 * u * u * t * P[1][1] + 3 * u * t * t * P[2][1] + t * t * t * P[3][1]
  const dx = 3 * u * u * (P[1][0] - P[0][0]) + 6 * u * t * (P[2][0] - P[1][0]) + 3 * t * t * (P[3][0] - P[2][0])
  const dy = 3 * u * u * (P[1][1] - P[0][1]) + 6 * u * t * (P[2][1] - P[1][1]) + 3 * t * t * (P[3][1] - P[2][1])
  const l = Math.hypot(dx, dy)
  return { x, y, nx: -dy / l, ny: dx / l }
}

export default function render(icon) {
  const { circle, seg2, stroke, join } = Prim
  const A = [[3, 17.5], [5, 11.5], [10, 12.5], [11.75, 15.5]]
  const B = [[11.75, 15.5], [13.5, 18.5], [18, 18.75], [18.25, 12.25]]
  const W = 4.5
  const body = join(stroke('M3 17.5 C5 11.5 10 12.5 11.75 15.5 C13.5 18.5 18 18.75 18.25 12.25', W))
  const ring = (P, t) => { const p = onCubic(P, t), h = W / 2 - 0.55; return seg2(r2(p.x - p.nx * h), r2(p.y - p.ny * h), r2(p.x + p.nx * h), r2(p.y + p.ny * h), 0.9) }
  const rings = join(ring(A, 0.3), ring(A, 0.62), ring(A, 0.95), ring(B, 0.25), ring(B, 0.55))
  const E = entriesOf([
    ['blush@K', body, circle(18, 9.25, 3.75)],
    ['ink@K', rings],
    ['ink@K', circle(19.25, 8.5, 0.95), stroke('M17.25 10.75 C17.9 11.5 19 11.5 19.75 10.6', 0.8)],
  ], icon)
  return finish(E, ['blush'])
}
