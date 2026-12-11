// skeuo / volcano: a brown rock cone with a flat crater glowing orange, a glossy lava stream running down the right
// slope, and a puff of grey smoke rising above with two sparks. The generated drawing was an ivory triangle with red
// blobs on top that read as candles.
import { parsePath } from '../../kernel/geom.mjs'
import * as F from '../../styles/_skeuo-field.mjs'
import { Out, piece, castShadow, contact, v } from '../../styles/_skeuo-paint.mjs'

const R = 1.6
const shape = d => F.exact(F.region(parsePath(d).map(s => s.pts), R), R)
const rod = (d, w) => F.exact(F.strokes(parsePath(d), w, R), R)
const dot = (x, y, r) => F.exact(F.strokes([{ pts: [[x, y]] }], 2 * r, R), R)
const join = (...G) => G.reduce((a, b) => F.union(a, b), F.field(R))

const ROCK = { c: '#7A5240', ink: '#2E1A10', f: 'satin' }
const LAVA = { c: '#F2541B', ink: '#6E1A06', f: 'gloss' }
const GLOW = { c: '#FFB020', ink: '#7A4A06', f: 'gloss' }
const SMOKE = { c: '#C9C4C0', ink: '#4A4440', f: 'cloud' }

const CONE = 'M2.1 21.5A.8 .8 0 0 1 1.4 20.3L8.4 8.7Q8.9 7.9 9.8 7.9H14.2Q15.1 7.9 15.6 8.7L22.6 20.3A.8 .8 0 0 1 21.9 21.5Z'
const MOUTH = 'M9.4 8.6Q9.6 7.5 12 7.5T14.6 8.6Q14.4 9.6 12 9.6T9.4 8.6Z'

export default function render() {
  const out = new Out()
  const cone = shape(CONE)
  const mouth = shape(MOUTH)
  const lava = join(
    rod('M13.2 8.9C13.9 10.6 15.2 11.6 14.8 13.4S14.9 16.6 16.4 18.2 17.2 20.4 17.4 21.1', 2),
    rod('M10.4 9.2C10 10.2 9.6 10.7 9.7 11.9', 1.25),
    shape('M15.2 21.5C15.6 20.2 16.6 19.6 17.4 19.8S19.2 20.9 19.4 21.5Z'))
  F.intersect(lava, F.offset(F.copy(cone), 0.05))
  const lavaX = F.exact(lava, R)
  const smoke = join(dot(9.4, 4.6, 1.9), dot(12.6, 3.3, 2.5), dot(15.9, 4.4, 1.85), shape('M9.4 4.6H15.9V6.3H9.4Z'))
  out.cls = 'wm-shadow'
  castShadow(out, cone, cone)
  out.cls = 'wm-k'
  piece(out, cone, 'c1', ROCK)
  // the crater: a lit lip around a glowing pool
  contact(out, mouth, cone, 0.35, 0.4)
  piece(out, mouth, 'c2', LAVA, { thin: true, noSpec: true })
  out.fill(F.offset(F.copy(mouth), 0.45), v('c3', GLOW.c), 0.95)
  // the lava stream down the slope
  contact(out, lavaX, cone, 0.4, 0.35)
  piece(out, lavaX, 'c2', LAVA, { thin: true })
  out.fill(F.offset(F.copy(lavaX), 0.5), v('c3', GLOW.c), 0.7)
  // smoke and sparks rise from the crater
  out.cls = 'wm-a'
  piece(out, smoke, 'tint', SMOKE)
  out.cls = 'wm-deco'
  out.fill(join(dot(6.6, 7.4, 0.55), dot(19.1, 2.4, 0.5), dot(18, 7.6, 0.45)), v('c3', GLOW.c), 1, { dp: 2, tol: 0.03 })
  return out.nodes
}
