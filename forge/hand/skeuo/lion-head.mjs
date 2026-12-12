// skeuo / lion-head: a lion's face, front on: a golden face disc set in a darker spiky mane with round ears, simple dark
// eyes, a broad nose over a white muzzle and a small chin. The generated purple face blended mane and face together.
import { parsePath } from '../../kernel/geom.mjs'
import * as F from '../../styles/_skeuo-field.mjs'
import { Out, piece, castShadow, contact, farBand, litBand, v } from '../../styles/_skeuo-paint.mjs'

const R = 1.6
const shape = d => F.exact(F.region(parsePath(d).map(s => s.pts), R), R)
const rod = (d, w) => F.exact(F.strokes(parsePath(d), w, R), R)
const dot = (x, y, r) => F.exact(F.strokes([{ pts: [[x, y]] }], 2 * r, R), R)
const join = (...G) => G.reduce((a, b) => F.union(a, b), F.field(R))

const n = x => +x.toFixed(2)
const MANE = { c: '#C2541C', ink: '#5C1E06', f: 'satin' }
const FACE = { c: '#F5B83A', ink: '#7A4E06', f: 'satin' }
const MUZ = { c: '#FFF6E4', ink: '#6A5A40', f: 'satin' }
const NOSE = { c: '#4A2416', ink: '#120804', f: 'gloss' }
// the mane: a 14-point star with rounded tips
const star = (cx, cy, r0, r1, k) => {
  let d = ''
  for (let i = 0; i < 2 * k; i++) {
    const a = Math.PI * i / k - Math.PI / 2, r = i % 2 ? r0 : r1
    d += (i ? 'L' : 'M') + n(cx + r * Math.cos(a)) + ' ' + n(cy + r * Math.sin(a))
  }
  return d + 'Z'
}

export default function render() {
  const out = new Out()
  const mane = join(shape(star(12, 12.2, 8.2, 10.6, 14)), dot(12, 12.2, 8.6))
  const ears = join(dot(7.6, 6.6, 1.7), dot(16.4, 6.6, 1.7))
  const face = shape('M12 5.6C16 5.6 18.4 8.4 18.2 12C18 15.6 15.6 18.8 12 18.8S6 15.6 5.8 12C5.6 8.4 8 5.6 12 5.6Z')
  const muzzle = join(dot(10.5, 15.3, 1.75), dot(13.5, 15.3, 1.75))
  const nose = shape('M10.6 12.6H13.4C13.9 12.6 14.1 13.1 13.8 13.5L12.6 14.6C12.3 14.9 11.7 14.9 11.4 14.6L10.2 13.5C9.9 13.1 10.1 12.6 10.6 12.6Z')
  out.cls = 'wm-shadow'
  castShadow(out, mane, mane)
  out.cls = 'wm-k'
  piece(out, mane, 'c1', MANE)
  contact(out, face, mane, 0.6, 0.35)
  piece(out, join(F.copy(face), F.copy(ears)), 'c2', FACE, { noHot: true })
  // inner ears
  out.fill(join(dot(7.7, 6.8, 0.8), dot(16.3, 6.8, 0.8)), v('c1', MANE.c), 0.75)
  piece(out, muzzle, 'c3', MUZ, { thin: true })
  out.fill(join(dot(9.9, 15.4, 0.22), dot(10.9, 15.9, 0.22), dot(13.1, 15.9, 0.22), dot(14.1, 15.4, 0.22)), v('ink', '#2A0806'), 0.5)
  out.fill(rod('M12 14.6V16.2', 0.4), v('ink', '#2A0806'), 0.55)
  piece(out, nose, 'c4', NOSE, { thin: true })
  out.cls = 'wm-a'
  for (const x of [9.4, 14.6]) {
    out.fill(dot(x, 10.4, 0.9), v('c4', NOSE.c), 1)
    out.fill(dot(x - 0.28, 10.1, 0.3), v('shine', '#FFFFFF'), 0.95)
  }
  return out.nodes
}
