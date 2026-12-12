// forge/hand/gothic/ham.mjs: a glazed leg of ham: a ruby glass joint whose wide end is cut open to a rosy face ringed
// in cream fat, tapering to a stone shank bone with a knuckle (A); replaces the green leaf-patterned fruit/bomb.
import { G as g } from '../../styles/_gothic-kit.mjs'
import { paint } from '../../styles/_gothic-paint.mjs'

// a rotated ellipse (no transform attribute): centre, radii along the axis a (deg) and across it
const ell = (cx, cy, ra, rb, a) => {
  const c = Math.cos(a * Math.PI / 180), s = Math.sin(a * Math.PI / 180), pts = []
  for (let k = 0; k < 48; k++) { const t = k / 48 * Math.PI * 2, u = Math.cos(t) * ra, v = Math.sin(t) * rb; pts.push([+(cx + u * c - v * s).toFixed(2), +(cy + u * s + v * c).toFixed(2)]) }
  return g.poly(pts)
}

export default function render() {
  const body = g.path('M4.2 13.4 C5.2 9.6 9 6.6 12.6 6.8 C14 6.9 15 7.4 15.8 8.2 C16.6 9 17.1 10 17.2 11.4 C17.4 15 14.4 18.8 10.6 19.8 Z')
  const face = ell(7.4, 16.6, 3.1, 4.6, 45)
  return paint([
    g.stone(g.union(g.seg(15.2, 8.8, 18.4, 5.6, 1.9), g.circle(18.2, 4.4, 1.35), g.circle(19.6, 5.8, 1.35)), { plate: 'A' }),
    g.glass(g.union(body, g.grow(face, 0.2)), 'c1', { glow: 0.2, tracery: [[[9.4, 10.6], [13.2, 14.4]]] }),
    g.stone(face, { thin: true }),
    g.glass(g.shrink(face, 0.95), 'c1', { outline: 0.25, glow: 0.5, glint: false, tracery: [[[5.2, 17.4], [7.2, 15.6], [9.4, 15.2]]] }),
  ].flat(Infinity).filter(Boolean))
}
