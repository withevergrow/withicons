// forge/hand/bauhaus/avatar-monster-fluffy.mjs — fluffy monster face: a soft round blue head with an even scalloped fur edge, two big cream eyes and a black grin with two cream teeth; replaces a spiky heavy red blob.
import { circle, dot, half, tri, join, unite } from '../../styles/_bauhaus-prim.mjs'
import { compose } from '../../styles/_bauhaus-compose.mjs'
const tag = (cls, layers) => compose(layers, null).map(n => { n[1].class = cls; return n })

export default function render() {
  const N = 14, R = 8, cx = 12, cy = 12.75
  const bumps = Array.from({ length: N }, (_, i) => {
    const a = (i * 360 / N - 90) * Math.PI / 180
    return circle(+(cx + R * Math.cos(a)).toFixed(2), +(cy + R * Math.sin(a)).toFixed(2), 1.9)
  })
  const head = unite(circle(cx, cy, R), ...bumps)
  return [
    ...tag('wm-k', [
      ['c3', head],
      ['shadow', half(12, 14.75, 4.25, 's')],
      ['tint', tri([9.25, 14.75], [11.25, 14.75], [10.25, 16.75], 0), tri([12.75, 14.75], [14.75, 14.75], [13.75, 16.75], 0)],
    ]),
    ...tag('wm-a', [
      ['tint', circle(9, 10.25, 2.25), circle(15, 10.25, 2.25)],
      ['shadow', dot(9.25, 10.5, 1.1), dot(14.75, 10.5, 1.1)],
    ]),
  ]
}
