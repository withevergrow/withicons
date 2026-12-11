// forge/hand/coquette/hot-dog.mjs — a hot dog on the diagonal: a ribbon-red sausage poking out past both ends of a split
// blush bun (back half above, front half below) with a gold mustard squiggle along the sausage.
import { KIT as k } from '../../styles/_coquette-render.mjs'
import { paint } from '../../styles/_coquette-paint.mjs'

const A = -35 * Math.PI / 180, U = [Math.cos(A), Math.sin(A)], N = [-Math.sin(A), Math.cos(A)]
const P = (t, o, cx = 12, cy = 12.2) => [+(cx + t * U[0] + o * N[0]).toFixed(2), +(cy + t * U[1] + o * N[1]).toFixed(2)]
const bar = (t0, t1, o, w) => { const a = P(t0, o), b = P(t1, o); return k.seg(a[0], a[1], b[0], b[1], w) }

export default function render() {
  const wave = []
  for (let i = 0; i <= 24; i++) { const t = -5.6 + i * 11.2 / 24; wave.push(P(t, -0.55 + 0.55 * Math.sin(i * Math.PI / 3))) }
  return paint([
    k.body(bar(-6.2, 6.2, -2.1, 4.6)),
    k.satin(bar(-8.4, 8.4, 0, 3.8), { plate: 'A' }),
    k.fill(k.tube(wave, 0.85), 'accent', { plate: 'A' }),
    k.body(bar(-6.4, 6.4, 2.5, 4.8)),
  ].flat(Infinity).filter(Boolean))
}
