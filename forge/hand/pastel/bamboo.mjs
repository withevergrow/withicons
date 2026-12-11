// forge/hand/pastel/bamboo.mjs — pastel bamboo: two clean mint culms built from rounded segments, a darker node
// ring at every joint, and three soft leaves on short twigs, so it reads as bamboo (not tangled poles) at 16px.
import * as Prim from '../../styles/_pastel-prim.mjs'
import { compose } from '../../styles/_pastel-compose.mjs'

export default function render(icon) {
  const { rr, pill, lens } = Prim
  const culm = (x0, x1, ys) => ys.slice(0, -1).map((y, i) => rr(x0, y, x1, ys[i + 1], [i ? 0.75 : 1.5, i ? 0.75 : 1.5, 0.75, 0.75]))
  const nodes = (x0, x1, ys) => ys.slice(1, -1).map(y => pill(x0 - 0.5, y - 0.6, x1 + 0.5, y + 0.6))
  const A = [2.75, 9, 15.25, 21.5], B = [6.75, 12, 17, 21.5]
  return compose([
    ['mint@deco', lens(5, 9.25, 1.5, 5.25, 1.5), lens(15.75, 12, 22.25, 8.5, 2), lens(15.75, 12.25, 21.5, 16, 1.6)],
    ['mint', ...culm(5, 8.75, A), ...culm(12, 15.75, B)],
    ['ink', ...nodes(5, 8.75, A), ...nodes(12, 15.75, B)],
  ], icon)
}
