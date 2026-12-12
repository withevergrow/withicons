// forge/hand/plush/sun-snow.mjs: a sunflower sun with fat stuffed rays high on the left, and a sky snowflake badge sewn
// over its lower-right (moated, light six-arm snowflake embroidery) that turns slowly (A): cold sunshine.
import { ctxOf, restoreParts } from '../../styles/_plush-render.mjs'
import { compose } from '../../styles/_plush-compose.mjs'
const SOFT = { stitch: false, out: 0.5 }

export default function render(icon) {
  const P = ctxOf(icon)
  const cx = 9.25, cy = 9.25, bx = 16.5, by = 16.25
  const rays = [180, 225, 270, 315, 0, 135].map(a => P.tube('c2', [P.pt(cx, cy, 5.9, a), P.pt(cx, cy, 7.1, a)], 2.1, { part: 'K', stitch: false, out: 0.5 }))
  const arms = [], R = 3.4
  for (let i = 0; i < 6; i++) {
    const a = -90 + i * 60, tip = P.pt(bx, by, R, a), m = P.pt(bx, by, R * 0.62, a)
    arms.push([[bx, by], tip], [P.pt(m[0], m[1], 1.05, a + 180 - 50), m, P.pt(m[0], m[1], 1.05, a + 180 + 50)])
  }
  const disc = P.circle(bx, by, 5.25)
  const pieces = [
    ...rays,
    P.felt('c2', P.circle(cx, cy, 4.4), { part: 'K', stitch: false }),
    P.moat(disc, 1),
    P.felt('c3', disc, { part: 'A', stitch: false }),
    P.thread(arms, { w: 0.85, role: 'edge', part: 'A' }),
  ]
  return compose(restoreParts(pieces, icon), icon)
}
