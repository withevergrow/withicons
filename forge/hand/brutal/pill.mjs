// forge/hand/brutal/pill.mjs — a two-tone capsule, red and white, with a shine
import { P, C, I, draw, box, turn } from '../../styles/_brutal-hand-2.mjs'
export default function render() {
  return draw([P('R', turn(box(1.7, 7.2, 20.6, 9.6, 4.8), -45), { w: 1.55, in: [C('W', turn('M12 7V17H17.5A5 5 0 0 0 17.5 7Z', -45)), I(turn('M12 7V17', -45), { w: 1.4 }), C('W', turn(box(5, 9.2, 4.6, 1.5, 0.75), -45))] })])
}
