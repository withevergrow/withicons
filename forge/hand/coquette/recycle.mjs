// forge/hand/coquette/recycle.mjs: three folded satin ribbons chasing each other round a triangle: blush, rose and red
import { KIT as k } from '../../styles/_coquette-render.mjs'
import { paint } from '../../styles/_coquette-paint.mjs'

const parts = () => {
  const V = [[12, 2.9], [21.2, 18.5], [2.8, 18.5]], lerp = (a, b, t) => [a[0] + (b[0] - a[0]) * t, a[1] + (b[1] - a[1]) * t]
  return ['body', 'rose', 'satin'].map((m, i) => {
    const P = V[(i + 2) % 3], Q = V[i], R = V[(i + 1) % 3]
    const e = lerp(Q, R, 0.4), t = lerp(Q, R, 0.64), dx = (R[0] - Q[0]) / 18, dy = (R[1] - Q[1]) / 18
    const head = k.poly([[e[0] - dy * 3.5, e[1] + dx * 3.5], t, [e[0] + dy * 3.5, e[1] - dx * 3.5]], 0.5)
    return k[m](k.union(k.tube([lerp(P, Q, 0.72), lerp(P, Q, 0.86), lerp(Q, R, 0.14), lerp(Q, R, 0.34)], 3.3), head), { plate: i === 2 ? 'A' : 'K' })
  })
}
export default function render() {
  return paint(parts().flat(Infinity).filter(Boolean))
}
