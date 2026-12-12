// forge/hand/plush/bamboo.mjs: bamboo: two tall, slender mint stalks sewn from long segments joined at raised node
// bands, with pairs of slim leaves sprouting from the upper nodes, so it reads as bamboo and not bones or sausages.
import { ctxOf, restoreParts } from '../../styles/_plush-render.mjs'
import { compose } from '../../styles/_plush-compose.mjs'

export default function render(icon) {
  const P = ctxOf(icon)
  const seg = (x, y0, y1) => P.felt('c4', P.rr(x - 1.5, y0, x + 1.5, y1, 1), { part: 'K', stitch: false, out: 0.55 })
  const band = (x, y) => P.felt('c4', P.pill(x - 2.1, y - 0.75, x + 2.1, y + 0.75), { part: 'K', stitch: false, hi: false, out: 0.5 })
  const leaf = (ax, ay, bx, by) => P.felt('c4', P.lens(ax, ay, bx, by, 1.7), { part: 'K', stitch: false, out: 0.5, hiOp: 0.5 })
  return compose(restoreParts([
    leaf(9.5, 8.75, 3, 5.25), leaf(9.5, 8.75, 3.75, 10.75),
    leaf(15, 11.25, 21, 7.5), leaf(15, 11.25, 20.75, 13.5),
    seg(9, 2.5, 8.25), seg(9, 9.25, 15), seg(9, 16, 21.5),
    seg(15.5, 6.5, 11.75), seg(15.5, 12.75, 21.5),
    band(9, 8.75), band(9, 15.5), band(15.5, 12.25),
  ], icon), icon)
}
