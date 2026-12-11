// forge/hand/plush/worm.mjs: a felt earthworm wriggling right: a bubblegum body in a gentle S that tapers to a thin tail on the left, sewn ring creases along it and a round head with a knot eye and a little smile.
import { ctxOf, restoreParts } from '../../styles/_plush-render.mjs'
import { compose } from '../../styles/_plush-compose.mjs'

const bez = (p, t) => { const u = 1 - t; return [0, 1].map(k => u * u * u * p[0][k] + 3 * u * u * t * p[1][k] + 3 * u * t * t * p[2][k] + t * t * t * p[3][k]) }
const A = [[2.25, 15.5], [5.5, 9.5], [9, 10], [11.25, 13.75]], B = [[11.25, 13.75], [13.5, 17.5], [17, 18], [18.75, 12.75]]
const pt = t => t < 0.5 ? bez(A, t * 2) : bez(B, t * 2 - 1)
const rad = t => 0.75 + 1.65 * Math.min(1, t / 0.45)

export default function render(icon) {
  const P = ctxOf(icon)
  const body = P.unite(...Array.from({ length: 41 }, (_, i) => { const t = i / 40, [x, y] = pt(t); return P.circle(x, y, rad(t)) }))
  const rings = [0.3, 0.42, 0.54, 0.66, 0.78].map(t => {
    const [x, y] = pt(t), [x2, y2] = pt(t + 0.01), l = Math.hypot(x2 - x, y2 - y), nx = -(y2 - y) / l, ny = (x2 - x) / l, r = rad(t) - 0.6
    return [[x - nx * r, y - ny * r], [x + nx * r, y + ny * r]]
  })
  const pieces = [
    P.felt('accent', body, { part: 'K', stitch: false }),
    P.thread(rings, { w: 0.6, role: 'ink', op: 0.4, part: 'K' }),
    P.felt('accent', P.circle(19, 10.75, 3.1), { part: 'K', stitch: false }),
    P.knot(19.75, 10, 0.75, 'ink', { part: 'K' }),
    P.thread([[[18.4, 12], [19.25, 12.6], [20.4, 12.1]]], { w: 0.5, role: 'ink', op: 0.8, part: 'K' }),
  ]
  return compose(restoreParts(pieces, icon), icon)
}
