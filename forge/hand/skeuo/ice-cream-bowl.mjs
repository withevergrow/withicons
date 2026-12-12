// skeuo / ice-cream-bowl: an ice-cream sundae: pink, mint and vanilla scoops heaped in a footed glass coupe, a pink drip
// running over the rim, choc chips in the mint and a glossy cherry on top. The generated drawing was a green dome in
// an orange bowl that read as a salad or a hat.
import { parsePath } from '../../kernel/geom.mjs'
import * as F from '../../styles/_skeuo-field.mjs'
import { Out, piece, castShadow, contact, v } from '../../styles/_skeuo-paint.mjs'

const R = 1.6
const shape = d => F.exact(F.region(parsePath(d).map(s => s.pts), R), R)
const rod = (d, w) => F.exact(F.strokes(parsePath(d), w, R), R)
const dot = (x, y, r) => F.exact(F.strokes([{ pts: [[x, y]] }], 2 * r, R), R)
const join = (...G) => G.reduce((a, b) => F.union(a, b), F.field(R))

const PINK = { c: '#F59AB4', ink: '#7A2E40', f: 'satin' }
const VANILLA = { c: '#FFF3D6', ink: '#6E5A30', f: 'satin' }
const MINT = { c: '#8FD9B6', ink: '#3D2A1E', f: 'satin' }
const GLASS = { c: '#AEDCF0', ink: '#2A6E9C', f: 'glass' }
const CHERRY = { c: '#E63946', ink: '#5E0A12', f: 'gloss' }

const BOWL = 'M3.25 13H20.75C20.6 16.2 17.3 18.1 12 18.1S3.4 16.2 3.25 13Z'
const FOOT = 'M11.1 17.6H12.9V19.9C14.9 20 16.5 20.5 16.5 21.6H7.5C7.5 20.5 9.1 20 11.1 19.9Z'

export default function render() {
  const out = new Out()
  // each scoop sits on a ruffled skirt where the scoop was pressed into the glass
  const skirt = (x0, n) => join(...Array.from({ length: n }, (_, i) => dot(x0 + i * 1.3, 12.45, 0.8)))
  const pink = join(dot(7.7, 11.1, 3.5), skirt(4.6, 5))
  const mint = join(dot(16.3, 11.1, 3.5), skirt(14.2, 5))
  const vanilla = dot(12, 7.9, 3.7)
  const bowl = shape(BOWL)
  const foot = shape(FOOT)
  const drip = join(rod('M6.4 13.2V15.1', 1.3), dot(6.4, 15.3, 0.85))
  const cherry = dot(12.9, 3.7, 1.55)
  const all = join(F.copy(bowl), F.copy(foot), F.copy(pink), F.copy(mint), F.copy(vanilla), F.copy(cherry))
  out.cls = 'wm-shadow'
  castShadow(out, all, all)
  // the scoops (they wobble together)
  out.cls = 'wm-a'
  piece(out, pink, 'c1', PINK)
  piece(out, mint, 'c3', MINT)
  out.fill(join(dot(16.6, 9.6, 0.38), dot(18.2, 11.2, 0.38), dot(16.4, 12, 0.34), dot(18.4, 9.2, 0.3)), v('ink', MINT.ink), 0.75, { dp: 2, tol: 0.03 })
  contact(out, vanilla, join(F.copy(pink), F.copy(mint)), 0.5, 0.3)
  piece(out, vanilla, 'c2', VANILLA)
  // the glass coupe on its stem and foot
  out.cls = 'wm-k'
  piece(out, foot, 'c4', GLASS)
  contact(out, bowl, foot, 0.4, 0.3)
  piece(out, bowl, 'c4', GLASS)
  // a pink drip over the rim and the cherry on top
  out.cls = 'wm-a'
  contact(out, drip, bowl, 0.3, 0.3)
  piece(out, drip, 'c1', PINK, { thin: true })
  out.fill(rod('M13.3 2.3C13.5 1.5 14.2 1 15.2 .9', 0.5), v('ink', '#3E2A12'), 0.85)
  contact(out, cherry, vanilla, 0.4, 0.35)
  piece(out, cherry, 'accent', CHERRY)
  return out.nodes
}
