// forge/hand/coquette/pretzel.mjs — a soft gold pretzel with a true over-under knot, sprinkled with cream salt
import * as k from '../../styles/_coquette-kit.mjs'
import { paint } from '../../styles/_coquette-paint.mjs'

export default function render() {
  const loop = k.tube('M12 12.8 C14.2 9.6 14 3.8 17.6 3.8 C20.2 3.8 21.2 6.6 21 9.4 C20.4 15.6 17 19.8 12 19.8 C7 19.8 3.6 15.6 3 9.4 C2.8 6.6 3.8 3.8 6.4 3.8 C10 3.8 9.8 9.6 12 12.8', 3.7)
  const a = k.tube('M16 6.2 C14.4 9.6 13.4 12.6 7.4 17.6', 3.7), b = k.tube('M8 6.2 C9.6 9.6 10.6 12.6 16.6 17.6', 3.7)
  const all = k.union(loop, a, b), low = k.tube('M4 13 C5.6 17.4 8.4 19.8 12 19.8 C15.6 19.8 18.4 17.4 20 13', 3.7)
  const edge = f => k.outline(f, 0.6)
  const knot = k.inter(k.union(k.inter(edge(a), k.cut(b, k.rect(0, 0, 24, 6.6))), k.inter(k.union(k.cut(edge(a), b), k.cut(edge(b), a)), k.inset(low, 0.3))), all)
  const salt = [[3, 8.8, 70], [5.4, 4.6, -30], [18.8, 4.8, 30], [21, 9.4, 100], [6, 18, 40], [12, 19.8, 0], [18, 18, -40], [12.2, 12.6, -45]]
  return paint([
    k.gold(all, { plate: 'K', detail: knot }),
    k.fill(k.union(...salt.map(([x, y, r]) => k.ellipse(x, y, 0.75, 0.48, r))), 'edge'),
  ].flat(Infinity).filter(Boolean))
}
