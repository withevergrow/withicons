// forge/hand/brutal/glasses.mjs — round spectacles from the front: sky lenses with a glint, a pink frame and folded arms.
import { P, both, C, draw } from '../../styles/_brutal-hand-3.mjs'

const lens = x => [{ s: C(x, 13.6, 5), c: 'P' }, { s: C(x, 13.6, 3.3), c: 'T', in: true, o: 1 }, { t: P(`M${x - 1.8} 13.4L${x + 0.4} 11.2`), w: 0.9, c: 'W', bare: true }]
export default () => draw('PTW', [
  { t: both(P('M2.6 12L4.4 6')), w: 3.2, c: 'P' },
  { t: P('M9.4 13C10.4 10.8 13.6 10.8 14.6 13'), w: 3.2, c: 'P' },
  ...lens(6.6), ...lens(17.4),
], { w: 1.2 })
