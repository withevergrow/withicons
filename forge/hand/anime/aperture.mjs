// forge/hand/anime/aperture.mjs - a camera iris: six overlapping blades in alternating sky tones (plate A, they turn)
// closing around a clear dark hexagonal opening, all inside a sakura lens barrel ring.
import { compose } from '../../styles/_anime-compose.mjs'
import { k } from '../../styles/_anime-render.mjs'

const C = 12, H = 3.3, R = 8.6
const V = Array.from({ length: 6 }, (_, i) => { const a = (-90 + 60 * i) * Math.PI / 180; return [C + H * Math.cos(a), C + H * Math.sin(a)] })
// extend hex side i beyond its end vertex to the circle
const E = V.map((v, i) => {
  const w = V[(i + 1) % 6], dx = w[0] - v[0], dy = w[1] - v[1], l = Math.hypot(dx, dy), ux = dx / l, uy = dy / l
  const px = w[0] - C, py = w[1] - C, b = px * ux + py * uy, t = -b + Math.sqrt(b * b - (px * px + py * py - R * R))
  return [w[0] + ux * t, w[1] + uy * t]
})
const ang = p => Math.atan2(p[1] - C, p[0] - C) * 180 / Math.PI
function blade(i) {
  const e0 = E[i], e1 = E[(i + 1) % 6]
  let a0 = ang(e0), a1 = ang(e1)
  while (a1 < a0) a1 += 360
  const arc = k.arcPts(C, C, R, a0, a1)
  return k.poly([V[(i + 1) % 6], ...arc, V[(i + 2) % 6]])
}
export default function render(icon) {
  const ops = [
    ...[0, 1, 2, 3, 4, 5].map(i => k.surf(blade(i), i % 2 ? 'c1' : 'edge', { part: 'a', shine: 'none', ol: 0.3, shade: 0, cast: false })),
    k.surf(k.ngon(C, C, H, 6, -90), 'ink', { part: 'a', shine: 'glint', shineSize: 0.7, ol: 0.3, shade: 0, inkRim: false }),
    k.surf(k.ring(C, C, 10.2, 8.2), 'c2', { shineSize: 0.7 }),
  ]
  return compose(ops, { seed: icon.name })
}
