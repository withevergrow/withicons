// forge/hand/plush/loader-pinwheel.mjs: a toy pinwheel loader, four stuffed felt blades swirling round a cream button hub
// in tomato / sunflower / sky / mint, each blade a curled sail with clear gaps so the spin reads at 16px.
import { ctxOf, restoreParts } from '../../styles/_plush-render.mjs'
import { compose } from '../../styles/_plush-compose.mjs'
const SOFT = { stitch: false, out: 0.5 }

export default function render(icon) {
  const P = ctxOf(icon)
  const blade = P.round(P.path('M12.75 10.5 V1.75 C17.25 1.75 20.5 4.5 21.75 8.5 C19.5 7.25 17.25 7.5 15.5 9.5 Z'), 0.55)
  const roles = ['c1', 'c2', 'c3', 'c4']
  const pieces = [
    ...roles.map((r, i) => P.felt(r, P.rot(blade, i * 90, 12, 12), { part: 'K', stitch: false })),
    P.moat(P.circle(12, 12, 2.4), 0.6),
    ...P.button(12, 12, 2.4, 'tint', { part: 'K', n: 2 }),
  ]
  return compose(restoreParts(pieces, icon), icon)
}
