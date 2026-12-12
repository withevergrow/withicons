// forge/hand/pastel/gold-ingot.mjs — a pyramid of three butter-gold ingots (two below, one on top), each a soft
// trapezoid with a pale-gold top face, and an ink stamp on the top bar; the generated drawing was a blue-grey slab with
// X marks that read as scratched metal, not gold.
import * as P from '../../styles/_pastel-prim.mjs'
import { entriesOf } from '../../styles/_pastel-compose.mjs'
import { HUES, swatch, paintEntries } from '../../styles/_pastel-paint.mjs'

const hx = h => [1, 3, 5].map(i => parseInt(h.slice(i, i + 2), 16))
const mix = (a, b, t) => '#' + hx(a).map((c, i) => Math.round(c + (hx(b)[i] - c) * t).toString(16).padStart(2, '0')).join('').toUpperCase()

// an ingot: front trapezoid from (x0..x1, bottom y1) up to the top face (inset k, height h), and the top face band
function ingot(x0, x1, y0, y1, k, t) {
  const bar = P.poly([[x0, y1], [x1, y1], [x1 - k, y0], [x0 + k, y0]], [1, 1, 1.1, 1.1])
  const top = P.poly([[x0 + k - 0.25, y0 + t], [x1 - k + 0.25, y0 + t], [x1 - k - 0.9, y0 + 0.01], [x0 + k + 0.9, y0 + 0.01]], [0.4, 0.4, 0.6, 0.6])
  return { bar, top }
}

export default function render(icon) {
  const a = ingot(1.75, 11.5, 13.75, 21.25, 1.75, 2.5)
  const b = ingot(12.5, 22.25, 13.75, 21.25, 1.75, 2.5)
  const c = ingot(7.1, 16.9, 4.5, 12, 1.75, 2.5)
  const E = entriesOf([
    ['butter@K', a.bar, b.bar, c.bar],
    ['paper.flat@K', a.top, b.top, c.top],
    ['ink@K', P.rr(10.25, 8.5, 13.75, 10.25, 0.6)],
  ], icon)
  for (const e of E) if (e.mode !== 'ink') e.rim = 0.8
  return paintEntries(E, {
    hues: {
      butter: { ...swatch('#FFD66E', '#E5A93A', '#9A6A14'), rim: '#E8B04A' },
      paper: { ...swatch('#FFF1C4', '#E5B550', '#9A6A14'), rim: '#EDC266' },
    },
    glint: true,
  })
}
