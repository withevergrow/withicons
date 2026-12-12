// skeuo / hand-helping: an open hand offered palm up, in the same warm satin skin and blue cuff as hand-grab: four
// separate fingers reaching right with lifted tips, a thumb raised above them, a palm crease and a glossy cuff at the
// wrist. The generated drawing was a flat teal lump that read as a sock.
import { parsePath } from '../../kernel/geom.mjs'
import * as F from '../../styles/_skeuo-field.mjs'
import { Out, piece, castShadow, contact, v } from '../../styles/_skeuo-paint.mjs'

const R = 1.6
const shape = d => F.exact(F.region(parsePath(d).map(s => s.pts), R), R)
const rod = (d, w) => F.exact(F.strokes(parsePath(d), w, R), R)
const join = (...G) => G.reduce((a, b) => F.union(a, b), F.field(R))

const SKIN = { c: '#EEBF98', ink: '#6E3F22', f: 'skin' }
const CUFF = { c: '#3F7FE0', ink: '#0F2F6E', f: 'gloss' }
const PALM = 'M5.4 12.6C7.8 11.8 10.8 11.9 13.2 12.4L14.4 19.8C11.4 20.8 7.8 20.6 5.4 19.6Z'
// fingers, far (index) to near (little): a gentle lift at the tip
const FINGERS = [
  ['M12.2 13.5H18.4C19.4 13.5 20.2 13.1 20.8 12.4', 2.4],
  ['M12.6 15.6H19.2C20.2 15.6 21 15.2 21.6 14.5', 2.4],
  ['M12.8 17.6H18.7C19.6 17.6 20.3 17.3 20.8 16.7', 2.3],
  ['M12.6 19.4H17.4C18.2 19.4 18.8 19.1 19.2 18.6', 2.1],
]
const THUMB = 'M8.4 13.4C9.6 11.6 11.2 10.4 13.4 9.8'
const CUFFP = 'M3.4 11.2H5.8C6.4 11.2 6.8 11.6 6.8 12.2V19.8C6.8 20.4 6.4 20.8 5.8 20.8H3.4C2.8 20.8 2.4 20.4 2.4 19.8V12.2C2.4 11.6 2.8 11.2 3.4 11.2Z'

export default function render() {
  const out = new Out()
  const skin = { shadePaint: v('shadow', '#A9714C'), noHot: true }
  const palm = shape(PALM), thumb = rod(THUMB, 2.5), cuff = shape(CUFFP)
  const fingers = FINGERS.map(([d, w]) => rod(d, w))
  const all = join(F.copy(palm), F.copy(thumb), F.copy(cuff), ...fingers.map(F.copy))
  out.cls = 'wm-shadow'
  castShadow(out, all, all)
  out.cls = 'wm-k'
  // palm and fingers are one lit piece; the fingers part along debossed grooves
  const hand = join(F.copy(palm), ...fingers)
  piece(out, hand, 'c1', SKIN, skin)
  out.fill(F.intersect(rod('M13.4 14.55H22M13.6 16.62H22M13.6 18.52H22', 0.5), F.offset(F.copy(hand), 0.1)), v('shadow', '#A9714C'), 0.9)
  // the palm crease
  out.fill(rod('M7.4 16.8C9 15.8 10.8 15.6 12.4 16', 0.4), v('shadow', '#A9714C'), 0.55)
  const under = hand
  contact(out, thumb, under, 0.5, 0.35)
  piece(out, thumb, 'c1', SKIN, skin)
  contact(out, cuff, palm, 0.5, 0.3)
  piece(out, cuff, 'c2', CUFF)
  return out.nodes
}
