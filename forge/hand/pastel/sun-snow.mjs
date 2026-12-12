// forge/hand/pastel/sun-snow.mjs — sun and snow: a butter sun up left with seven slim peach rays (none toward the flake) and a crisp six-arm sky snowflake (A, it spins) at the bottom right, clear of each other; the generated flake was a lumpy blob crushing the rays.
import * as P from '../../styles/_pastel-prim.mjs'
import { entriesOf } from '../../styles/_pastel-compose.mjs'
import { HUES, paintEntries } from '../../styles/_pastel-paint.mjs'

const hx = h => [1, 3, 5].map(i => parseInt(h.slice(i, i + 2), 16))
const mix = (a, b, t) => '#' + hx(a).map((c, i) => Math.round(c + (hx(b)[i] - c) * t).toString(16).padStart(2, '0')).join('').toUpperCase()
const deeper = (names, t = 0.85) => Object.fromEntries(names.map(n => [n, { ...HUES[n], rim: mix(HUES[n].base, HUES[n].deep, t) }]))

export default function render(icon) {
  const sx = 8.25, sy = 8.25
  const rays = [0, 90, 135, 180, 225, 270, 315].map(a => {
    const c = Math.cos(a * Math.PI / 180), s = Math.sin(a * Math.PI / 180), r1 = a % 90 ? 6.1 : 6.4
    return P.seg2(sx + c * 5, sy + s * 5, sx + c * r1, sy + s * r1, 1.8)
  })
  const fx = 16.5, fy = 16.25, R = 5.5, B = 3.5, Lb = 1.6
  const lat = Lb * Math.sin(Math.PI / 3), up = Lb * Math.cos(Math.PI / 3)
  const arm = P.join(P.seg2(fx, fy, fx, fy - R, 2), P.bar([[fx - lat, fy - B - up], [fx, fy - B], [fx + lat, fy - B - up]], 1.3))
  const E = entriesOf([
    ['butter@K', P.circle(sx, sy, 3.5)],
    ['peach@K', ...rays],
    ['sky@A', P.unite(P.around(arm, 6, fx, fy))],
  ], icon)
  for (const e of E) e.rim = e.hue === 'butter' ? 0.8 : 0.65
  return paintEntries(E, { hues: { ...deeper(['peach', 'sky']), ...deeper(['butter'], 1) }, glint: true })
}
