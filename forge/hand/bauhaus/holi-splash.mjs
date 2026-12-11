// forge/hand/bauhaus/holi-splash.mjs — Holi colour splash: a round red burst with three uneven splash points and a yellow core, four round drops of yellow, blue, green and orange flying out between the spikes, and three small dots; replaces a gear-like splat.
import { circle, drop, dot, unite } from '../../styles/_bauhaus-prim.mjs'
import { compose } from '../../styles/_bauhaus-compose.mjs'
const tag = (cls, layers) => compose(layers, null).map(n => { n[1].class = cls; return n })
const P = (a, r) => [+(12 + r * Math.cos(a * Math.PI / 180)).toFixed(2), +(12 + r * Math.sin(a * Math.PI / 180)).toFixed(2)]
const fling = (a, r, rr, tail) => { const [x, y] = P(a, r); const [tx, ty] = P(a, r - tail); return drop(x, y, rr, tx, ty) }

export default function render() {
  const spikes = [[-60, 7.75], [75, 7.25], [-150, 7.5]].map(([a, L]) => { const [x, y] = P(a, 4.25); const [tx, ty] = P(a, L); return drop(x, y, 1.75, tx, ty, 0.6) })
  return [
    ...tag('wm-k', [
      ['c1', unite(circle(12, 12, 4.75), ...spikes)],
      ['c2', circle(12, 12, 1.75)],
    ]),
    ...tag('wm-a', [
      ['c2', fling(-60 + 30, 8.75, 1.9, 3)],
      ['c3', fling(90 + 30, 8.75, 1.9, 3)],
      ['accent', fling(150 + 30, 8.5, 1.75, 2.75)],
      ['c4', fling(-30 + 60, 8.75, 1.9, 3)],
    ]),
    ...tag('wm-s', [
      ['c3', dot(...P(-90, 9.25), 1.1)],
      ['c1', dot(...P(90, 9.5), 1)],
      ['c2', dot(...P(270 - 60, 9.25), 1)],
    ]),
  ]
}
