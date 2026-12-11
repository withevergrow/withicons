// forge/hand/gothic/filter-x.mjs — the clean sapphire glass funnel of filter in its stone frame (one leaded band, no
// inner mark), with a single ruby x badge in the bottom-right corner as the only "clear" sign.
import { G as g } from '../../styles/_gothic-kit.mjs'
import { paint } from '../../styles/_gothic-paint.mjs'

const FUNNEL = 'M3.64 3.2 L18.36 3.2 A1.1 1.1 0 0 1 19.2 5 L13.4 12.1 A1.5 1.5 0 0 0 13.05 13.04 V18.8 A0.6 0.6 0 0 1 12.72 19.34 L9.76 20.84 A0.6 0.6 0 0 1 8.95 20.3 V13.04 A1.5 1.5 0 0 0 8.6 12.1 L2.8 5 A1.1 1.1 0 0 1 3.64 3.2 Z'

export default function render() {
  const parts = [
    ...g.pane(g.path(FUNNEL), 'c2', { frame: 1.4, tracery: [[[1, 7.8], [22, 7.8]]] }),
    ...g.badge('x', 18.1, 18.1, 4, 'c1'),
  ]
  return paint(parts.flat(Infinity).filter(Boolean))
}
