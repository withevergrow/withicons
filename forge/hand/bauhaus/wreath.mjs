// forge/hand/bauhaus/wreath.mjs — wreath: a green ring of overlapping leaves round an open centre, three pairs of red berries and a red bow at the foot; replaces a lumpy blue ring that read as a flower.
import { lens, circle, poly, pill, rot, join, dot } from '../../styles/_bauhaus-prim.mjs'
import { compose } from '../../styles/_bauhaus-compose.mjs'
const tag = (cls, layers) => compose(layers, null).map(n => { n[1].class = cls; return n })

export default function render() {
  const R = 7, N = 10
  const leaf = lens(12 - 2.6, 12 - R + 0.4, 12 + 2.6, 12 - R - 0.4, 1.7)
  const leaves = join(...Array.from({ length: N }, (_, i) => rot(leaf, i * 360 / N + 18, 12, 11.5)))
  const at = (a, r) => [12 + r * Math.cos(a * Math.PI / 180), 11.5 + r * Math.sin(a * Math.PI / 180)]
  const berries = [-150, -90, -30, 30, 150].map(a => { const [x, y] = at(a, 7); return dot(+x.toFixed(2), +y.toFixed(2), 1.15) })
  return [
    ...tag('wm-k', [['accent', leaves]]),
    ...tag('wm-a', [
      ['c1', berries,
        poly([[12, 18.25], [7.75, 15.75], [7.75, 20.75]], [0.5, 1, 1]),
        poly([[12, 18.25], [16.25, 15.75], [16.25, 20.75]], [0.5, 1, 1])],
      ['c2', circle(12, 18.25, 1.4)],
    ]),
  ]
}
