// skeuo / heater: a grey steel column radiator: four rounded fins tied by two pipes, standing on two small feet, with
// three wavy red-orange heat lines rising above it. The generated wood block with squiggles read as a toaster.
import { parsePath } from '../../kernel/geom.mjs'
import * as F from '../../styles/_skeuo-field.mjs'
import { Out, piece, castShadow, contact, farBand, litBand, v } from '../../styles/_skeuo-paint.mjs'

const R = 1.6
const shape = d => F.exact(F.region(parsePath(d).map(s => s.pts), R), R)
const rod = (d, w) => F.exact(F.strokes(parsePath(d), w, R), R)
const dot = (x, y, r) => F.exact(F.strokes([{ pts: [[x, y]] }], 2 * r, R), R)
const join = (...G) => G.reduce((a, b) => F.union(a, b), F.field(R))

const STEEL = { c: '#C4CBD3', ink: '#4E5864', f: 'metal' }
const PIPE = { c: '#9AA3AE', ink: '#3A424D', f: 'metal' }
const HEAT = { c: '#F26B2E', ink: '#7A2412', f: 'gloss' }
const FINS = [0, 1, 2, 3].map(i => 3.6 + 4.4 * i)
const fin = x => `M${x + 1.6} 8.6A1.6 1.6 0 0 1 ${+(x + 3.2).toFixed(2)} 10.2V18.4A1.6 1.6 0 0 1 ${x + 1.6} 20A1.6 1.6 0 0 1 ${x} 18.4V10.2A1.6 1.6 0 0 1 ${x + 1.6} 8.6Z`
const WAVES = ['M7.4 7C6.4 5.9 8.4 4.9 7.4 3.8C6.9 3.2 7.1 2.7 7.4 2.3', 'M12 7C11 5.9 13 4.9 12 3.8C11.5 3.2 11.7 2.7 12 2.3', 'M16.6 7C15.6 5.9 17.6 4.9 16.6 3.8C16.1 3.2 16.3 2.7 16.6 2.3']

export default function render() {
  const out = new Out()
  const fins = FINS.map(x => shape(fin(x)))
  const pipes = join(rod('M3 11H21', 1.3), rod('M3 17.6H21', 1.3))
  const feet = join(rod('M5.2 20V21.4', 1.3), rod('M18.8 20V21.4', 1.3))
  const heat = join(...WAVES.map(d => rod(d, 1.5)))
  const body = join(F.copy(pipes), F.copy(feet), ...fins.map(F.copy))
  out.cls = 'wm-shadow'
  castShadow(out, body, body)
  out.cls = 'wm-k'
  piece(out, feet, 'c2', PIPE, { thin: true })
  piece(out, pipes, 'c2', PIPE, { thin: true })
  for (const f of fins) { contact(out, f, pipes, 0.45, 0.35); piece(out, f, 'c1', STEEL) }
  out.cls = 'wm-s'
  piece(out, heat, 'c3', HEAT, { thin: true, noHot: true })
  return out.nodes
}
