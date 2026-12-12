// forge/hand/bauhaus/citrus.mjs — citrus slice: an orange rind half disc, a cream pith ring and four yellow segments
// split by cream gaps; replaces a red half round with ink spokes that read as watermelon.
import { half, sector, circle } from '../../styles/_bauhaus-prim.mjs'
import { compose } from '../../styles/_bauhaus-compose.mjs'

export default function render(icon) {
  const cx = 12, cy = 7.5, r = 6.9
  const segs = [[3, 42], [48, 87], [93, 132], [138, 177]].map(([a, b]) => sector(cx, cy, r, a, b))
  return compose([
    ['c4', half(cx, cy, 9.75, 's')],
    ['tint', half(cx, cy, 8.25, 's')],
    ['c2', ...segs],
    ['tint', circle(cx, cy + 0.6, 0.9)],
  ], icon)
}
