// forge/hand/plush/person-swimming.mjs: a front-crawl swimmer: a sunflower capped head, a tomato body lying on the water
// and one tomato arm reaching over in a high arc, above two clear sky wave tubes.
import { ctxOf, restoreParts } from '../../styles/_plush-render.mjs'
import { compose } from '../../styles/_plush-compose.mjs'

const wave = (y, x0 = 2.5, x1 = 21.5, a = 0.9) => Array.from({ length: 25 }, (_, i) => { const x = x0 + (x1 - x0) * i / 24; return [x, y + a * Math.sin((x - x0) / 9.5 * 2 * Math.PI)] })

export default function render(icon) {
  const P = ctxOf(icon)
  return compose(restoreParts([
    P.tube('c1', [[3.25, 13.25], [8, 11.75], [13.5, 11.5]], 2.8, { part: 'K', stitch: false }),
    P.tube('c1', [[12.25, 11.25], [12.5, 6.75], [14.75, 4.5], [20, 5.75]], 2.3, { part: 'A', stitch: false, out: 0.5 }),
    P.felt('c2', P.circle(17.6, 11.5, 2.6), { part: 'K', stitch: false }),
    P.knot(18.8, 11.85, 0.55, 'ink', { part: 'K' }),
    P.tube('c3', wave(16.5, 2.5, 21.5, 0.65), 2.3, { part: 'K' }),
    P.tube('c3', wave(20.5, 2.5, 21.5, 0.65), 2.1, { part: 'K', stitch: false }),
  ], icon), icon)
}
