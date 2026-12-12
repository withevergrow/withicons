// forge/hand/pastel/wreath.mjs — a round holiday wreath: a ring of pointed mint leaves laid in two overlapping rounds
// around an open centre, three blush berry pairs and a blush bow (A) at the bottom; the generated drawing was a lumpy
// green cloud ring that read as a bush.
import * as P from '../../styles/_pastel-prim.mjs'
import { entriesOf } from '../../styles/_pastel-compose.mjs'
import { HUES, paintEntries } from '../../styles/_pastel-paint.mjs'

const hx = h => [1, 3, 5].map(i => parseInt(h.slice(i, i + 2), 16))
const mix = (a, b, t) => '#' + hx(a).map((c, i) => Math.round(c + (hx(b)[i] - c) * t).toString(16).padStart(2, '0')).join('').toUpperCase()
const deeper = (n, t = 0.85) => ({ ...HUES[n], rim: mix(HUES[n].base, HUES[n].deep, t) })
const RAD = Math.PI / 180
const r2 = v => Math.round(v * 100) / 100

// a leaf laid along the ring: from angle a, sweeping clockwise, tilted outward by tilt
function leaf(cx, cy, R, a, len, h, tilt) {
  const ax = cx + R * Math.cos(a * RAD), ay = cy + R * Math.sin(a * RAD)
  const d = (a + 90 + tilt) * RAD
  return P.lens(r2(ax - Math.cos(d) * len / 2), r2(ay - Math.sin(d) * len / 2), r2(ax + Math.cos(d) * len / 2), r2(ay + Math.sin(d) * len / 2), h)
}

export default function render(icon) {
  const cx = 12, cy = 11, N = 8
  const ring = P.ring(cx, cy, 8.5, 4.6)
  const back = [], front = []
  for (let i = 0; i < N; i++) {
    back.push(leaf(cx, cy, 8.6, -90 + i * 360 / N, 7.4, 2, -26))
    front.push(leaf(cx, cy, 6.6, -67.5 + i * 360 / N, 6.2, 1.9, 28))
  }
  const berries = [-90, 20, 160].flatMap(a => {
    const x = cx + 8.1 * Math.cos(a * RAD), y = cy + 8.1 * Math.sin(a * RAD)
    return [P.circle(r2(x - 1.05), r2(y), 1.35), P.circle(r2(x + 1.05), r2(y + 0.4), 1.35)]
  })
  const E = entriesOf([
    ['mint@K', P.unite(ring, ...back)],
    ['mint.flat@K', P.cut(P.join(...front), P.circle(cx, cy, 4.6))],
    ['blush.flat@K', ...berries],
    ['cut', P.unite(P.rot(P.ellipse(8.4, 19, 4, 2.9), 20, 8.4, 19), P.rot(P.ellipse(15.6, 19, 4, 2.9), -20, 15.6, 19), P.rr(8, 18.5, 16, 23.5, 1.5))],
    ['blush@A', P.unite(
      P.rot(P.ellipse(8.5, 19, 3.3, 2.2), 20, 8.5, 19), P.rot(P.ellipse(15.5, 19, 3.3, 2.2), -20, 15.5, 19),
      P.poly([[11, 19.75], [8.75, 22.75], [10.75, 22.5], [12, 20.75]], 0.5), P.poly([[13, 19.75], [15.25, 22.75], [13.25, 22.5], [12, 20.75]], 0.5))],
    ['blush.flat@A', P.circle(12, 19.25, 1.6)],
  ], icon)
  for (const e of E) if (e.mode !== 'ink') e.rim = 0.8
  return paintEntries(E, { hues: { mint: deeper('mint'), blush: deeper('blush') }, glint: true })
}
