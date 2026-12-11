// forge/hand/plush/avatar-dino.mjs: a mint dino in profile, head and long neck rising from the bottom-left, a row of
// sunflower back spikes, a cream throat panel, a knot eye with a shine, a nostril and an embroidered smile.
import { ctxOf, restoreParts } from '../../styles/_plush-render.mjs'
import { compose } from '../../styles/_plush-compose.mjs'
const SOFT = { stitch: false, out: 0.5 }

const BODY = 'M3.25 21.75 C3.25 15.5 4.5 10.75 8 7.5 C10 5.6 12.75 4.5 15.5 4.6 C18.9 4.75 21 6.9 21 9.75 C21 12.6 18.9 14.25 16 14.25 C14.2 14.25 13 15.1 12.75 16.75 L12.75 21.75 Z'

export default function render(icon) {
  const P = ctxOf(icon)
  const spike = (x, y, deg) => P.rot(P.poly([[x - 1.6, y + 0.6], [x, y - 2.4], [x + 1.6, y + 0.6]], [0.4, 0.6, 0.4]), deg, x, y)
  const body = P.path(BODY)
  const pieces = [
    P.felt('c2', P.unite(spike(3.9, 16.5, -80), spike(5.1, 11.6, -60), spike(7.6, 7.9, -42), spike(11.4, 5.1, -20)), { part: 'K', ...SOFT }),
    P.felt('c4', P.round(body, 0.9), { part: 'K' }),
    P.flat('tint', P.clip(P.grow(P.path('M12.75 15.5 C10.5 17 9.75 19.5 9.75 22 L12.75 22 Z'), 0), P.shrink(body, 0.9)), { part: 'K', op: 0.9 }),
    P.knot(15.75, 8.5, 1.05, 'ink', { part: 'K' }),
    P.knot(16.1, 8.1, 0.33, 'shine', { part: 'K', op: 0.95 }),
    P.knot(19.75, 8.4, 0.45, 'ink', { part: 'K', op: 0.85 }),
    P.thread('M20.4 11.6 C19.1 12.4 17.6 12.4 16.4 11.7', { w: 0.7, part: 'K' }),
    P.knot(15.1, 11.2, 0.75, 'accent', { part: 'K', op: 0.8 }),
  ]
  return compose(restoreParts(pieces, icon), icon)
}
