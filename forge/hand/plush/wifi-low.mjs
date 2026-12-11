// forge/hand/plush/wifi-low.mjs: wifi at low strength on the wifi keylines: the tomato dot and the inner sunflower arc
// sewn as felt, the middle and outer arcs left as empty ghost channels (flat sky at low opacity) so the full fan still shows.
import { ctxOf, restoreParts } from '../../styles/_plush-render.mjs'
import { compose } from '../../styles/_plush-compose.mjs'

export default function render(icon) {
  const P = ctxOf(icon)
  const ghost = (r, a0, a1) => P.flat('c3', P.arc(12, 19.75, r, a0, a1, 2.6), { part: 'K', op: 0.3 })
  return compose(restoreParts([
    ghost(12, -137, -43),
    ghost(8, -135, -45),
    P.arcTube('c2', 12, 19.75, 4, -130, -50, 2.6, { part: 'K', stitch: false }),
    P.felt('c1', P.circle(12, 19.5, 1.9), { part: 'K', stitch: false, out: 0.5 }),
  ], icon), icon)
}
