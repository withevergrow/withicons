// forge/hand/coquette/surfboard.mjs — a blush surfboard on the diagonal, pointed nose and rounded tail, with a ribbon-red centre stripe, a rose fin at the tail and a rose wave curling beneath; replaces a thin slab with a bow on top that read as a bat or a pill.
import { KIT as k } from '../../styles/_coquette-render.mjs'
import { paint } from '../../styles/_coquette-paint.mjs'

// a board from the tail (4.6,19.4) to the nose (20,4), half-width w(t)
function board() {
  const x0 = 4.6, y0 = 19.4, x1 = 20, y1 = 4, L = Math.hypot(x1 - x0, y1 - y0), ux = (x1 - x0) / L, uy = (y1 - y0) / L, nx = -uy, ny = ux, pts = []
  for (let s = 0; s < 2; s++) for (let i = 0; i <= 40; i++) {
    const t = s ? 1 - i / 40 : i / 40, w = 3.4 * Math.pow(Math.sin(Math.PI * (0.14 + 0.86 * t)), 0.7) * (s ? -1 : 1)
    pts.push([x0 + ux * L * t + nx * w, y0 + uy * L * t + ny * w])
  }
  return k.poly(pts, 0.8)
}

export default function render() {
  const b = board()
  return paint([[
    k.rose(k.poly([[6.2, 19.4], [10.8, 17.4], [9.4, 22.4]], 0.7), { plate: 'K' }),
    k.fill(k.tube('M12 21.2 C13.8 19.4 15.8 19.2 17.2 20.2 C18.4 21 20 20.6 21.4 19', 1.2), 'c2'),
    k.body(b),
    k.fill(k.inter(k.seg(4.6, 19.4, 20, 4, 1.1), k.inset(b, 1.3)), 'c3', { plate: 'A' }),
    k.sparkle(19.4, 13.4, 1.8),
  ]].flat(Infinity).filter(Boolean))
}
