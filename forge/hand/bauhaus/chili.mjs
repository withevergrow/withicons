// forge/hand/bauhaus/chili.mjs: a red chili pepper, thick under a green cap at the upper left and tapering down in a curve to a hooked tip at the lower right, with a green stalk; replaces a blue crescent that read as a banana.
import { circle, unite, seg2, arc, rr } from '../../styles/_bauhaus-prim.mjs'
import { compose } from '../../styles/_bauhaus-compose.mjs'
const tag = (cls, layers) => compose(layers, null).map(n => { n[1].class = cls; return n })

// the body: discs of shrinking radius along a quadratic curve
function body() {
  const P0 = [7.5, 9.5], P1 = [8.5, 20], P2 = [20.5, 18.5], n = 48, discs = []
  for (let i = 0; i <= n; i++) {
    const t = i / n, u = 1 - t
    const x = u * u * P0[0] + 2 * u * t * P1[0] + t * t * P2[0], y = u * u * P0[1] + 2 * u * t * P1[1] + t * t * P2[1]
    discs.push(circle(x, y, 3.75 - 2.85 * Math.pow(t, 1.4)))
  }
  return unite(...discs)
}

export default function render() {
  return [
    ...tag('wm-k', [['c1', body()]]),
    ...tag('wm-a', [
      ['accent', rr(3.75, 6, 11.25, 9, [1.5, 1.5, 0.9, 0.9]), arc(11.5, 6.5, 4, 180, 255, 2)],
    ]),
  ]
}
