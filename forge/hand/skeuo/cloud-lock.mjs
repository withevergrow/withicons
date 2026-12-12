// skeuo / cloud-lock: a light porcelain-white cloud with a gold padlock badge at its lower right, set apart by a clear
// gap cut out of the cloud. The generated drawing was a heavy brushed-steel cloud with a red padlock merged into it.
import { parsePath } from '../../kernel/geom.mjs'
import * as F from '../../styles/_skeuo-field.mjs'
import { Out, piece, castShadow, contact, v } from '../../styles/_skeuo-paint.mjs'

const R = 1.6
const shape = d => F.exact(F.region(parsePath(d).map(s => s.pts), R), R)
const rod = (d, w) => F.exact(F.strokes(parsePath(d), w, R), R)
const join = (...G) => G.reduce((a, b) => F.union(a, b), F.field(R))

const CLOUD = { c: '#E7EEF7', ink: '#4A5666', f: 'cloud' }
const GOLD = { c: '#E7B33F', ink: '#7C5610', f: 'gold' }
const STEEL = { c: '#BFC7D0', ink: '#4E5864', f: 'metal' }

const CLOUD_D = 'M6 17.5A4.5 4.5 0 0 1 5.25 8.55A6.75 6.75 0 0 1 18 7.6A5 5 0 0 1 19 17.4L18.5 17.5Z'
const BODY_D = 'M15 15H21.5A1.5 1.5 0 0 1 23 16.5V21A1.5 1.5 0 0 1 21.5 22.5H15A1.5 1.5 0 0 1 13.5 21V16.5A1.5 1.5 0 0 1 15 15Z'
const SHACKLE_D = 'M15.85 15.25V13.25A2.4 2.4 0 0 1 20.65 13.25V15.25'

export default function render() {
  const out = new Out()
  const body = shape(BODY_D)
  const shackle = rod(SHACKLE_D, 1.5)
  const lock = join(F.copy(body), F.copy(shackle))
  // the cloud, with a 1u moat around the padlock so the two never touch
  const cloud = F.exact(F.subtract(shape(CLOUD_D), F.offset(F.copy(lock), -1.1)), R)
  out.cls = 'wm-shadow'
  castShadow(out, cloud, cloud)
  out.cls = 'wm-k'
  piece(out, cloud, 'c1', CLOUD)
  out.cls = 'wm-shadow'
  castShadow(out, lock, lock, 0.9)
  // the padlock badge: steel shackle behind a gold body with a keyhole
  out.cls = 'wm-a'
  piece(out, shackle, 'c4', STEEL, { thin: true })
  out.cls = 'wm-s'
  contact(out, body, shackle, 0.4, 0.3)
  piece(out, body, 'c3', GOLD)
  const hole = join(F.strokes([{ pts: [[18.25, 18]] }], 1.4, R), F.strokes([{ pts: [[18.25, 18.2], [18.25, 20.4]] }], 0.75, R))
  out.fill(hole, v('ink', GOLD.ink), 0.9, { dp: 2, tol: 0.03 })
  return out.nodes
}
