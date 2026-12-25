// forge/hand/brutal/poinsettia.mjs — a poinsettia: five red bracts over green leaves, a smaller pink whorl and gold buds.
import { P, rot, C, join, draw } from '../../styles/_brutal-hand-3.mjs'

const leaf = (r, w) => P(`M12 12C${12 - w} ${12 - r * 0.35} ${12 - w} ${12 - r * 0.6} 12 ${12 - r}C${12 + w} ${12 - r * 0.6} ${12 + w} ${12 - r * 0.35} 12 12Z`)
export default () => draw('RGPY', [
  ...[36, 108, 180, 252, 324].map(a => ({ s: rot(leaf(10.2, 4.6), a), c: 'G' })),
  ...[72, 144, 216, 288, 0].map(a => ({ s: rot(leaf(10.6, 5), a), c: 'R' })),
  ...[36, 108, 180, 252, 324].map(a => ({ s: rot(leaf(5.8, 3.4), a), c: 'P' })),
  { s: join(C(12, 10.9, 1.3), C(11, 12.7, 1.3), C(13, 12.7, 1.3)), c: 'Y' },
], { w: 1.15 })
