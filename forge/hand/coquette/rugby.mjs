// forge/hand/coquette/rugby.mjs — a blush rugby ball on the diagonal, pointed at both ends, with two ribbon-red end stripes and a cream lace seam crossed by three wine stitches, a gold sparkle; replaces an oval with one stripe and a bow on the tip that read as a seed.
import { KIT as k } from '../../styles/_coquette-render.mjs'
import { paint } from '../../styles/_coquette-paint.mjs'

// a lens between (4,20) and (20,4): half-width w(t) = W sin(pi t)^0.8
function ball() {
  const pts = [], L = Math.hypot(16, 16), ux = 16 / L, uy = -16 / L, nx = -uy, ny = ux
  for (let s = 0; s < 2; s++) for (let i = 0; i <= 40; i++) {
    const t = s ? 1 - i / 40 : i / 40, w = 5.9 * Math.pow(Math.sin(Math.PI * t), 0.8) * (s ? -1 : 1)
    pts.push([4 + ux * L * t + nx * w, 20 + uy * L * t + ny * w])
  }
  return k.poly(pts, 1)
}

export default function render() {
  const b = ball(), inner = k.inset(b, 0.55)
  const band = (x, y) => k.inter(k.union(k.seg(x - 5, y - 5, x + 5, y + 5, 1.3)), inner)
  return paint([[
    k.body(b),
    k.fill(k.union(band(7.6, 16.4), band(16.4, 7.6)), 'c3', { plate: 'A' }),
    k.fill(k.tube('M10 14 L14 10', 1.3), 'c4'),
    k.ink('M10 14 L14 10 M10.6 12.2 L11.8 13.4 M11.4 11.4 L12.6 12.6 M12.2 10.6 L13.4 11.8', 0.5),
    k.sparkle(19.2, 18.6, 1.9),
  ]].flat(Infinity).filter(Boolean))
}
