// skeuo / hand-grab: a gripping fist in a warm satin skin: four curled fingers side by side, each with its own lit
// knuckle and a fold line, a thumb wrapped across the front and a glossy blue cuff at the wrist. The generated drawing
// was a blue lumpy mitten.
import { parsePath } from '../../kernel/geom.mjs'
import * as F from '../../styles/_skeuo-field.mjs'
import { Out, piece, castShadow, contact, v } from '../../styles/_skeuo-paint.mjs'

const R = 1.6
const shape = d => F.exact(F.region(parsePath(d).map(s => s.pts), R), R)
const rod = (d, w) => F.exact(F.strokes(parsePath(d), w, R), R)
const join = (...G) => G.reduce((a, b) => F.union(a, b), F.field(R))
const f = x => +x.toFixed(2)
// a rounded finger block: x0..x1, top y0 to y1, corner radius r
const blk = (x0, x1, y0, y1, r) => `M${f(x0 + r)} ${y0}H${f(x1 - r)}A${r} ${r} 0 0 1 ${x1} ${f(y0 + r)}V${f(y1 - r)}A${r} ${r} 0 0 1 ${f(x1 - r)} ${y1}H${f(x0 + r)}A${r} ${r} 0 0 1 ${x0} ${f(y1 - r)}V${f(y0 + r)}A${r} ${r} 0 0 1 ${f(x0 + r)} ${y0}Z`

const SKIN = { c: '#EEBF98', ink: '#6E3F22', f: 'skin' }
const CUFF = { c: '#3F7FE0', ink: '#0F2F6E', f: 'gloss' }
const FINGERS = [[5, 8.5, 6.4], [8.7, 12.2, 5.2], [12.4, 15.9, 5.8], [16.1, 19.2, 7.4]]
const PALM = 'M5.4 10.5H19V15.6C19 18.4 16.8 19.8 14 19.8H10.2C7.4 19.8 5.4 18.2 5.4 15.6Z'
const THUMB = 'M4.6 11.6C4.4 14 5.8 15.4 8.2 15.4L12.6 14.9'
const CUFFP = 'M7.4 18.8H17.2C17.8 18.8 18.2 19.2 18.2 19.8V22.4H6.4V19.8C6.4 19.2 6.8 18.8 7.4 18.8Z'

export default function render() {
  const out = new Out()
  const skin = { shadePaint: v('shadow', '#A9714C'), noHot: true }
  const fingers = FINGERS.map(([x0, x1, y0]) => shape(blk(x0, x1, y0, 13.4, 1.65)))
  const palm = shape(PALM), thumb = rod(THUMB, 2.9), cuff = shape(CUFFP)
  const all = join(F.copy(palm), F.copy(thumb), F.copy(cuff), ...fingers.map(F.copy))
  out.cls = 'wm-shadow'
  castShadow(out, all, all)
  out.cls = 'wm-k'
  piece(out, palm, 'c1', SKIN, skin)
  // fingers left to right: each lies on the palm and on its neighbour
  fingers.forEach((g, i) => {
    contact(out, g, palm, 0.45, 0.3)
    piece(out, g, 'c1', SKIN, skin)
    // the fold of the curled finger, a debossed crease
    const [x0, x1] = FINGERS[i]
    out.fill(rod(`M${f(x0 + 0.9)} 10.6Q${f((x0 + x1) / 2)} 11.3 ${f(x1 - 0.9)} 10.6`, 0.38), v('shadow', '#A9714C'), 0.6)
  })
  contact(out, thumb, join(F.copy(palm), ...fingers.map(F.copy)), 0.5, 0.35)
  piece(out, thumb, 'c1', SKIN, skin)
  out.fill(rod('M11.6 14.1L12.4 14.9', 0.32), v('shadow', '#A9714C'), 0.5)
  contact(out, cuff, palm, 0.5, 0.3)
  piece(out, cuff, 'c2', CUFF)
  return out.nodes
}
