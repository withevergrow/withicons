// forge/hand/coquette/flag-checkered.mjs — a racing flag waving on a gold pole with a round finial, chequered in cream and ribbon red
import * as k from '../../styles/_coquette-kit.mjs'
import { paint } from '../../styles/_coquette-paint.mjs'

export default function render() {
  const W = u => 0.95 * Math.sin(u * Math.PI * 2 + 0.3)
  const pt = (u, v) => [4.8 + u * 17, 3.6 + v * 11 - W(u)]
  const row = (u0, u1, v, n = 16) => Array.from({ length: n + 1 }, (_, i) => pt(u0 + (u1 - u0) * i / n, v))
  const cell = (u0, u1, v0, v1) => k.poly([...row(u0, u1, v0), ...row(u0, u1, v1).reverse()], 0)
  const flag = cell(0, 1, 0, 1), cells = []
  for (let i = 0; i < 4; i++) for (let j = 0; j < 3; j++) if ((i + j) % 2 === 0) cells.push(cell(i / 4, (i + 1) / 4, j / 3, (j + 1) / 3))
  return paint([
    k.cream(flag),
    k.fill(k.inter(k.union(cells), k.inset(flag, 0.55)), 'c3'),
    k.gold(k.union(k.tube('M4.4 3 V21.6', 2.2), k.disc(4.4, 2.6, 1.6))),
  ].flat(Infinity).filter(Boolean))
}
