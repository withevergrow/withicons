// forge/hand/plush/avatar-person-wheelchair.mjs: a person seated in a wheelchair, simplified to the avatar recipe: a skin
// head with a hair cap, one chunky clothing torso-and-leg panel, a short grey backrest, and a bold grey wheel ring with a
// three-spoke hub button. Skin/hair/clothing follow the people convention (c1/c2/c4), gear is accent.
import { ctxOf, restoreParts } from '../../styles/_plush-render.mjs'
import { compose } from '../../styles/_plush-compose.mjs'
import { recolor } from '../../styles/_plush-people.mjs'

export default function render(icon) {
  const P = ctxOf(icon)
  const skin = { part: 'K', shadeRole: 'shadow', shadeOp: 0.42, pinchOp: 0.3, hiRole: 'tint', hiOp: 0.7, threadOp: 0.4 }
  const cloth = { part: 'K', shadeRole: 'ink', pinchOp: 0.12 }
  const gear = { part: 'K', shadeRole: 'ink', pinchOp: 0.12, stitch: false }
  const head = P.circle(11.5, 4.9, 3.2)
  const hair = P.clip(P.circle(11.5, 4.9, 3.45), P.path('M7 0 H17 V4.2 C15.8 3.4 14.4 3.4 13.2 3.9 C12 4.4 10.4 3.6 9.2 4.3 L7 5 Z'))
  const body = P.fillet(P.unite(P.bar([[11.25, 10], [10.5, 13.5]], 5), P.bar([[10.5, 13.5], [15.5, 13.5], [17.25, 18.5]], 3.2)), 1)
  const spokes = [0, 120, 240].map(a => [P.pt(9.25, 16.5, 1, a - 90), P.pt(9.25, 16.5, 3.4, a - 90)])
  const nodes = compose(restoreParts([
    P.tube('accent', [[6.5, 8.5], [6.5, 13.75]], 2, gear),
    P.felt('accent', P.ring(9.25, 16.5, 5.25, 3.25), gear),
    P.thread(spokes, { w: 1.1, role: 'ink', op: 0.75, part: 'K' }),
    P.felt('c4', body, cloth),
    P.felt('c1', P.ellipse(18.25, 19.25, 1.9, 1.15), { ...skin, stitch: false, out: 0.5 }),
    P.felt('c1', head, { ...skin, stitch: false }),
    P.knot(10.4, 5.6, 0.45, 'ink', { part: 'K' }),
    P.knot(12.8, 5.6, 0.45, 'ink', { part: 'K' }),
    P.felt('c2', hair, { ...cloth, stitch: false, hiOp: 0.14 }),
    ...P.button(9.25, 16.5, 1.5, 'accent', { part: 'K', n: 2 }),
  ], icon), icon)
  // gear is steel grey here, not the scheme's bubblegum
  return recolor(JSON.parse(JSON.stringify(nodes).replace(/var\(--with-plush-accent, #FF8DB4\)/g, 'var(--with-plush-accent, #9AA6BD)')), icon)
}
