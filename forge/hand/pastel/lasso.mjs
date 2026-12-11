// forge/hand/pastel/lasso.mjs — pastel lasso select: one soft lavender freehand selection loop left open at the bottom,
// its end trailing down into a short curled tail, and a small peach pointer (A) beside it, so it reads as the selection tool.
import * as Prim from '../../styles/_pastel-prim.mjs'
import { compose } from '../../styles/_pastel-compose.mjs'

export default function render(icon) {
  const { stroke, poly } = Prim
  const loop = 'M12.5 13.5 C16.75 13.75 20.5 12 20.5 8.5 C20.5 5.25 16.75 3 12.25 3 C7.75 3 3.5 5 3.5 8.5 C3.5 11 5.5 12.75 7.5 13.75 C8.75 14.5 8.75 16.25 7.25 17.5 C6.25 18.25 5.25 19.25 5.25 20.75'
  return compose([
    ['lavender@K', stroke(loop, 2.25)],
    ['peach@A', poly([[13.25, 14.5], [21.25, 19], [17.25, 19.75], [15, 22.75]], [0.9, 1, 0.9, 1])],
  ], icon)
}
