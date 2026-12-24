// forge/hand/coquette/black-cat.mjs: a sitting black cat: wine-dark satin with a rose rim, gold eyes, a red bow at the throat
import { KIT as k } from '../../styles/_coquette-render.mjs'
import { paint } from '../../styles/_coquette-paint.mjs'

const parts = () => {
  const tail = k.tube('M8 20 C3.4 20.4 2 16.8 3.8 14.6 C5.2 12.8 4.4 11.4 3 11.2', 2)
  const body = k.path('M12.6 10 C16.6 11 19 15.6 18.6 21.4 H6.8 C6.2 16 8.6 11 12.6 10 Z')
  const head = k.union(k.ellipse(12.7, 8.4, 5.4, 4.5), k.poly([[7.4, 8], [7.6, 1.8], [12, 5]], 0.4), k.poly([[18, 8], [17.8, 1.8], [13.4, 5]], 0.4))
  return [
    k.fill(k.grow(tail, 0.6), 'c2', { plate: 'A' }), k.fill(tail, 'ink', { plate: 'A' }),
    k.fill(k.grow(k.union(body, head), 0.6), 'c2', { noShadow: false }), k.fill(k.union(body, head), 'ink'),
    k.fill(k.union(k.tube('M9.4 14.8 C8.4 16.4 8 18 8 19.6', 0.7), k.tube('M8.4 7 C8.8 6 9.6 5.4 10.6 5.1', 0.7)), 'c2', { op: 0.9 }),
    k.fill(k.union(k.tube('M11.2 21 V17.6', 0.55), k.tube('M14.2 21 V17.6', 0.55)), 'c2', { op: 0.8 }),
    k.fill(k.union(k.poly([[8.5, 5.6], [8.6, 3.6], [10.2, 4.8]], 0.1), k.poly([[16.9, 5.6], [16.8, 3.6], [15.2, 4.8]], 0.1)), 'c2'),
    k.fill(k.union(k.ellipse(10.4, 8.4, 1.45, 1.25), k.ellipse(15, 8.4, 1.45, 1.25)), 'accent'), k.ink(k.union(k.ellipse(10.5, 8.4, 0.42, 1.05), k.ellipse(14.9, 8.4, 0.42, 1.05)), 0),
    k.fill(k.heartShape(12.7, 10.7, 1.5), 'c2'),
    k.bow(12.7, 13.4, 0.6),
  ]
}
export default function render() {
  return paint(parts().flat(Infinity).filter(Boolean))
}
