// skeuo / pandal: a festive draped canopy: a tall peaked red roof with a gold finial, a gold festoon valance of hanging
// scallops, and red curtains tied back with gold cords at each side over a warm glowing doorway on a low wooden stage. The
// generated thin blue posts and grey garland read as a gazebo.
import { parsePath } from '../../kernel/geom.mjs'
import * as F from '../../styles/_skeuo-field.mjs'
import { Out, piece, castShadow, contact, farBand, litBand, v } from '../../styles/_skeuo-paint.mjs'

const R = 1.6
const shape = d => F.exact(F.region(parsePath(d).map(s => s.pts), R), R)
const rod = (d, w) => F.exact(F.strokes(parsePath(d), w, R), R)
const dot = (x, y, r) => F.exact(F.strokes([{ pts: [[x, y]] }], 2 * r, R), R)
const join = (...G) => G.reduce((a, b) => F.union(a, b), F.field(R))
const rr = (x0, x1, y0, y1, r) => `M${x0 + r} ${y0}H${x1 - r}A${r} ${r} 0 0 1 ${x1} ${y0 + r}V${y1 - r}A${r} ${r} 0 0 1 ${x1 - r} ${y1}` +
  `H${x0 + r}A${r} ${r} 0 0 1 ${x0} ${y1 - r}V${y0 + r}A${r} ${r} 0 0 1 ${x0 + r} ${y0}Z`

const n = x => +x.toFixed(2)
const mirror = d => d.replace(/(-?\d+(?:\.\d+)?) (-?\d+(?:\.\d+)?)/g, (m, x, y) => `${n(24 - +x)} ${y}`)
const ROOF = { c: '#C62828', ink: '#631414', f: 'satin' }
const GOLD = { c: '#FFC107', ink: '#7A5A06', f: 'gold' }
const DRAPE = { c: '#B71C1C', ink: '#4A0505', f: 'fabric' }
const GLOW = { c: '#FFF1C9', ink: '#7A5A20', f: 'card' }
const STAGE = { c: '#C68A52', ink: '#6E3F18', f: 'wood' }
const ROOFD = 'M11.2 3.2C11.6 2.8 12.4 2.8 12.8 3.2L21.4 9.6C21.9 10 21.6 10.8 21 10.8H3C2.4 10.8 2.1 10 2.6 9.6Z'
const VAL = 'M2.8 10.2H21.2V11.8H2.8Z'
const CURTAIN = 'M3.4 11.4L9.4 11.4C9.4 13.6 8.4 15 7.2 15.8C8.2 17 9 18.8 9.2 20.4L3.4 20.4Z'
const BACK = 'M5 11.4H19V20.4H5Z'

export default function render() {
  const out = new Out()
  const roof = shape(ROOFD)
  const scallops = join(shape(VAL), ...[3.9, 6.6, 9.3, 12, 14.7, 17.4, 20.1].map(x => dot(x, 12, 1.25)))
  const finial = join(dot(12, 2.4, 1), rod('M12 1.6V0.9', 0.5))
  const back = shape(BACK)
  const curtains = join(shape(CURTAIN), shape(mirror(CURTAIN)))
  const ties = join(rod('M3.4 15.8L7.6 15.8', 0.9), rod('M20.6 15.8L16.4 15.8', 0.9))
  const stage = shape('M2.4 20H21.6A0.6 0.6 0 0 1 22.2 20.6V21.2A0.6 0.6 0 0 1 21.6 21.8H2.4A0.6 0.6 0 0 1 1.8 21.2V20.6A0.6 0.6 0 0 1 2.4 20Z')
  const all = join(F.copy(roof), F.copy(scallops), F.copy(back), F.copy(stage), F.copy(finial))
  out.cls = 'wm-shadow'
  castShadow(out, all, all)
  out.cls = 'wm-k'
  piece(out, back, 'c3', GLOW, { noSpec: true })
  // a warm lamp glow deep inside
  out.fill(dot(12, 15.6, 2.6), v('c2', GOLD.c), 0.35)
  out.fill(dot(12, 15.6, 1.4), v('c2', GOLD.c), 0.5)
  piece(out, stage, 'accent', STAGE, { thin: true })
  out.cls = 'wm-a'
  contact(out, curtains, back, 0.6, 0.35)
  piece(out, curtains, 'c1', DRAPE)
  // the drape folds, gathered at the tie
  out.fill(F.intersect(rod('M5 11.8Q5.2 14 6.2 15.6M7.2 11.8Q7.2 13.6 7 15.2M19 11.8Q18.8 14 17.8 15.6M16.8 11.8Q16.8 13.6 17 15.2M5 16.2Q5 18.4 4.6 20.2M7 16.6Q7.6 18.4 7.8 20.2M19 16.2Q19 18.4 19.4 20.2M17 16.6Q16.4 18.4 16.2 20.2', 0.32), F.copy(curtains)), v('ink', DRAPE.ink), 0.45)
  piece(out, ties, 'c2', GOLD, { thin: true })
  out.cls = 'wm-k'
  contact(out, scallops, back, 0.6, 0.35)
  piece(out, scallops, 'c2', GOLD, { thin: true })
  contact(out, roof, scallops, 0.5, 0.3)
  piece(out, roof, 'c1', ROOF)
  // gold stripes radiating from the peak
  out.fill(F.intersect(rod('M12 3.6L8.4 10.4M12 3.6L15.6 10.4M12 3.6V10.4', 0.45), F.offset(F.copy(roof), 0.4)), v('c2', GOLD.c), 0.9)
  piece(out, finial, 'c2', GOLD, { thin: true })
  return out.nodes
}
