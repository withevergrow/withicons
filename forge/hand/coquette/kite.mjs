// forge/hand/coquette/kite.mjs: a paper kite in four satin panels, crossed gold spars, a curling tail tied with bows
import { KIT as k } from '../../styles/_coquette-render.mjs'
import { paint } from '../../styles/_coquette-paint.mjs'

const parts = () => {
  const T = [12, 1.6], R = [19.8, 8.4], B = [12, 17], Q = [4.2, 8.4]
  const o = k.poly([T, R, B, Q], 0.5), p = (x0, y0, x1, y1) => k.inter(k.inset(o, 0.55), k.rect(x0, y0, x1, y1))
  return [
    k.rose(k.tube('M12 16.6 C8 18.4 9 21 12 20.4 C15 19.6 17 20 16.6 22.4', 1.3), { plate: 'S', ow: 0.35 }),
    k.body(o), k.fill(k.union(p(12, 0, 24, 8.4), p(0, 8.4, 12, 24)), 'c2'),
    k.gold(k.union(k.tube([T, B], 0.95), k.tube([Q, R], 0.95)), { ow: 0.26 }),
    k.heart(12, 8.5, 4.2, 0, { plate: 'K' }),
    k.bow(12, 17.6, 0.55, 0, { plate: 'S' }),
  ]
}
export default function render() {
  return paint(parts().flat(Infinity).filter(Boolean))
}
