// skeuo / nutcracker: an upright toy soldier: a tall black shako with a gold band and badge, a peach face with a white
// beard and hinged jaw slot, a glossy red coat with gold epaulettes, buttons and belt, and black legs and boots.
// The generated drawing stacked purple slabs that never read as a figure.
import { parsePath } from '../../kernel/geom.mjs'
import * as F from '../../styles/_skeuo-field.mjs'
import { Out, piece, castShadow, contact, farBand, litBand, v } from '../../styles/_skeuo-paint.mjs'

const R = 1.6
const shape = d => F.exact(F.region(parsePath(d).map(s => s.pts), R), R)
const rod = (d, w) => F.exact(F.strokes(parsePath(d), w, R), R)
const dot = (x, y, r) => F.exact(F.strokes([{ pts: [[x, y]] }], 2 * r, R), R)
const join = (...G) => G.reduce((a, b) => F.union(a, b), F.field(R))

const RED = { c: '#C8102E', ink: '#5A0715', f: 'gloss' }
const BLACK = { c: '#1C1C28', ink: '#05050A', f: 'gloss' }
const GOLD = { c: '#E2B13C', ink: '#7C5610', f: 'gold' }
const SKIN = { c: '#F2D2B6', ink: '#8A5A3A', f: 'satin' }
const BEARD = { c: '#F6F3EC', ink: '#6A6255', f: 'card' }
const HAT = 'M8.7 7.4V3.4C8.7 2.6 9.3 2 10.1 2H13.9C14.7 2 15.3 2.6 15.3 3.4V7.4Z'
const BRIM = 'M8.1 6.7H15.9A0.6 0.6 0 0 1 15.9 8.3H8.1A0.6 0.6 0 0 1 8.1 6.7Z'
const FACE = 'M9.1 8H14.9V11.2C14.9 12 14.3 12.4 13.6 12.4H10.4C9.7 12.4 9.1 12 9.1 11.2Z'
const BEARDD = 'M8.9 10.2H10.2C10.4 11 11 11.4 12 11.4S13.6 11 13.8 10.2H15.1C15.1 12.2 13.9 13.3 12 13.3S8.9 12.2 8.9 10.2Z'
const COAT = 'M8.4 12.6H15.6C16.4 12.6 16.9 13.1 16.9 13.9V18.4H7.1V13.9C7.1 13.1 7.6 12.6 8.4 12.6Z'
const BELT = 'M7.1 15.9H16.9V17H7.1Z'

export default function render() {
  const out = new Out()
  const hat = shape(HAT), brim = shape(BRIM), badge = dot(12, 4.6, 1.05)
  const face = shape(FACE), beard = shape(BEARDD)
  const coat = shape(COAT), arms = join(rod('M7.4 13.6L6.4 17.6', 1.9), rod('M16.6 13.6L17.6 17.6', 1.9))
  const hands = join(dot(6.3, 18, 0.95), dot(17.7, 18, 0.95))
  const legs = join(rod('M10.3 18.2V20.6', 2.3), rod('M13.7 18.2V20.6', 2.3))
  const boots = join(shape('M8.6 19.8H11.9V21.8H8.6Z'), shape('M12.1 19.8H15.4V21.8H12.1Z'))
  const belt = F.intersect(shape(BELT), F.copy(coat))
  const epaul = join(dot(8.1, 13.3, 1.15), dot(15.9, 13.3, 1.15))
  const all = join(F.copy(hat), F.copy(brim), F.copy(face), F.copy(beard), F.copy(coat), F.copy(arms), F.copy(hands), F.copy(legs), F.copy(boots))
  out.cls = 'wm-shadow'
  castShadow(out, all, all)
  out.cls = 'wm-k'
  piece(out, join(legs, boots), 'c2', BLACK, { thin: true })
  piece(out, arms, 'c1', RED, { thin: true })
  piece(out, hands, 'c4', SKIN, { thin: true })
  contact(out, coat, join(F.copy(arms), F.copy(legs)), 0.5, 0.35)
  piece(out, coat, 'c1', RED)
  out.fill(belt, v('c2', BLACK.c), 1, { dp: 2, tol: 0.035 })
  piece(out, join(epaul, dot(12, 16.45, 0.7), dot(12, 13.6, 0.5), dot(12, 15, 0.5)), 'c3', GOLD, { thin: true })
  piece(out, face, 'c4', SKIN)
  // eyes and rosy cheeks
  for (const x of [10.7, 13.3]) out.fill(dot(x, 9.3, 0.5), v('ink', '#1A0A0A'), 1)
  piece(out, beard, 'tint', BEARD, { thin: true })
  // the hinged jaw: a dark slot under the moustache
  out.fill(shape('M10.6 11.8H13.4V12.5H10.6Z'), v('ink', '#1A0A0A'), 0.85)
  piece(out, shape('M10.2 10.5C10.8 9.9 11.5 10 12 10.5C12.5 10 13.2 9.9 13.8 10.5C13.2 11.2 12.5 11.2 12 10.9C11.5 11.2 10.8 11.2 10.2 10.5Z'), 'tint', BEARD, { thin: true })
  contact(out, hat, face, 0.5, 0.35)
  piece(out, hat, 'c2', BLACK)
  piece(out, join(brim, badge), 'c3', GOLD, { thin: true })
  return out.nodes
}
