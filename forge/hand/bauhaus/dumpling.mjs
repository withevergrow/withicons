// forge/hand/bauhaus/dumpling.mjs: a golden half-moon dumpling with a scalloped crimped crest and short pleat folds under it, sitting on a blue plate.
import { cap, circle, seg2, pill } from '../../styles/_bauhaus-prim.mjs'
import { compose } from '../../styles/_bauhaus-compose.mjs'
const tag = (cls, layers) => compose(layers, null).map(n => { n[1].class = cls; return n })

export default function render() {
  const xs = [7, 9.5, 12, 14.5, 17]
  const ys = [9.5, 8.25, 7.75, 8.25, 9.5]
  const crest = xs.map((x, i) => circle(x, ys[i], 1.6))
  const pleats = [8.25, 10.75, 13.25, 15.75].map((x, i) => seg2(x, [9.75, 9, 9, 9.75][i] + 0.25, x + (x - 12) * 0.12, [9.75, 9, 9, 9.75][i] + 2.25, 0.9))
  return [
    ...tag('wm-k', [
      ['c2', cap(2.5, 17.5, 21.5, 17.5, 8), crest],
      ['shadow', pleats],
      ['c3', pill(2, 17, 22, 20.5)],
    ]),
  ]
}
