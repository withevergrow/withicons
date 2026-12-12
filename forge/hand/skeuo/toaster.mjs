// skeuo / toaster: a polished chrome toaster with two golden slices of toast popping out of its top slots, a red
// lever knob on the right side, a black browning dial and rubber feet. The generated drawing was an orange box with
// two green bumps that read as a frog or a lunchbox.
import { parsePath } from '../../kernel/geom.mjs'
import * as F from '../../styles/_skeuo-field.mjs'
import { Out, piece, castShadow, contact, v } from '../../styles/_skeuo-paint.mjs'

const R = 1.6
const shape = d => F.exact(F.region(parsePath(d).map(s => s.pts), R), R)
const rod = (d, w) => F.exact(F.strokes(parsePath(d), w, R), R)
const dot = (x, y, r) => F.exact(F.strokes([{ pts: [[x, y]] }], 2 * r, R), R)
const join = (...G) => G.reduce((a, b) => F.union(a, b), F.field(R))

const CHROME = { c: '#C9CED6', ink: '#3A424D', f: 'metal' }
const TOAST = { c: '#D9A35B', ink: '#7A4A16', f: 'card' }
const DARK = { c: '#2B2F36', ink: '#0E1013', f: 'rubber' }
const RED = { c: '#E03131', ink: '#6E140C', f: 'gloss' }

const slice = dx => `M${5.75 + dx} 12.5V7.6C${4.85 + dx} 7.3 ${4.55 + dx} 6.5 ${4.75 + dx} 5.75C${5.05 + dx} 4.6 ${6.3 + dx} 4 ${8 + dx} 4` +
  `S${10.95 + dx} 4.6 ${11.25 + dx} 5.75C${11.45 + dx} 6.5 ${11.15 + dx} 7.3 ${10.25 + dx} 7.6V12.5Z`
const BODY = 'M5.5 10.5H18.5A3 3 0 0 1 21.5 13.5V17.5A2 2 0 0 1 19.5 19.5H4.5A2 2 0 0 1 2.5 17.5V13.5A3 3 0 0 1 5.5 10.5Z'

export default function render() {
  const out = new Out()
  const body = shape(BODY)
  const bread = join(shape(slice(0)), shape(slice(8)))
  const knob = shape('M21 12.6H22.6A.8 .8 0 0 1 23.4 13.4V13.9A.8 .8 0 0 1 22.6 14.7H21Z')
  const feet = join(rod('M5 19.4V20.6', 1.5), rod('M19 19.4V20.6', 1.5))
  const dial = dot(18.25, 16.1, 1.15)
  const all = join(F.copy(body), F.copy(bread), F.copy(feet), F.copy(knob))
  out.cls = 'wm-shadow'
  castShadow(out, all, all)
  // the toast, popping up behind the body: crust round a lighter crumb
  out.cls = 'wm-a'
  piece(out, bread, 'c2', TOAST)
  out.fill(F.offset(F.copy(bread), 0.75), v('shine', '#FFFFFF'), 0.32)
  out.cls = 'wm-k'
  piece(out, feet, 'c3', DARK, { thin: true })
  contact(out, knob, body, 0.3, 0.3)
  piece(out, knob, 'accent', RED, { thin: true })
  piece(out, body, 'c1', CHROME)
  // slot lips along the top, where the slices drop in
  out.fill(join(rod('M5.6 10.95H10.4', 0.55), rod('M13.6 10.95H18.4', 0.55)), v('c3', DARK.c), 0.85)
  // the browning dial and a short lever track beside it
  out.fill(rod('M21 12.2V15.4', 0.5), v('c3', DARK.c), 0.7)
  contact(out, dial, body, 0.4, 0.35)
  piece(out, dial, 'c3', DARK, { thin: true })
  out.fill(rod('M18.25 15.25V15.9', 0.4), v('shine', '#FFFFFF'), 0.85)
  return out.nodes
}
